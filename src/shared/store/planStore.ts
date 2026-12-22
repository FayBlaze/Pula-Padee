import { auth } from "../lib/firebase";
import { getSupabaseClient } from "../lib/supabase";

export type RicePhase = "vegetative" | "generative" | "harvest";
export type ActivityPhase = RicePhase | "custom";

export interface RiceVariety {
  id: string;
  name: string;
  description: string;
  durationDays: number;
}

export interface PlanActivity {
  id: string;
  templateId: string | null;
  phase: ActivityPhase;
  sortOrder: number;
  title: string;
  description: string;
  notes: string;
  scheduledDate: string;
  isSeeded: boolean;
  isComplete: boolean;
}

export interface PlanPhaseProgress {
  id: RicePhase;
  name: string;
  total: number;
  completed: number;
  progress: number;
}

export interface UserPlan {
  id: string;
  name: string;
  variety: RiceVariety;
  plantingDate: string;
  estimatedHarvestDate: string;
  progress: number;
  activities: PlanActivity[];
  phases: PlanPhaseProgress[];
}

const PHASES: { id: RicePhase; name: string }[] = [
  { id: "vegetative", name: "Fase Vegetatif" },
  { id: "generative", name: "Fase Generatif" },
  { id: "harvest", name: "Fase Panen" },
];

function requireOwnerId(): string {
  const ownerId = auth.currentUser?.uid;
  if (!ownerId) throw new Error("Sesi login tidak ditemukan. Silakan login kembali.");
  return ownerId;
}

function getLocalDate(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function isValidDateOnly(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000")) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return (
    Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

function getActivityPhase(value: string): ActivityPhase {
  if (
    value === "vegetative" ||
    value === "generative" ||
    value === "harvest" ||
    value === "custom"
  ) {
    return value;
  }

  throw new Error(`Fase aktivitas tidak dikenal: ${value}`);
}

function calculateProgress(activities: PlanActivity[]): number {
  const seededActivities = activities.filter((activity) => activity.isSeeded);
  if (seededActivities.length === 0) return 0;

  const completed = seededActivities.filter(
    (activity) => activity.isComplete,
  ).length;
  return Math.round((completed / seededActivities.length) * 100);
}

function calculatePhases(activities: PlanActivity[]): PlanPhaseProgress[] {
  return PHASES.map((phase) => {
    const phaseActivities = activities.filter(
      (activity) =>
        activity.isSeeded && activity.phase === phase.id,
    );
    const completed = phaseActivities.filter(
      (activity) => activity.isComplete,
    ).length;

    return {
      ...phase,
      total: phaseActivities.length,
      completed,
      progress:
        phaseActivities.length === 0
          ? 0
          : Math.round((completed / phaseActivities.length) * 100),
    };
  });
}

export const planStore = {
  async getVarieties(): Promise<RiceVariety[]> {
    const { data, error } = await getSupabaseClient()
      .from("rice_varieties")
      .select("id, name, description, duration_days")
      .order("name", { ascending: true });

    if (error) throw error;

    return data.map((variety) => ({
      id: variety.id,
      name: variety.name,
      description: variety.description,
      durationDays: variety.duration_days,
    }));
  },

  async createPlan(name: string, varietyId: string): Promise<string> {
    requireOwnerId();
    const trimmedName = name.trim();
    if (!trimmedName) throw new Error("Nama plan wajib diisi.");

    const { data, error } = await getSupabaseClient().rpc(
      "create_plan_with_activities",
      {
        p_name: trimmedName,
        p_variety_id: varietyId,
        p_planting_date: getLocalDate(),
      },
    );

    if (error) throw error;
    if (typeof data !== "string" || !data) {
      throw new Error("Supabase tidak mengembalikan ID plan.");
    }

    return data;
  },

  async getActivePlan(): Promise<UserPlan | null> {
    const ownerId = requireOwnerId();
    const supabase = getSupabaseClient();
    const { data: plan, error: planError } = await supabase
      .from("plans")
      .select(
        "id, name, variety_id, planting_date, estimated_harvest_date",
      )
      .eq("owner_id", ownerId)
      .eq("is_active", true)
      .maybeSingle();

    if (planError) throw planError;
    if (!plan) return null;

    const [{ data: variety, error: varietyError }, { data: rows, error }] =
      await Promise.all([
        supabase
          .from("rice_varieties")
          .select("id, name, description, duration_days")
          .eq("id", plan.variety_id)
          .single(),
        supabase
          .from("plan_activities")
          .select(
            "id, template_id, phase, sort_order, title, description, notes, scheduled_date, is_seeded, is_completed",
          )
          .eq("plan_id", plan.id)
          .order("scheduled_date", { ascending: true })
          .order("sort_order", { ascending: true }),
      ]);

    if (varietyError) throw varietyError;
    if (error) throw error;
    if (!variety) throw new Error("Varietas untuk plan ini tidak ditemukan.");
    if (!rows || rows.length === 0) {
      throw new Error("Plan ini belum memiliki data aktivitas.");
    }

    const activities: PlanActivity[] = rows.map((row) => ({
      id: row.id,
      templateId: row.template_id,
      phase: getActivityPhase(row.phase),
      sortOrder: row.sort_order,
      title: row.title,
      description: row.description,
      notes: row.notes,
      scheduledDate: row.scheduled_date,
      isSeeded: row.is_seeded,
      isComplete: row.is_completed,
    }));

    return {
      id: plan.id,
      name: plan.name,
      variety: {
        id: variety.id,
        name: variety.name,
        description: variety.description,
        durationDays: variety.duration_days,
      },
      plantingDate: plan.planting_date,
      estimatedHarvestDate: plan.estimated_harvest_date,
      progress: calculateProgress(activities),
      activities,
      phases: calculatePhases(activities),
    };
  },

  async setActivityComplete(
    activityId: string,
    isComplete: boolean,
  ): Promise<void> {
    const { error } = await getSupabaseClient()
      .from("plan_activities")
      .update({
        is_completed: isComplete,
        completed_at: isComplete ? new Date().toISOString() : null,
      })
      .eq("id", activityId)
      .select("id")
      .single();

    if (error) throw error;
  },

  async deleteUserActivity(activityId: string): Promise<void> {
    const ownerId = requireOwnerId();
    const supabase = getSupabaseClient();
    const { data: plan, error: planError } = await supabase
      .from("plans")
      .select("id")
      .eq("owner_id", ownerId)
      .eq("is_active", true)
      .maybeSingle();

    if (planError) throw planError;
    if (!plan) throw new Error("Plan aktif tidak ditemukan.");

    const { data, error } = await supabase
      .from("plan_activities")
      .delete()
      .eq("id", activityId)
      .eq("plan_id", plan.id)
      .eq("is_seeded", false)
      .eq("phase", "custom")
      .is("template_id", null)
      .select("id")
      .maybeSingle();

    if (error) throw error;
    if (!data) {
      throw new Error("Hanya aktivitas tambahan yang dapat dihapus.");
    }
  },

  async updateUserActivity(
    activityId: string,
    title: string,
    notes: string,
    scheduledDate: string,
  ): Promise<void> {
    const ownerId = requireOwnerId();
    const trimmedTitle = title.trim();
    const trimmedNotes = notes.trim();
    const trimmedDate = scheduledDate.trim();

    if (!trimmedTitle) throw new Error("Judul aktivitas wajib diisi.");
    if (!isValidDateOnly(trimmedDate)) {
      throw new Error("Tanggal harus valid dengan format YYYY-MM-DD.");
    }

    const supabase = getSupabaseClient();
    const { data: plan, error: planError } = await supabase
      .from("plans")
      .select("id")
      .eq("owner_id", ownerId)
      .eq("is_active", true)
      .maybeSingle();

    if (planError) throw planError;
    if (!plan) throw new Error("Plan aktif tidak ditemukan.");

    const { data, error } = await supabase
      .from("plan_activities")
      .update({
        title: trimmedTitle,
        description: trimmedNotes,
        notes: trimmedNotes,
        scheduled_date: trimmedDate,
      })
      .eq("id", activityId)
      .eq("plan_id", plan.id)
      .eq("is_seeded", false)
      .eq("phase", "custom")
      .is("template_id", null)
      .select("id")
      .maybeSingle();

    if (error) throw error;
    if (!data) {
      throw new Error("Hanya aktivitas tambahan yang dapat diedit.");
    }
  },

  async deleteActivePlan(): Promise<void> {
    const ownerId = requireOwnerId();
    const { data, error } = await getSupabaseClient()
      .from("plans")
      .delete()
      .eq("owner_id", ownerId)
      .eq("is_active", true)
      .select("id")
      .maybeSingle();

    if (error) throw error;
    if (!data) throw new Error("Plan aktif tidak ditemukan.");
  },

  async addUserActivity(
    title: string,
    notes: string,
    scheduledDate: string,
  ): Promise<void> {
    const ownerId = requireOwnerId();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) throw new Error("Judul aktivitas wajib diisi.");
    const trimmedDate = scheduledDate.trim();
    if (!isValidDateOnly(trimmedDate)) {
      throw new Error("Tanggal harus valid dengan format YYYY-MM-DD.");
    }

    const supabase = getSupabaseClient();
    const { data: plan, error: planError } = await supabase
      .from("plans")
      .select("id")
      .eq("owner_id", ownerId)
      .eq("is_active", true)
      .maybeSingle();

    if (planError) throw planError;
    if (!plan) throw new Error("Buat plan terlebih dahulu sebelum menambah aktivitas.");

    const trimmedNotes = notes.trim();
    const { error } = await supabase.from("plan_activities").insert({
      plan_id: plan.id,
      phase: "custom",
      sort_order: 999999,
      title: trimmedTitle,
      description: trimmedNotes,
      notes: trimmedNotes,
      scheduled_date: trimmedDate,
    });

    if (error) throw error;
  },
};

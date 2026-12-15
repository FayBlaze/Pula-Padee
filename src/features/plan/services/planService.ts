import { supabase } from "../../../lib/supabaseClient";

export interface PlanWithVarietas {
  id: string;
  user_id: string;
  varietas_id: string;
  nama_plan: string;
  tanggal_tanam: string;
  tanggal_panen_estimasi: string;
  status: "berjalan" | "selesai";
  created_at: string;
  updated_at: string;
  varietas?: {
    id: string;
    nama: string;
    umur_panen_hari: number;
  };
}

export async function getUserPlans(): Promise<PlanWithVarietas[]> {
  const { data, error } = await supabase
    .from("plan")
    .select("*, varietas(id, nama, umur_panen_hari)")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data as PlanWithVarietas[]) || [];
}

export async function createPlan(input: {
  nama_plan: string;
  varietas_id: string;
  tanggal_tanam: string;
}): Promise<PlanWithVarietas> {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) throw new Error("Sesi pengguna tidak ditemukan.");

  const { data, error } = await supabase
    .from("plan")
    .insert({
      user_id: user.id,
      nama_plan: input.nama_plan.trim(),
      varietas_id: input.varietas_id,
      tanggal_tanam: input.tanggal_tanam,
    })
    .select("*, varietas(id, nama, umur_panen_hari)")
    .single();

  if (error) throw error;
  return data as PlanWithVarietas;
}

export async function updatePlan(
  planId: string,
  input: {
    nama_plan: string;
    varietas_id: string;
    tanggal_tanam: string;
  },
): Promise<PlanWithVarietas> {
  const { data, error } = await supabase
    .from("plan")
    .update({
      nama_plan: input.nama_plan.trim(),
      varietas_id: input.varietas_id,
      tanggal_tanam: input.tanggal_tanam,
    })
    .eq("id", planId)
    .select("*, varietas(id, nama, umur_panen_hari)")
    .single();

  if (error) throw error;
  return data as PlanWithVarietas;
}

export async function deletePlan(planId: string): Promise<void> {
  const { error } = await supabase.from("plan").delete().eq("id", planId);
  if (error) throw error;
}

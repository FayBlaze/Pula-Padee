import { Ionicons } from "@expo/vector-icons";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { supabase } from "../../../lib/supabaseClient";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import {
  getTahapByPlan,
  TahapTanam,
  toggleTahapStatus,
} from "../../activity/services/tahapService";
import {
  getAllVarietas,
  Varietas,
} from "../../varietas/services/varietasService";
import {
  deletePlan,
  getUserPlans,
  PlanWithVarietas,
  updatePlan,
} from "../services/planService";

interface PlanDetailPageProps {
  onAddSchedule?: (tahap?: TahapTanam) => void;
}

const HARI_ID = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

const BULAN_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function formatTanggalPanjang(dateStr?: string | null) {
  if (!dateStr) return "-";
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  return `${d} ${BULAN_ID[m - 1]} ${y}`;
}

function formatTanggalSingkat(dateStr?: string | null) {
  if (!dateStr) return "-";
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  return `${d} ${BULAN_ID[m - 1]}`;
}

function showAlert(title: string, message: string) {
  if (Platform.OS === "web") {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
}

export default function PlanDetailPage({ onAddSchedule }: PlanDetailPageProps) {
  const [userName, setUserName] = useState("User");
  const [plans, setPlans] = useState<PlanWithVarietas[]>([]);
  const [varietasList, setVarietasList] = useState<Varietas[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [tahapList, setTahapList] = useState<TahapTanam[]>([]);
  const [loading, setLoading] = useState(true);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  // State mode edit plan
  const [isEditing, setIsEditing] = useState(false);
  const [editNama, setEditNama] = useState("");
  const [editVarietasId, setEditVarietasId] = useState("");
  const [editTanggalTanam, setEditTanggalTanam] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [{ data: userData }, userPlans, allVarietas] = await Promise.all([
        supabase.auth.getUser(),
        getUserPlans(),
        getAllVarietas(),
      ]);

      if (userData.user?.user_metadata?.nama) {
        setUserName(userData.user.user_metadata.nama);
      }

      setVarietasList(allVarietas);
      setPlans(userPlans);

      if (userPlans.length > 0) {
        const activePlan = userPlans[0];
        setSelectedIndex(0);
        const tahapan = await getTahapByPlan(activePlan.id);
        setTahapList(tahapan);
      } else {
        setTahapList([]);
      }
    } catch (err) {
      console.error("Gagal memuat beranda:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSelectPlan = async (index: number) => {
    setIsEditing(false);
    setSelectedIndex(index);
    const chosen = plans[index];
    if (!chosen) return;
    try {
      const tahapan = await getTahapByPlan(chosen.id);
      setTahapList(tahapan);
    } catch (err) {
      console.error("Gagal memuat tahapan:", err);
    }
  };

  const startEditPlan = (plan: PlanWithVarietas) => {
    setEditNama(plan.nama_plan);
    setEditVarietasId(plan.varietas_id);
    setEditTanggalTanam(plan.tanggal_tanam);
    setIsEditing(true);
  };

  const handleSaveEdit = async () => {
    const activePlan = plans[selectedIndex];
    if (!activePlan) return;

    if (!editNama.trim()) {
      showAlert("Data Belum Lengkap", "Nama plan wajib diisi.");
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(editTanggalTanam.trim())) {
      showAlert(
        "Format Tanggal Salah",
        "Gunakan format YYYY-MM-DD, contoh: 2026-12-15",
      );
      return;
    }

    try {
      setSavingEdit(true);
      const updated = await updatePlan(activePlan.id, {
        nama_plan: editNama,
        varietas_id: editVarietasId,
        tanggal_tanam: editTanggalTanam.trim(),
      });

      setPlans((prev) =>
        prev.map((item, i) => (i === selectedIndex ? updated : item)),
      );

      // Muat ulang jadwal tahapan karena tanggal/varietas bisa berubah
      const refreshedTahap = await getTahapByPlan(activePlan.id);
      setTahapList(refreshedTahap);
      setIsEditing(false);
      showAlert("Berhasil", "Perubahan plan dan jadwal telah disimpan.");
    } catch (err: any) {
      showAlert("Gagal Memperbarui Plan", err?.message || "Terjadi kesalahan.");
    } finally {
      setSavingEdit(false);
    }
  };

  const executeDeletePlan = async (planId: string) => {
    try {
      setLoading(true);
      await deletePlan(planId);
      setIsEditing(false);
      await loadData();
      showAlert(
        "Plan Dihapus",
        "Plan beserta seluruh jadwalnya telah dihapus.",
      );
    } catch (err: any) {
      setLoading(false);
      showAlert("Gagal Menghapus Plan", err?.message || "Terjadi kesalahan.");
    }
  };

  const confirmDeletePlan = (plan: PlanWithVarietas) => {
    const message = `Hapus "${plan.nama_plan}" beserta seluruh riwayat aktivitasnya?`;
    if (Platform.OS === "web") {
      if (window.confirm(message)) {
        executeDeletePlan(plan.id);
      }
    } else {
      Alert.alert("Hapus Plan", message, [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          style: "destructive",
          onPress: () => executeDeletePlan(plan.id),
        },
      ]);
    }
  };

  const handleToggleTahap = async (tahap: TahapTanam) => {
    if (togglingId) return;
    try {
      setTogglingId(tahap.id);
      const updated = await toggleTahapStatus(tahap.id, tahap.status);
      setTahapList((prev) =>
        prev.map((item) => (item.id === tahap.id ? updated : item)),
      );
    } catch (err: any) {
      showAlert("Error", err?.message || "Gagal memperbarui status aktivitas.");
    } finally {
      setTogglingId(null);
    }
  };

  const activePlan = plans[selectedIndex];
  const totalTahap = tahapList.length;
  const selesaiCount = tahapList.filter((t) => t.status === "selesai").length;
  const progress =
    totalTahap > 0 ? Math.round((selesaiCount / totalTahap) * 100) : 0;

  const today = new Date();
  const hariIni = HARI_ID[today.getDay()];
  const tanggalHariIni = `${today.getDate()} ${BULAN_ID[today.getMonth()].slice(0, 3)} ${today.getFullYear()}`;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.greet}>
        <Text style={styles.script}>Peu Haba? </Text>
        <Text style={styles.user}>{userName}</Text>
      </Text>

      {loading ? (
        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={{ marginTop: 32 }}
        />
      ) : !activePlan ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>Belum Ada Plan Tanam</Text>
          <Text style={styles.emptyDesc}>
            Tekan menu Tambah Plan di bawah untuk membuat jadwal tanam padi
            pertamamu.
          </Text>
        </View>
      ) : (
        <>
          {plans.length > 1 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.planSwitcher}
            >
              {plans.map((p, idx) => {
                const active = idx === selectedIndex;
                return (
                  <Pressable
                    key={p.id}
                    onPress={() => handleSelectPlan(idx)}
                    style={[styles.planPill, active && styles.planPillActive]}
                  >
                    <Text
                      style={[
                        styles.planPillText,
                        active && styles.planPillTextActive,
                      ]}
                    >
                      {p.nama_plan}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          )}

          {isEditing ? (
            <View style={styles.editCard}>
              <Text style={styles.editTitle}>Edit Plan Tanam</Text>

              <View style={styles.field}>
                <Text style={styles.label}>Nama Plan / Lahan</Text>
                <TextInput
                  value={editNama}
                  onChangeText={setEditNama}
                  placeholder="Nama plan"
                  placeholderTextColor={colors.mutedLight}
                  style={styles.input}
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Varietas Padi</Text>
                <View style={styles.chipRow}>
                  {varietasList.map((v) => {
                    const active = v.id === editVarietasId;
                    return (
                      <Pressable
                        key={v.id}
                        onPress={() => setEditVarietasId(v.id)}
                        style={[styles.chip, active && styles.chipActive]}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            active && styles.chipTextActive,
                          ]}
                        >
                          {v.nama} ({v.umur_panen_hari} hr)
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>
                  Tanggal Mulai Tanam (YYYY-MM-DD)
                </Text>
                <TextInput
                  value={editTanggalTanam}
                  onChangeText={setEditTanggalTanam}
                  placeholder="2026-12-15"
                  placeholderTextColor={colors.mutedLight}
                  style={styles.input}
                />
              </View>

              <View style={styles.btnRow}>
                <Pressable
                  style={styles.cancelBtn}
                  onPress={() => setIsEditing(false)}
                  disabled={savingEdit}
                >
                  <Text style={styles.cancelText}>Batal</Text>
                </Pressable>
                <Pressable
                  style={[styles.saveBtn, savingEdit && { opacity: 0.7 }]}
                  onPress={handleSaveEdit}
                  disabled={savingEdit}
                >
                  <Text style={styles.saveText}>
                    {savingEdit ? "Menyimpan..." : "Simpan Perubahan"}
                  </Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <View style={styles.planCard}>
              <View style={styles.rowBetween}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.planName}>{activePlan.nama_plan}</Text>
                  <Text style={styles.planVar}>
                    {activePlan.varietas?.nama || "Varietas Padi"}
                  </Text>
                </View>
                <View style={{ alignItems: "flex-end", gap: 6 }}>
                  <View style={styles.actionRow}>
                    <Pressable
                      onPress={() => startEditPlan(activePlan)}
                      style={styles.iconBtn}
                      accessibilityLabel="Edit Plan"
                    >
                      <Ionicons
                        name="pencil-outline"
                        size={16}
                        color={colors.highlight}
                      />
                    </Pressable>
                    <Pressable
                      onPress={() => confirmDeletePlan(activePlan)}
                      style={[styles.iconBtn, styles.deleteBtn]}
                      accessibilityLabel="Hapus Plan"
                    >
                      <Ionicons
                        name="trash-outline"
                        size={16}
                        color={colors.highlight}
                      />
                    </Pressable>
                  </View>
                  <Text style={styles.day}>{hariIni}</Text>
                  <Text style={styles.date}>{tanggalHariIni}</Text>
                </View>
              </View>

              <View style={styles.progressRow}>
                <View style={styles.track}>
                  <View style={[styles.fill, { width: `${progress}%` }]} />
                </View>
                <Text style={styles.percent}>{progress} %</Text>
              </View>

              <View style={styles.rowBetween}>
                <View>
                  <Text style={styles.metaLabel}>Mulai Tanam</Text>
                  <Text style={styles.metaValue}>
                    {formatTanggalPanjang(activePlan.tanggal_tanam)}
                  </Text>
                </View>
                <View style={{ alignItems: "flex-end" }}>
                  <Text style={styles.metaLabel}>Perkiraan Panen</Text>
                  <Text style={styles.metaValue}>
                    {formatTanggalPanjang(activePlan.tanggal_panen_estimasi)}
                  </Text>
                </View>
              </View>
            </View>
          )}

          <Text style={styles.sectionTitle}>Aktivitas</Text>

          {tahapList.map((tahap) => {
            const done = tahap.status === "selesai";
            return (
              <View key={tahap.id} style={styles.activity}>
                <Pressable
                  style={{ flex: 1 }}
                  onPress={() => onAddSchedule?.(tahap)}
                >
                  <Text style={styles.activityTitle}>{tahap.nama_tahap}</Text>
                  <Text style={styles.activityDate}>
                    Rencana: {formatTanggalSingkat(tahap.tanggal_rencana)}
                    {tahap.catatan ? ` • ${tahap.catatan}` : ""}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => handleToggleTahap(tahap)}
                  style={styles.check}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: done }}
                >
                  {done ? (
                    <Ionicons
                      name="checkmark"
                      size={18}
                      color={colors.primary}
                    />
                  ) : null}
                </Pressable>
              </View>
            );
          })}

          <Pressable
            style={styles.addSchedule}
            onPress={() => onAddSchedule?.(tahapList[0])}
            accessibilityRole="button"
          >
            <Ionicons name="create-outline" size={24} color={colors.text} />
            <Text style={styles.addText}>Catat Realisasi & Notes</Text>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, gap: 14 },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  greet: { fontSize: 22, color: colors.text },
  script: { fontFamily: fonts.script, color: colors.accent, fontSize: 20 },
  user: { fontFamily: fonts.display, fontSize: 22, color: colors.text },
  planSwitcher: { gap: 8 },
  planPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: colors.highlight,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  planPillActive: {
    backgroundColor: colors.primary,
  },
  planPillText: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    color: colors.primary,
  },
  planPillTextActive: {
    color: colors.highlight,
  },
  emptyCard: {
    backgroundColor: colors.highlight,
    borderRadius: 16,
    padding: 24,
    gap: 8,
  },
  emptyTitle: {
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.text,
  },
  emptyDesc: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  planCard: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    gap: 14,
  },
  actionRow: {
    flexDirection: "row",
    gap: 8,
  },
  iconBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: "rgba(255, 255, 255, 0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  deleteBtn: {
    backgroundColor: "rgba(180, 40, 40, 0.75)",
  },
  editCard: {
    backgroundColor: colors.highlight,
    borderRadius: 16,
    padding: 18,
    gap: 14,
  },
  editTitle: {
    fontFamily: fonts.bold,
    fontSize: 20,
    color: colors.text,
  },
  field: { gap: 6 },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    color: colors.text,
  },
  input: {
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.text,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  chipActive: {
    backgroundColor: colors.primary,
  },
  chipText: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    color: colors.primary,
  },
  chipTextActive: {
    color: colors.highlight,
  },
  btnRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 4,
  },
  cancelBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    backgroundColor: colors.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelText: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.text,
  },
  saveBtn: {
    flex: 2,
    height: 46,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  saveText: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.highlight,
  },
  planName: { fontFamily: fonts.bold, fontSize: 22, color: colors.text },
  planVar: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.background,
    marginTop: 4,
  },
  day: { fontFamily: fonts.bold, fontSize: 20, color: colors.background },
  date: { fontFamily: fonts.semibold, fontSize: 13, color: colors.accent },
  progressRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  track: {
    flex: 1,
    height: 10,
    borderRadius: 999,
    backgroundColor: colors.background,
    overflow: "hidden",
  },
  fill: { height: "100%", backgroundColor: colors.accent },
  percent: { fontFamily: fonts.bold, fontSize: 16, color: colors.background },
  metaLabel: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    color: colors.background,
  },
  metaValue: { fontFamily: fonts.bold, fontSize: 13, color: colors.text },
  sectionTitle: {
    fontFamily: fonts.bold,
    fontSize: 24,
    color: colors.text,
    marginTop: 4,
  },
  activity: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  activityTitle: { fontFamily: fonts.bold, fontSize: 18, color: colors.text },
  activityDate: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.background,
    marginTop: 2,
  },
  check: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  addSchedule: {
    height: 56,
    borderRadius: 12,
    backgroundColor: colors.secondary,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    gap: 8,
  },
  addText: { fontFamily: fonts.semibold, fontSize: 16, color: colors.text },
});

import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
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
  getAllVarietas,
  Varietas,
} from "../../varietas/services/varietasService";
import { createPlan } from "../services/planService";

interface AddPlanPageProps {
  onAdd?: () => void;
}

function showMessage(title: string, message: string, onOk?: () => void) {
  if (Platform.OS === "web") {
    window.alert(`${title}\n\n${message}`);
    onOk?.();
  } else {
    Alert.alert(title, message, [{ text: "OK", onPress: onOk }]);
  }
}

export default function AddPlanPage({ onAdd }: AddPlanPageProps) {
  const [userName, setUserName] = useState("User");
  const [showForm, setShowForm] = useState(false);
  const [varietasList, setVarietasList] = useState<Varietas[]>([]);
  const [selectedVarietasId, setSelectedVarietasId] = useState("");
  const [namaPlan, setNamaPlan] = useState("");
  const [tanggalTanam, setTanggalTanam] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user?.user_metadata?.nama) {
        setUserName(data.user.user_metadata.nama);
      }
    });

    getAllVarietas()
      .then((list) => {
        setVarietasList(list);
        if (list.length > 0) setSelectedVarietasId(list[0].id);
      })
      .catch((err) => console.error("Gagal memuat varietas:", err));
  }, []);

  const handleSavePlan = async () => {
    if (!namaPlan.trim()) {
      showMessage("Data Belum Lengkap", "Nama plan wajib diisi.");
      return;
    }
    if (!selectedVarietasId) {
      showMessage("Data Belum Lengkap", "Pilih salah satu varietas padi.");
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggalTanam.trim())) {
      showMessage(
        "Format Tanggal Salah",
        "Gunakan format YYYY-MM-DD, contoh: 2026-12-15",
      );
      return;
    }

    try {
      setLoading(true);
      await createPlan({
        nama_plan: namaPlan,
        varietas_id: selectedVarietasId,
        tanggal_tanam: tanggalTanam.trim(),
      });
      setNamaPlan("");
      setShowForm(false);
      showMessage(
        "Plan Berhasil Dibuat",
        "Jadwal tahapan tanam otomatis telah dibuat.",
        onAdd,
      );
    } catch (err: any) {
      showMessage("Gagal Menyimpan Plan", err?.message || "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.greet}>
        <Text style={styles.script}>Peu Haba? </Text>
        <Text style={styles.user}>{userName}</Text>
      </Text>

      {!showForm ? (
        <Pressable
          style={styles.card}
          onPress={() => setShowForm(true)}
          accessibilityRole="button"
        >
          <Ionicons
            name="add-circle-outline"
            size={64}
            color={colors.highlight}
          />
          <Text style={styles.cardText}>Tambah Plan</Text>
        </Pressable>
      ) : (
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Buat Plan Baru</Text>

          <View style={styles.field}>
            <Text style={styles.label}>Nama Plan / Lahan</Text>
            <TextInput
              value={namaPlan}
              onChangeText={setNamaPlan}
              placeholder="Contoh: Sawah Utara Musim Hujan"
              placeholderTextColor={colors.mutedLight}
              style={styles.input}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Pilih Varietas Padi</Text>
            <View style={styles.chipRow}>
              {varietasList.map((v) => {
                const active = v.id === selectedVarietasId;
                return (
                  <Pressable
                    key={v.id}
                    onPress={() => setSelectedVarietasId(v.id)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text
                      style={[styles.chipText, active && styles.chipTextActive]}
                    >
                      {v.nama} ({v.umur_panen_hari} hr)
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Tanggal Mulai Tanam (YYYY-MM-DD)</Text>
            <TextInput
              value={tanggalTanam}
              onChangeText={setTanggalTanam}
              placeholder="2026-12-15"
              placeholderTextColor={colors.mutedLight}
              style={styles.input}
            />
          </View>

          <View style={styles.btnRow}>
            <Pressable
              style={styles.cancelBtn}
              onPress={() => setShowForm(false)}
              disabled={loading}
            >
              <Text style={styles.cancelText}>Batal</Text>
            </Pressable>
            <Pressable
              style={[styles.saveBtn, loading && { opacity: 0.7 }]}
              onPress={handleSavePlan}
              disabled={loading}
            >
              <Text style={styles.saveText}>
                {loading ? "Menyimpan..." : "Simpan Plan"}
              </Text>
            </Pressable>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, gap: 16 },
  greet: { fontSize: 22, color: colors.text },
  script: { fontFamily: fonts.script, color: colors.accent, fontSize: 20 },
  user: { fontFamily: fonts.display, fontSize: 22, color: colors.text },
  card: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 40,
    alignItems: "center",
    gap: 12,
  },
  cardText: {
    fontFamily: fonts.semibold,
    fontSize: 20,
    color: colors.highlight,
  },
  formCard: {
    backgroundColor: colors.highlight,
    borderRadius: 16,
    padding: 18,
    gap: 14,
  },
  formTitle: {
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
    marginTop: 6,
  },
  cancelBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelText: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.text,
  },
  saveBtn: {
    flex: 2,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  saveText: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.highlight,
  },
});

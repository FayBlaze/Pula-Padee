import { useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { LeafPattern } from "../../../../../shared/components/common/LeafPattern";
import { colors } from "../../../../../shared/constants/colors";
import { fonts } from "../../../../../shared/constants/fonts";
import {
  isValidDateOnly,
  planStore,
} from "../../../../../shared/store/planStore";

interface ActivityFormPageProps {
  onSubmit?: () => void;
}

export default function ActivityFormPage({ onSubmit }: ActivityFormPageProps) {
  const [judul, setJudul] = useState("");
  const [tanggal, setTanggal] = useState(getLocalDate());
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    if (!judul.trim()) {
      Alert.alert("Aktivitas belum lengkap", "Masukkan judul aktivitas.");
      return;
    }

    if (!isValidDateOnly(tanggal.trim())) {
      Alert.alert(
        "Tanggal tidak valid",
        "Masukkan tanggal yang benar dengan format YYYY-MM-DD.",
      );
      return;
    }

    setSaving(true);
    try {
      await planStore.addUserActivity(judul, notes, tanggal);
      onSubmit?.();
    } catch (error) {
      Alert.alert(
        "Gagal menyimpan aktivitas",
        error instanceof Error ? error.message : "Terjadi kesalahan.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.screen}>
      <LeafPattern opacity={0.2} />

      <ScrollView contentContainerStyle={styles.content}>
        <TextInput
          value={judul}
          onChangeText={setJudul}
          placeholder="Judul aktivitas"
          placeholderTextColor={colors.text}
          accessibilityLabel="Judul aktivitas"
          style={styles.title}
        />

        <View style={styles.field}>
          <Image
            source={require("../../../../../../assets/images/activity/calendar.png")}
            style={styles.icon}
            resizeMode="contain"
          />
          <View style={styles.dateContent}>
            <Text style={styles.fieldLabel}>Tanggal aktivitas</Text>
            <TextInput
              value={tanggal}
              onChangeText={setTanggal}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={colors.primary}
              maxLength={10}
              autoCapitalize="none"
              accessibilityLabel="Tanggal aktivitas, format YYYY-MM-DD"
              style={styles.dateInput}
            />
          </View>
        </View>

        <View style={styles.notesBox}>
          <View style={styles.fieldRow}>
            <Image
              source={require("../../../../../../assets/images/activity/notes.png")}
              style={styles.icon}
              resizeMode="contain"
            />
            <Text style={styles.fieldLabel}>Catatan</Text>
          </View>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Tulis catatan tambahan..."
            placeholderTextColor={colors.primary}
            multiline
            textAlignVertical="top"
            accessibilityLabel="Catatan tambahan"
            style={styles.notesInput}
          />
        </View>
      </ScrollView>

      <Pressable
        style={styles.submit}
        onPress={() => void handleSubmit()}
        disabled={saving}
        accessibilityRole="button"
        accessibilityState={{ disabled: saving }}
      >
        <Image
          source={require("../../../../../../assets/images/activity/plus3.png")}
          style={styles.submitIcon}
          resizeMode="contain"
        />
        <Text style={styles.submitText}>
          {saving ? "MENYIMPAN..." : "TAMBAHKAN"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, gap: 16, paddingBottom: 112 },
  title: {
    fontFamily: fonts.bold,
    fontSize: 24,
    color: colors.text,
    textDecorationLine: "underline",
    paddingVertical: 10,
    marginBottom: 4,
  },
  icon: { width: 28, height: 28 },
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 72,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: colors.secondary,
  },
  dateContent: { flex: 1, gap: 3 },
  fieldRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  fieldLabel: { fontFamily: fonts.semibold, fontSize: 18, color: colors.text },
  dateInput: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.text,
    paddingVertical: 2,
  },
  notesBox: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    padding: 14,
    gap: 10,
    minHeight: 152,
  },
  notesInput: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: colors.primary,
    minHeight: 92,
  },
  submit: {
    position: "absolute",
    alignSelf: "center",
    bottom: 24,
    height: 52,
    paddingHorizontal: 28,
    borderRadius: 12,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  submitIcon: { width: 22, height: 22 },
  submitText: {
    fontFamily: fonts.medium,
    fontSize: 17,
    color: colors.highlight,
    letterSpacing: 0.5,
  },
});

function getLocalDate(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

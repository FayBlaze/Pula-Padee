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
import { planStore } from "../../../../../shared/store/planStore";

interface ActivityFormPageProps {
  onSubmit?: () => void;
}

export default function ActivityFormPage({ onSubmit }: ActivityFormPageProps) {
  const [judul, setJudul] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    if (!judul.trim()) {
      Alert.alert("Aktivitas belum lengkap", "Masukkan judul aktivitas.");
      return;
    }

    setSaving(true);
    try {
      await planStore.addUserActivity(judul, notes);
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
          <Text style={styles.fieldLabel}>Tanggal aktivitas</Text>
          <Text style={styles.dateValue}>Hari ini</Text>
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
    height: 56,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: colors.secondary,
  },
  fieldRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  fieldLabel: { fontFamily: fonts.semibold, fontSize: 18, color: colors.text },
  dateValue: {
    marginLeft: "auto",
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.text,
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

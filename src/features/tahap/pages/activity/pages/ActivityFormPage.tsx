import { useState } from "react";
import {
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

interface ActivityFormPageProps {
  onSubmit?: () => void;
}

export default function ActivityFormPage({ onSubmit }: ActivityFormPageProps) {
  const [judul, setJudul] = useState("");
  const [notes, setNotes] = useState("");

  return (
    <View style={styles.screen}>
      <LeafPattern opacity={0.2} />

      <ScrollView contentContainerStyle={styles.content}>
        <TextInput
          value={judul}
          onChangeText={setJudul}
          placeholder="Judul"
          placeholderTextColor={colors.text}
          style={styles.title}
        />

        {/* Jam dan Tanggal belum punya picker. Bisa ditambah nanti dengan date/time picker. */}
        <Pressable style={styles.field} accessibilityRole="button">
          <Image
            source={require("../../../../../../assets/images/activity/clock.png")}
            style={styles.icon}
            resizeMode="contain"
          />
          <Text style={styles.fieldLabel}>Jam</Text>
        </Pressable>
        <Pressable style={styles.field} accessibilityRole="button">
          <Image
            source={require("../../../../../../assets/images/activity/calendar.png")}
            style={styles.icon}
            resizeMode="contain"
          />
          <Text style={styles.fieldLabel}>Tanggal</Text>
        </Pressable>

        <View style={styles.notesBox}>
          <View style={styles.fieldRow}>
            <Image
              source={require("../../../../../../assets/images/activity/notes.png")}
              style={styles.icon}
              resizeMode="contain"
            />
            <Text style={styles.fieldLabel}>Notes</Text>
          </View>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Add Text"
            placeholderTextColor={colors.primary}
            multiline
            textAlignVertical="top"
            style={styles.notesInput}
          />
        </View>
      </ScrollView>

      <Pressable
        style={styles.submit}
        onPress={onSubmit}
        accessibilityRole="button"
      >
        <Image
          source={require("../../../../../../assets/images/activity/plus3.png")}
          style={styles.submitIcon}
          resizeMode="contain"
        />
        <Text style={styles.submitText}>TAMBAHKAN</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, gap: 12, paddingBottom: 100 },
  title: {
    fontFamily: fonts.bold,
    fontSize: 24,
    color: colors.text,
    textDecorationLine: "underline",
    paddingVertical: 8,
  },
  icon: { width: 28, height: 28 },
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    height: 56,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: colors.secondary,
  },
  fieldRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  fieldLabel: { fontFamily: fonts.semibold, fontSize: 18, color: colors.text },
  notesBox: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    padding: 16,
    gap: 8,
    minHeight: 140,
  },
  notesInput: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: colors.primary,
    minHeight: 80,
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

import React from "react";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";

interface AddPlanPageProps {
  onAdd?: () => void;
}

export default function AddPlanPage({ onAdd }: AddPlanPageProps) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.greet}>
        <Text style={styles.script}>Peu Haba? </Text>
        <Text style={styles.user}>User</Text>
      </Text>

      <Pressable style={styles.card} onPress={onAdd} accessibilityRole="button">
        <Ionicons
          name="add-circle-outline"
          size={64}
          color={colors.highlight}
        />
        <Text style={styles.cardText}>Tambah Plan</Text>
      </Pressable>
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
});

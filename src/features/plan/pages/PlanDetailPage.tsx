import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";

// Data dummy, nanti diganti dari database
const PLAN = {
  nama: "Plan Dhea",
  varietas: "Varietas Josjis",
  hari: "Senin",
  tanggal: "28 Feb 2027",
  progress: 29,
  mulai: "12 Januari 2027",
  panen: "12 Maret 2027",
};

interface PlanDetailPageProps {
  onAddSchedule?: () => void;
}

export default function PlanDetailPage({ onAddSchedule }: PlanDetailPageProps) {
  const [done, setDone] = useState(false);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.greet}>
        <Text style={styles.script}>Peu Haba? </Text>
        <Text style={styles.user}>User</Text>
      </Text>

      <View style={styles.planCard}>
        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.planName}>{PLAN.nama}</Text>
            <Text style={styles.planVar}>{PLAN.varietas}</Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={styles.day}>{PLAN.hari}</Text>
            <Text style={styles.date}>{PLAN.tanggal}</Text>
          </View>
        </View>

        <View style={styles.progressRow}>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${PLAN.progress}%` }]} />
          </View>
          <Text style={styles.percent}>{PLAN.progress} %</Text>
        </View>

        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.metaLabel}>Mulai Tanam</Text>
            <Text style={styles.metaValue}>{PLAN.mulai}</Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={styles.metaLabel}>Perkiraan Panen</Text>
            <Text style={styles.metaValue}>{PLAN.panen}</Text>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Aktivitas</Text>

      <View style={styles.activity}>
        <View style={{ flex: 1 }}>
          <Text style={styles.activityTitle}>Tanam Benih</Text>
          <Text style={styles.activityDate}>12 Januari</Text>
        </View>
        <Pressable
          onPress={() => setDone(!done)}
          style={styles.check}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: done }}
        >
          {done ? (
            <Ionicons name="checkmark" size={18} color={colors.primary} />
          ) : null}
        </Pressable>
      </View>

      <Pressable
        style={styles.addSchedule}
        onPress={onAddSchedule}
        accessibilityRole="button"
      >
        <Ionicons name="add" size={24} color={colors.text} />
        <Text style={styles.addText}>Tambah Schedule</Text>
      </Pressable>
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
  planCard: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    gap: 14,
  },
  planName: { fontFamily: fonts.bold, fontSize: 22, color: colors.text },
  planVar: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.background,
    marginTop: 4,
  },
  day: { fontFamily: fonts.bold, fontSize: 22, color: colors.background },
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

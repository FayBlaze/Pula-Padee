import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { LeafPattern } from "../../../shared/components/common/LeafPattern";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import type { UserPlan } from "../../../shared/store/planStore";

interface LaporanPageProps {
  plan: UserPlan;
}

export default function LaporanPage({ plan }: LaporanPageProps) {
  return (
    <View style={styles.screen}>
      <LeafPattern opacity={0.25} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageTitle}>{plan.name}</Text>

        <View style={styles.reportCard}>
          <Text style={styles.reportTitle}>{plan.variety.name}</Text>

          <View style={styles.overallBlock}>
            <Text style={styles.label}>Progress Keseluruhan</Text>
            <Bar value={plan.progress} color={colors.accent} size="lg" />
          </View>

          <View style={styles.metaRow}>
            <View>
              <Text style={styles.label}>Mulai Tanam</Text>
              <Text style={styles.dateValue}>
                {formatDate(plan.plantingDate)}
              </Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.label}>Perkiraan Panen</Text>
              <Text style={styles.dateValue}>
                {formatDate(plan.estimatedHarvestDate)}
              </Text>
            </View>
          </View>

          {plan.phases.map((phase) => (
            <View key={phase.id} style={styles.faseBlock}>
              <Text style={styles.label}>{phase.name}</Text>
              <Bar value={phase.progress} color={colors.navy} size="sm" />
            </View>
          ))}
        </View>

        {plan.phases.map((phase) => (
          <Pressable
            key={phase.id}
            style={styles.faseCard}
            onPress={() =>
              router.push({
                pathname: "/fase/[id]",
                params: { id: phase.id },
              })
            }
          >
            <Text style={styles.faseTitle}>{phase.name}</Text>
            <Text style={styles.faseDesc}>
              {phase.completed} dari {phase.total} aktivitas selesai
            </Text>
            <Text style={styles.faseLink}>Lihat selengkapnya →</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

function formatDate(value: string): string {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

type BarSize = "lg" | "sm";

function Bar({
  value,
  color,
  size,
}: {
  value: number;
  color: string;
  size: BarSize;
}) {
  const isLg = size === "lg";
  return (
    <View style={styles.barRow}>
      <View style={[styles.track, isLg ? styles.trackLg : styles.trackSm]}>
        <View
          style={[
            styles.fill,
            { width: `${value}%`, backgroundColor: color },
            isLg ? styles.trackLg : styles.trackSm,
          ]}
        />
      </View>
      <Text style={isLg ? styles.percentLg : styles.percentSm}>{value} %</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { padding: 16, gap: 16, paddingBottom: 32 },
  pageTitle: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.text,
    textAlign: "center",
    marginTop: 8,
  },
  reportCard: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 18,
    gap: 14,
  },
  reportTitle: {
    fontFamily: fonts.bold,
    fontSize: 26,
    color: colors.text,
  },
  overallBlock: { gap: 8 },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    color: colors.background,
  },
  dateValue: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    color: colors.background,
    marginTop: 2,
  },
  barRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  track: {
    flex: 1,
    borderRadius: 999,
    backgroundColor: colors.background,
    overflow: "hidden",
  },
  trackLg: { height: 22 },
  trackSm: { height: 16 },
  fill: { height: "100%", borderRadius: 999 },
  percentLg: {
    fontFamily: fonts.semibold,
    fontSize: 20,
    color: colors.background,
    minWidth: 62,
    textAlign: "right",
  },
  percentSm: {
    fontFamily: fonts.semibold,
    fontSize: 18,
    color: colors.background,
    minWidth: 62,
    textAlign: "right",
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  faseBlock: { gap: 6 },
  faseCard: {
    backgroundColor: colors.secondary,
    borderRadius: 16,
    padding: 18,
    gap: 4,
  },
  faseTitle: { fontFamily: fonts.bold, fontSize: 26, color: colors.text },
  faseDesc: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    color: colors.navy,
    marginTop: 6,
  },
  faseLink: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.primary,
    marginTop: 8,
  },
});

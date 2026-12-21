import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { LeafPattern } from "../../../shared/components/common/LeafPattern";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import { goBackOr } from "../../../shared/utils/navigation";
import { TahapCard } from "../components/TahapCard";
import type { PlanActivity, RicePhase } from "../../../shared/store/planStore";

const PHASE_NAMES: Record<RicePhase, string> = {
  vegetative: "Fase Vegetatif",
  generative: "Fase Generatif",
  harvest: "Fase Panen",
};

interface FaseDetailPageProps {
  phase: RicePhase;
  activities: PlanActivity[];
  loading: boolean;
  onToggleActivity: (activity: PlanActivity) => void;
}

export default function FaseDetailPage({
  phase,
  activities,
  loading,
  onToggleActivity,
}: FaseDetailPageProps) {
  const handleBack = () => goBackOr("/laporan");

  return (
    <View style={styles.screen}>
      <LeafPattern opacity={0.2} />

      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          hitSlop={12}
          style={styles.backButton}
          accessibilityRole="button"
        >
          <Text style={styles.backIcon}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Laporan</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {!loading && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{PHASE_NAMES[phase]}</Text>
            {activities.map((activity) => (
              <TahapCard
                key={activity.id}
                title={activity.title}
                desc={activity.description}
                date={formatDate(activity.scheduledDate)}
                done={activity.isComplete}
                onToggle={() => onToggleActivity(activity)}
              />
            ))}
          </View>
        )}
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

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: {
    height: 64,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  backButton: { position: "absolute", left: 16, padding: 4 },
  backIcon: { fontSize: 28, color: colors.text },
  headerTitle: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.text,
  },
  content: { padding: 16, gap: 20, paddingBottom: 32 },
  section: { gap: 12 },
  sectionTitle: {
    fontFamily: fonts.bold,
    fontSize: 26,
    color: colors.text,
  },
});

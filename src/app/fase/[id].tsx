import { useCallback, useState } from "react";
import { Alert } from "react-native";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import FaseDetailPage from "../../features/tahap/pages/FaseDetailPage";
import { planStore } from "../../shared/store/planStore";
import type { PlanActivity, RicePhase } from "../../shared/store/planStore";

export default function FaseRoute() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const phaseId = Array.isArray(id) ? id[0] : id;
  const phase: RicePhase | undefined =
    phaseId === "vegetative" ||
    phaseId === "generative" ||
    phaseId === "harvest"
      ? phaseId
      : undefined;
  const [activities, setActivities] = useState<PlanActivity[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let isFocused = true;

      if (!phase) {
        Alert.alert("Fase tidak ditemukan", "Kembali ke laporan plan.");
        router.replace("/laporan");
        return () => {
          isFocused = false;
        };
      }

      void planStore
        .getActivePlan()
        .then((plan) => {
          if (!isFocused) return;
          if (!plan) {
            router.replace("/home");
            return;
          }
          setActivities(
            plan.activities.filter(
              (activity) => activity.phase === phase && activity.isSeeded,
            ),
          );
        })
        .catch((error: unknown) => {
          if (isFocused) {
            Alert.alert(
              "Gagal memuat aktivitas",
              error instanceof Error ? error.message : "Terjadi kesalahan.",
            );
          }
        })
        .finally(() => {
          if (isFocused) setLoading(false);
        });

      return () => {
        isFocused = false;
      };
    }, [phase]),
  );

  const handleToggleActivity = async (activity: PlanActivity) => {
    try {
      await planStore.setActivityComplete(activity.id, !activity.isComplete);
      const plan = await planStore.getActivePlan();
      setActivities(
        plan?.activities.filter(
          (item) => item.phase === phase && item.isSeeded,
        ) ?? [],
      );
    } catch (error) {
      Alert.alert(
        "Gagal memperbarui aktivitas",
        error instanceof Error ? error.message : "Terjadi kesalahan.",
      );
    }
  };

  if (!phase) return null;

  return (
    <FaseDetailPage
      phase={phase}
      activities={activities}
      loading={loading}
      onToggleActivity={(activity) => void handleToggleActivity(activity)}
    />
  );
}

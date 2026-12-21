import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, View } from "react-native";
import PlanDetailPage from "../features/plan/pages/PlanDetailPage";
import { AppHeader } from "../shared/components/layout/AppHeader";
import { BottomNav, NavKey } from "../shared/components/layout/BottomNav";
import { planStore } from "../shared/store/planStore";
import type { PlanActivity, UserPlan } from "../shared/store/planStore";
import { auth } from "../shared/lib/firebase";

export default function HomeRoute() {
  const [plan, setPlan] = useState<UserPlan | null>(null);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let isFocused = true;

      void planStore
        .getActivePlan()
        .then((activePlan) => {
          if (isFocused) setPlan(activePlan);
        })
        .catch((error: unknown) => {
          if (isFocused) {
            Alert.alert(
              "Gagal memuat plan",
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
    }, []),
  );

  const handleNavigate = (key: NavKey) => {
    if (key === "home") router.replace("/home");
    if (key === "tambah") router.navigate("/tambah");
    if (key === "pengaturan") router.navigate("/pengaturan");
  };

  const handleToggleActivity = async (activity: PlanActivity) => {
    try {
      await planStore.setActivityComplete(activity.id, !activity.isComplete);
      setPlan(await planStore.getActivePlan());
    } catch (error) {
      Alert.alert(
        "Gagal memperbarui aktivitas",
        error instanceof Error ? error.message : "Terjadi kesalahan.",
      );
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <AppHeader title="Pula Padee" />
      <View style={{ flex: 1 }}>
        <PlanDetailPage
          plan={plan}
          userName={
            auth.currentUser?.displayName ??
            auth.currentUser?.email?.split("@")[0] ??
            "User"
          }
          loading={loading}
          onAddPlan={() => router.navigate("/tambah")}
          onAddSchedule={() => router.navigate("/aktivitas")}
          onOpenReport={() => router.navigate("/laporan")}
          onToggleActivity={(activity) => void handleToggleActivity(activity)}
        />
      </View>
      <BottomNav active="home" onNavigate={handleNavigate} />
    </View>
  );
}

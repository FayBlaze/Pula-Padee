import { router } from "expo-router";
import { View } from "react-native";
import PlanDetailPage from "../features/plan/pages/PlanDetailPage";
import { AppHeader } from "../shared/components/layout/AppHeader";
import { BottomNav, NavKey } from "../shared/components/layout/BottomNav";
import { planStore } from "../shared/store/planStore";

export default function HomeRoute() {
  const planName = planStore.get();

  const handleNavigate = (key: NavKey) => {
    if (key === "home") router.replace("/home");
    if (key === "tambah") router.navigate("/tambah");
    if (key === "pengaturan") router.navigate("/pengaturan");
  };

  return (
    <View style={{ flex: 1 }}>
      <AppHeader title="Pula Padee" />
      <View style={{ flex: 1 }}>
        <PlanDetailPage
          planName={planName}
          onAddPlan={() => router.navigate("/tambah")}
          onAddSchedule={() => router.navigate("/aktivitas")}
          onOpenReport={() => router.navigate("/laporan")}
        />
      </View>
      <BottomNav active="home" onNavigate={handleNavigate} />
    </View>
  );
}

import { router } from "expo-router";
import { View } from "react-native";
import PlanListPage from "../features/plan/pages/PlanListPage";
import { AppHeader } from "../shared/components/layout/AppHeader";
import { BottomNav, NavKey } from "../shared/components/layout/BottomNav";
import { planStore } from "../shared/store/planStore";

export default function TambahRoute() {
  const handleNavigate = (key: NavKey) => {
    if (key === "home") router.replace("/home");
    if (key === "tambah") return;
    if (key === "pengaturan") router.navigate("/pengaturan");
  };

  return (
    <View style={{ flex: 1 }}>
      <AppHeader title="Plan" />
      <View style={{ flex: 1 }}>
        <PlanListPage
          onAddPlan={async (name, varietyId) => {
            await planStore.createPlan(name, varietyId);
            router.replace("/home");
          }}
        />
      </View>
      <BottomNav active="tambah" onNavigate={handleNavigate} />
    </View>
  );
}

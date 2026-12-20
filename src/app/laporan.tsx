import { View } from "react-native";
import LaporanPage from "../features/plan/pages/LaporanPage";
import { AppHeader } from "../shared/components/layout/AppHeader";
import { colors } from "../shared/constants/colors";
import { planStore } from "../shared/store/planStore";
import { goBackOr } from "../shared/utils/navigation";

export default function LaporanRoute() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader title="Laporan" onBack={() => goBackOr("/home")} />
      <LaporanPage planName={planStore.get() ?? "Plan"} />
    </View>
  );
}

import { useCallback, useState } from "react";
import { Alert, View } from "react-native";
import { router, useFocusEffect } from "expo-router";
import LaporanPage from "../features/plan/pages/LaporanPage";
import { AppHeader } from "../shared/components/layout/AppHeader";
import { colors } from "../shared/constants/colors";
import { planStore } from "../shared/store/planStore";
import type { UserPlan } from "../shared/store/planStore";
import { goBackOr } from "../shared/utils/navigation";

export default function LaporanRoute() {
  const [plan, setPlan] = useState<UserPlan | null>(null);

  useFocusEffect(
    useCallback(() => {
      let isFocused = true;

      void planStore
        .getActivePlan()
        .then((activePlan) => {
          if (!isFocused) return;
          if (!activePlan) {
            router.replace("/home");
            return;
          }
          setPlan(activePlan);
        })
        .catch((error: unknown) => {
          if (isFocused) {
            Alert.alert(
              "Gagal memuat laporan",
              error instanceof Error ? error.message : "Terjadi kesalahan.",
            );
          }
        });

      return () => {
        isFocused = false;
      };
    }, []),
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader title="Laporan" onBack={() => goBackOr("/home")} />
      {plan ? <LaporanPage plan={plan} /> : null}
    </View>
  );
}

import React, { useState } from "react";
import { View } from "react-native";
import { AppHeader } from "../shared/components/layout/AppHeader";
import { BottomNav, NavKey } from "../shared/components/layout/BottomNav";
import PlanDetailPage from "../features/plan/pages/PlanDetailPage";
import PlanListPage from "../features/plan/pages/PlanListPage";
import AddPlanPage from "../features/plan/pages/AddPlanPage";
import ActivityFormPage from "../features/activity/pages/ActivityFormPage";
import SettingsPage from "../features/profile/pages/SettingsPage";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";

type Screen =
  | "home"
  | "plan"
  | "tambah"
  | "pengaturan"
  | "aktivitas"
  | "login"
  | "register";

const HEADER: Partial<Record<Screen, { title: string; back?: Screen }>> = {
  home: { title: "Pula Padee" },
  plan: { title: "Plan" },
  tambah: { title: "Pula Padee" },
  pengaturan: { title: "Pengaturan", back: "home" },
  aktivitas: { title: "Aktivitas Baru", back: "home" },
};

const NAV_SCREENS: Screen[] = ["home", "plan", "tambah"];

export default function Index() {
  const [screen, setScreen] = useState<Screen>("login");
  const header = HEADER[screen];
  const showNav = NAV_SCREENS.includes(screen);
  const navKey: NavKey =
    screen === "tambah"
      ? "tambah"
      : screen === "pengaturan"
        ? "pengaturan"
        : "home";

  return (
    <View style={{ flex: 1 }}>
      {header ? (
        <AppHeader
          title={header.title}
          onBack={
            header.back ? () => setScreen(header.back as Screen) : undefined
          }
        />
      ) : null}

      <View style={{ flex: 1 }}>
        {screen === "home" && (
          <PlanDetailPage onAddSchedule={() => setScreen("aktivitas")} />
        )}
        {screen === "plan" && <PlanListPage />}
        {screen === "tambah" && <AddPlanPage onAdd={() => setScreen("plan")} />}
        {screen === "pengaturan" && <SettingsPage />}
        {screen === "aktivitas" && (
          <ActivityFormPage onSubmit={() => setScreen("home")} />
        )}
        {screen === "login" && (
          <LoginPage
            onRegister={() => setScreen("register")}
            onLogin={() => setScreen("home")}
          />
        )}
        {screen === "register" && (
          <RegisterPage
            onBack={() => setScreen("login")}
            onLogin={() => setScreen("login")}
          />
        )}
      </View>

      {showNav && (
        <BottomNav active={navKey} onNavigate={(key) => setScreen(key)} />
      )}
    </View>
  );
}

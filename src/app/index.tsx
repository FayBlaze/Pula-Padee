import { useState } from "react";
import { View } from "react-native";
import ActivityFormPage from "../features/activity/pages/ActivityFormPage";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import LaporanPage from "../features/plan/pages/LaporanPage";
import PlanDetailPage from "../features/plan/pages/PlanDetailPage";
import PlanListPage from "../features/plan/pages/PlanListPage";
import SettingsPage from "../features/profile/pages/SettingsPage";
import { AppHeader } from "../shared/components/layout/AppHeader";
import { BottomNav, NavKey } from "../shared/components/layout/BottomNav";

type Screen =
  | "home"
  | "tambah"
  | "pengaturan"
  | "aktivitas"
  | "laporan"
  | "login"
  | "register";

const HEADER: Partial<Record<Screen, { title: string; back?: Screen }>> = {
  home: { title: "Pula Padee" },
  tambah: { title: "Plan" },
  pengaturan: { title: "Pengaturan", back: "home" },
  aktivitas: { title: "Aktivitas Baru", back: "home" },
  laporan: { title: "Laporan", back: "home" },
};

const NAV_SCREENS: Screen[] = ["home", "tambah"];

// Nama plan dummy untuk user yang login (sudah punya plan)
const EXISTING_PLAN = "Plan Dhea";

export default function Index() {
  const [screen, setScreen] = useState<Screen>("login");
  // null = belum ada plan (user baru daftar)
  const [planName, setPlanName] = useState<string | null>(null);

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
          <PlanDetailPage
            planName={planName}
            onAddPlan={() => setScreen("tambah")}
            onAddSchedule={() => setScreen("aktivitas")}
            onOpenReport={() => setScreen("laporan")}
          />
        )}
        {screen === "tambah" && (
          <PlanListPage
            onAddPlan={(nama) => {
              setPlanName(nama);
              setScreen("home");
            }}
          />
        )}
        {screen === "laporan" && <LaporanPage planName={planName ?? ""} />}
        {screen === "pengaturan" && <SettingsPage />}
        {screen === "aktivitas" && (
          <ActivityFormPage onSubmit={() => setScreen("home")} />
        )}
        {screen === "login" && (
          <LoginPage
            onRegister={() => setScreen("register")}
            onLogin={() => {
              // user login = sudah punya plan
              setPlanName(EXISTING_PLAN);
              setScreen("home");
            }}
          />
        )}
        {screen === "register" && (
          <RegisterPage
            onBack={() => setScreen("login")}
            onLogin={() => setScreen("login")}
            onSubmit={() => {
              // user baru daftar = belum punya plan
              setPlanName(null);
              setScreen("home");
            }}
          />
        )}
      </View>

      {showNav && (
        <BottomNav active={navKey} onNavigate={(key) => setScreen(key)} />
      )}
    </View>
  );
}

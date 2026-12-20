import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import { planStore } from "../shared/store/planStore";

export default function Index() {
  const [screen, setScreen] = useState<"login" | "register">("login");

  return (
    <View style={{ flex: 1 }}>
      {screen === "login" && (
        <LoginPage
          onRegister={() => setScreen("register")}
          onLogin={() => {
            // User yang login sudah punya plan
            planStore.set("Plan Dhea");
            router.replace("/home");
          }}
        />
      )}
      {screen === "register" && (
        <RegisterPage
          onBack={() => setScreen("login")}
          onLogin={() => setScreen("login")}
          onSubmit={() => {
            // User baru belum punya plan
            planStore.set(null);
            router.replace("/home");
          }}
        />
      )}
    </View>
  );
}

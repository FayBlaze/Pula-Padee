import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";

export default function Index() {
  const [screen, setScreen] = useState<"login" | "register">("login");

  return (
    <View style={{ flex: 1 }}>
      {screen === "login" && (
        <LoginPage
          onRegister={() => setScreen("register")}
          onEmailLogin={() => router.replace("/home")}
          onLogin={() => router.replace("/home")}
        />
      )}
      {screen === "register" && (
        <RegisterPage
          onBack={() => setScreen("login")}
          onLogin={() => setScreen("login")}
          onSubmit={() => router.replace("/home")}
        />
      )}
    </View>
  );
}

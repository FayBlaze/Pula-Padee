import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { LeafPattern } from "../../../shared/components/common/LeafPattern";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import { signInWithEmail } from "../services/authService";

interface LoginPageProps {
  onLogin?: () => void;
  onRegister?: () => void;
}

function showMessage(title: string, message: string) {
  if (Platform.OS === "web") {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
}

export default function LoginPage({ onLogin, onRegister }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      showMessage("Data Belum Lengkap", "Email dan password wajib diisi.");
      return;
    }

    try {
      setLoading(true);
      await signInWithEmail(email, password);
      onLogin?.();
    } catch (err: any) {
      showMessage("Gagal Masuk", err?.message || "Email atau password salah.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.screen}>
      <LeafPattern />

      <View style={styles.card}>
        <Text style={styles.title}>Daftar</Text>
        <Text style={styles.subtitle}>Masukkan email dan password</Text>

        <View style={styles.input}>
          <Ionicons name="mail-outline" size={20} color={colors.text} />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Masukkan email"
            placeholderTextColor={colors.mutedLight}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.inputText}
          />
        </View>

        <View style={styles.input}>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Masukkan Password"
            placeholderTextColor={colors.mutedLight}
            secureTextEntry
            style={styles.inputText}
          />
        </View>

        <Pressable onPress={onRegister} accessibilityRole="link">
          <Text style={styles.link}>Belum punya akun? Daftar</Text>
        </Pressable>

        <View style={{ flex: 1 }} />

        <Pressable
          style={[styles.button, loading && { opacity: 0.7 }]}
          onPress={handleLogin}
          disabled={loading}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>
            {loading ? "Memproses..." : "Login"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, padding: 16 },
  card: {
    flex: 1,
    backgroundColor: colors.highlight,
    borderRadius: 24,
    padding: 24,
    gap: 16,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 28,
    color: colors.text,
    textAlign: "center",
    marginTop: 32,
  },
  subtitle: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    color: colors.primary,
    textAlign: "center",
    marginTop: 8,
  },
  input: {
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  inputText: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.text,
  },
  link: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.primary,
    marginTop: 8,
  },
  button: {
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.secondary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  buttonText: { fontFamily: fonts.bold, fontSize: 16, color: colors.text },
});

import { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { LeafPattern } from "../../../shared/components/common/LeafPattern";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";

interface LoginPageProps {
  onLogin?: () => void;
  onRegister?: () => void;
}

export default function LoginPage({ onLogin, onRegister }: LoginPageProps) {
  const [nama, setNama] = useState("");
  const [sandi, setSandi] = useState("");

  return (
    <View style={styles.screen}>
      <LeafPattern opacity={0.25} />

      <View style={styles.card}>
        <Text style={styles.title}>MASUK</Text>
        <Text style={styles.subtitle}>Selamat datang di Pula Padee</Text>

        <Text style={styles.label}>Nama</Text>
        <View style={styles.input}>
          <Image
            source={require("../../../../assets/images/login/user.png")}
            style={styles.icon}
            resizeMode="contain"
          />
          <TextInput
            value={nama}
            onChangeText={setNama}
            placeholder="Masukkan Nama Anda"
            placeholderTextColor={colors.mutedLight}
            autoCapitalize="words"
            style={styles.inputText}
          />
        </View>

        <Text style={styles.label}>Sandi</Text>
        <View style={styles.input}>
          <Image
            source={require("../../../../assets/images/login/key.png")}
            style={styles.icon}
            resizeMode="contain"
          />
          <TextInput
            value={sandi}
            onChangeText={setSandi}
            placeholder="Masukkan Sandi"
            placeholderTextColor={colors.mutedLight}
            secureTextEntry
            style={styles.inputText}
          />
        </View>

        <Pressable onPress={onRegister} accessibilityRole="link">
          <Text style={styles.link}>
            Belum punya akun? <Text style={styles.linkAccent}>Daftar</Text>
          </Text>
        </Pressable>

        <Pressable
          style={styles.button}
          onPress={onLogin}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>LOGIN</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    padding: 18,
  },
  card: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 24,
    gap: 10,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 28,
    color: colors.text,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.background,
    textAlign: "center",
    marginBottom: 6,
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    color: colors.background,
    marginTop: 2,
  },
  input: {
    height: 50,
    borderRadius: 12,
    backgroundColor: colors.background,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  icon: { width: 22, height: 22 },
  inputText: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.text,
  },
  link: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.background,
    marginTop: 8,
  },
  linkAccent: { color: colors.accent },
  button: {
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.text,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 6,
  },
  buttonText: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.accent,
  },
});

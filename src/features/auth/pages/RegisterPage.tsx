import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Alert,
  KeyboardTypeOptions,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { LeafPattern } from "../../../shared/components/common/LeafPattern";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import { signUpWithEmail } from "../services/authService";

interface RegisterPageProps {
  onBack?: () => void;
  onLogin?: () => void;
}

function showMessage(title: string, message: string, onOk?: () => void) {
  if (Platform.OS === "web") {
    window.alert(`${title}\n\n${message}`);
    onOk?.();
  } else {
    Alert.alert(title, message, [{ text: "OK", onPress: onOk }]);
  }
}

export default function RegisterPage({ onBack, onLogin }: RegisterPageProps) {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!nama.trim()) {
      showMessage("Data Belum Lengkap", "Nama lengkap wajib diisi.");
      return;
    }
    if (!email.trim()) {
      showMessage("Data Belum Lengkap", "Email wajib diisi.");
      return;
    }
    if (password.length < 8) {
      showMessage("Kata Sandi Lemah", "Kata sandi minimal 8 karakter.");
      return;
    }
    if (password !== confirmPassword) {
      showMessage(
        "Kata Sandi Tidak Cocok",
        "Konfirmasi kata sandi harus sama dengan kata sandi.",
      );
      return;
    }
    if (!agree) {
      showMessage(
        "Persetujuan Diperlukan",
        "Silakan centang persetujuan Syarat & Ketentuan terlebih dahulu.",
      );
      return;
    }

    try {
      setLoading(true);
      await signUpWithEmail(nama, email, password);
      showMessage(
        "Pendaftaran Berhasil",
        "Akun kamu berhasil dibuat. Silakan masuk menggunakan email dan kata sandi.",
        onLogin,
      );
    } catch (err: any) {
      showMessage(
        "Gagal Mendaftar",
        err?.message || "Terjadi kesalahan saat membuat akun.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.screen}>
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <LeafPattern />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.topRow}>
            <Pressable
              onPress={onBack}
              style={styles.backCircle}
              accessibilityRole="button"
              accessibilityLabel="Kembali"
            >
              <Ionicons name="arrow-back" size={20} color={colors.text} />
            </Pressable>
            <View style={styles.badge}>
              <Ionicons name="leaf-outline" size={14} color={colors.dark} />
              <Text style={styles.badgeText}>Akun Baru</Text>
            </View>
          </View>

          <Text style={styles.title}>Buat Akun Baru</Text>
          <Text style={styles.subtitle}>
            Lengkapi data di bawah ini untuk mulai bergabung bersama kami.
          </Text>

          <Field
            label="Nama Lengkap"
            icon="person-outline"
            placeholder="Contoh: Siti Rahma"
            value={nama}
            onChangeText={setNama}
            autoCapitalize="words"
          />
          <Field
            label="Email"
            icon="mail-outline"
            placeholder="nama@email.com"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <Field
            label="Kata Sandi"
            icon="lock-closed-outline"
            placeholder="Minimal 8 karakter"
            secure
            value={password}
            onChangeText={setPassword}
          />
          <Field
            label="Konfirmasi Kata Sandi"
            icon="lock-open-outline"
            placeholder="Ulangi kata sandi"
            secure
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          <Pressable
            style={styles.agreeRow}
            onPress={() => setAgree(!agree)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: agree }}
          >
            <View style={[styles.checkbox, agree && styles.checkboxOn]}>
              {agree ? (
                <Ionicons name="checkmark" size={14} color={colors.white} />
              ) : null}
            </View>
            <Text style={styles.agreeText}>
              Saya menyetujui{" "}
              <Text style={styles.link}>Syarat & Ketentuan</Text> serta{" "}
              <Text style={styles.link}>Kebijakan Privasi</Text>
            </Text>
          </Pressable>

          <Pressable
            style={[styles.primaryButton, loading && { opacity: 0.7 }]}
            onPress={handleRegister}
            disabled={loading}
            accessibilityRole="button"
          >
            <Text style={styles.primaryText}>
              {loading ? "Mendaftarkan..." : "Daftar Sekarang"}
            </Text>
          </Pressable>

          <View style={styles.divider} />

          <Pressable style={styles.googleButton} accessibilityRole="button">
            <Ionicons
              name="person-add-outline"
              size={18}
              color={colors.primary}
            />
            <Text style={styles.googleText}>Daftar dengan Google</Text>
          </Pressable>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Sudah punya akun? </Text>
            <Pressable onPress={onLogin} accessibilityRole="link">
              <Text style={styles.footerLink}>Masuk</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

interface FieldProps {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  placeholder: string;
  secure?: boolean;
  keyboardType?: KeyboardTypeOptions;
  value: string;
  onChangeText: (text: string) => void;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
}

function Field({
  label,
  icon,
  placeholder,
  secure,
  keyboardType,
  value,
  onChangeText,
  autoCapitalize = "none",
}: FieldProps) {
  const [visible, setVisible] = useState(false);
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.input}>
        <Ionicons name={icon} size={18} color={colors.dark} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.mutedLight}
          secureTextEntry={secure && !visible}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          style={styles.inputText}
        />
        {secure ? (
          <Pressable onPress={() => setVisible(!visible)} hitSlop={8}>
            <Ionicons
              name={visible ? "eye-off-outline" : "eye-outline"}
              size={20}
              color={colors.text}
            />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { padding: 16 },
  card: {
    backgroundColor: colors.highlight,
    borderRadius: 24,
    padding: 20,
    gap: 14,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  backCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.white,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: { fontFamily: fonts.semibold, fontSize: 12, color: colors.dark },
  title: { fontFamily: fonts.bold, fontSize: 26, color: colors.text },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  field: { gap: 6 },
  label: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text },
  input: {
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  inputText: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.text,
    padding: 0,
  },
  agreeRow: { flexDirection: "row", alignItems: "flex-start", gap: 10 },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: colors.mutedLight,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  checkboxOn: { backgroundColor: colors.dark, borderColor: colors.dark },
  agreeText: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.text,
    lineHeight: 18,
  },
  link: { color: colors.primary, textDecorationLine: "underline" },
  primaryButton: {
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.dark,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryText: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.highlight,
  },
  divider: { height: 1, backgroundColor: colors.secondary },
  googleButton: {
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.mutedLight,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  googleText: { fontFamily: fonts.bold, fontSize: 14, color: colors.text },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: { fontFamily: fonts.regular, fontSize: 13, color: colors.text },
  footerLink: {
    fontFamily: fonts.bold,
    fontSize: 13,
    color: colors.primary,
    textDecorationLine: "underline",
  },
});

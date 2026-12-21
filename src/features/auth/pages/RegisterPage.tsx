import { useState } from "react";
import {
  Alert,
  Image,
  ImageSourcePropType,
  KeyboardTypeOptions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { LeafPattern } from "../../../shared/components/common/LeafPattern";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import { auth } from "../../../shared/lib/firebase";
import { getAuthErrorMessage } from "../auth-error";

interface RegisterPageProps {
  onBack?: () => void;
  onLogin?: () => void;
  onSubmit?: () => void;
}

export default function RegisterPage({ onLogin, onSubmit }: RegisterPageProps) {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [sandi, setSandi] = useState("");
  const [konfirmasiSandi, setKonfirmasiSandi] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const normalizedName = nama.trim();
    const normalizedEmail = email.trim();

    if (!normalizedName || !normalizedEmail || !sandi || !konfirmasiSandi) {
      Alert.alert("Pendaftaran Gagal", "Lengkapi nama, email, dan sandi.");
      return;
    }

    if (sandi !== konfirmasiSandi) {
      Alert.alert("Pendaftaran Gagal", "Konfirmasi sandi tidak cocok.");
      return;
    }

    setLoading(true);
    try {
      const { user } = await createUserWithEmailAndPassword(
        auth,
        normalizedEmail,
        sandi,
      );
      try {
        await updateProfile(user, { displayName: normalizedName });
      } catch (error) {
        Alert.alert(
          "Akun Dibuat",
          `Akun berhasil dibuat, tetapi nama profil tidak tersimpan. ${getAuthErrorMessage(error)}`,
        );
      }
      onSubmit?.();
    } catch (error) {
      Alert.alert("Pendaftaran Gagal", getAuthErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.screen}>
      <LeafPattern opacity={0.25} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.title}>DAFTAR</Text>
          <Text style={styles.subtitle}>Selamat datang di Pula Padee</Text>

          <Field
            label="Nama"
            icon={require("../../../../assets/images/register/user2.png")}
            placeholder="Budi"
            value={nama}
            onChangeText={setNama}
          />
          <Field
            label="Email"
            icon={require("../../../../assets/images/register/email.png")}
            placeholder="example@gmail.com"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <Field
            label="Nomor Telepon"
            icon={require("../../../../assets/images/register/phone.png")}
            placeholder="+62 - XXX-XXX"
            keyboardType="phone-pad"
          />
          <Field
            label="Sandi"
            icon={require("../../../../assets/images/register/key2.png")}
            placeholder="Masukkan Sandi"
            secure
            value={sandi}
            onChangeText={setSandi}
          />
          <Field
            label="Konfirmasi Sandi"
            icon={require("../../../../assets/images/register/key2.png")}
            placeholder="Masukkan ulang sandi"
            secure
            value={konfirmasiSandi}
            onChangeText={setKonfirmasiSandi}
          />

          <View style={styles.footer}>
            <Text style={styles.footerText}>Sudah punya akun? </Text>
            <Pressable onPress={onLogin} accessibilityRole="link">
              <Text style={styles.footerLink}>Login</Text>
            </Pressable>
          </View>

          <Pressable
            style={styles.button}
            onPress={() => void handleSubmit()}
            disabled={loading}
            accessibilityRole="button"
            accessibilityState={{ disabled: loading }}
          >
            <Text style={styles.buttonText}>DAFTAR</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

interface FieldProps {
  label: string;
  icon: ImageSourcePropType;
  placeholder: string;
  secure?: boolean;
  keyboardType?: KeyboardTypeOptions;
  value?: string;
  onChangeText?: (value: string) => void;
}

function Field({
  label,
  icon,
  placeholder,
  secure,
  keyboardType,
  value,
  onChangeText,
}: FieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.input}>
        <Image source={icon} style={styles.icon} resizeMode="contain" />
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={colors.mutedLight}
          secureTextEntry={secure}
          keyboardType={keyboardType}
          value={value}
          onChangeText={onChangeText}
          autoCapitalize="none"
          style={styles.inputText}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { padding: 18, flexGrow: 1, justifyContent: "center" },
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
  field: { gap: 6 },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    color: colors.background,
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
  footer: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  footerText: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.background,
  },
  footerLink: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.accent,
  },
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

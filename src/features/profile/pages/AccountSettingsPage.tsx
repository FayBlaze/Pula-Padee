import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { sendPasswordResetEmail } from "firebase/auth";
import { AppHeader } from "../../../shared/components/layout/AppHeader";
import { LeafPattern } from "../../../shared/components/common/LeafPattern";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import { auth } from "../../../shared/lib/firebase";
import { goBackOr } from "../../../shared/utils/navigation";

export default function AccountSettingsPage() {
  const [sendingReset, setSendingReset] = useState(false);
  const user = auth.currentUser;
  const email = user?.email;
  const supportsPasswordReset = user?.providerData.some(
    (provider) => provider.providerId === "password",
  );

  const handlePasswordReset = async () => {
    if (!email || sendingReset) return;

    setSendingReset(true);
    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert(
        "Email terkirim",
        `Tautan untuk mengatur ulang kata sandi telah dikirim ke ${email}.`,
      );
    } catch (error) {
      Alert.alert(
        "Gagal mengirim email",
        error instanceof Error ? error.message : "Terjadi kesalahan.",
      );
    } finally {
      setSendingReset(false);
    }
  };

  return (
    <View style={styles.screen}>
      <LeafPattern opacity={0.25} />
      <AppHeader title="Pengaturan" onBack={() => goBackOr("/pengaturan")} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.intro}>
          <Text style={styles.title}>Keamanan akun</Text>
          <Text style={styles.description}>
            Kelola akses akun Pula Padee dan pastikan informasi loginmu tetap
            aman.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.accountRow}>
            <Ionicons name="mail-outline" size={21} color={colors.primary} />
            <View style={styles.accountText}>
              <Text style={styles.label}>Email akun</Text>
              <Text style={styles.value}>{email ?? "Belum tersedia"}</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Kata sandi</Text>
          {supportsPasswordReset && email ? (
            <>
              <Text style={styles.description}>
                Kami akan mengirim tautan pengaturan ulang ke email akunmu.
              </Text>
              <Pressable
                style={({ pressed }) => [
                  styles.resetButton,
                  pressed && styles.pressed,
                  sendingReset && styles.disabled,
                ]}
                onPress={() => void handlePasswordReset()}
                disabled={sendingReset}
                accessibilityRole="button"
                accessibilityState={{ disabled: sendingReset }}
              >
                {sendingReset ? (
                  <ActivityIndicator color={colors.background} />
                ) : (
                  <>
                    <Ionicons
                      name="key-outline"
                      size={19}
                      color={colors.background}
                    />
                    <Text style={styles.resetButtonText}>
                      Kirim tautan reset kata sandi
                    </Text>
                  </>
                )}
              </Pressable>
            </>
          ) : (
            <Text style={styles.description}>
              Akun ini tidak menggunakan kata sandi Pula Padee. Pengaturan
              login dikelola melalui penyedia akun yang kamu gunakan.
            </Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, gap: 14, paddingBottom: 32 },
  intro: { gap: 6, paddingVertical: 4 },
  title: { fontFamily: fonts.bold, fontSize: 20, color: colors.text },
  description: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 21,
    color: colors.muted,
  },
  card: {
    padding: 16,
    borderRadius: 14,
    backgroundColor: colors.white,
    gap: 12,
  },
  accountRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  accountText: { flex: 1, gap: 3 },
  label: { fontFamily: fonts.medium, fontSize: 12, color: colors.mutedLight },
  value: { fontFamily: fonts.semibold, fontSize: 14, color: colors.text },
  sectionTitle: { fontFamily: fonts.semibold, fontSize: 16, color: colors.text },
  resetButton: {
    minHeight: 46,
    borderRadius: 10,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 12,
  },
  resetButtonText: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.background,
  },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.6 },
});

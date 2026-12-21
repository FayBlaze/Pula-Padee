import { useCallback, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "expo-router";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { AppHeader } from "../../../shared/components/layout/AppHeader";
import { LeafPattern } from "../../../shared/components/common/LeafPattern";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import { auth } from "../../../shared/lib/firebase";
import { getSupabaseClient } from "../../../shared/lib/supabase";
import { goBackOr } from "../../../shared/utils/navigation";

export default function ProfileDetailPage() {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [avatarLoading, setAvatarLoading] = useState(true);
  const user = auth.currentUser;
  const name =
    user?.displayName?.trim() || user?.email?.split("@")[0] || "Pengguna";

  useFocusEffect(
    useCallback(() => {
      let isFocused = true;

      const loadAvatar = async () => {
        try {
          if (!user) throw new Error("Sesi login tidak ditemukan.");

          const supabase = getSupabaseClient();
          const { data: profile, error } = await supabase
            .from("user_profiles")
            .select("avatar_path, updated_at")
            .eq("owner_id", user.uid)
            .maybeSingle();

          if (error) throw error;
          if (!profile?.avatar_path) {
            if (isFocused) setAvatarUrl(null);
            return;
          }

          const { data } = supabase.storage
            .from("avatars")
            .getPublicUrl(profile.avatar_path);

          if (isFocused) {
            setAvatarUrl(
              `${data.publicUrl}?v=${encodeURIComponent(profile.updated_at)}`,
            );
          }
        } catch (error) {
          if (isFocused) {
            Alert.alert(
              "Gagal memuat profil",
              error instanceof Error ? error.message : "Terjadi kesalahan.",
            );
          }
        } finally {
          if (isFocused) setAvatarLoading(false);
        }
      };

      setAvatarLoading(true);
      void loadAvatar();

      return () => {
        isFocused = false;
      };
    }, [user]),
  );

  return (
    <View style={styles.screen}>
      <LeafPattern opacity={0.25} />
      <AppHeader title="Profil" onBack={() => goBackOr("/pengaturan")} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            {avatarUrl ? (
              <Image
                source={{ uri: avatarUrl }}
                style={styles.avatarImage}
                contentFit="cover"
                cachePolicy="none"
                onError={() => {
                  setAvatarUrl(null);
                  Alert.alert(
                    "Foto profil tidak dapat dimuat",
                    "Coba pilih foto profil kembali dari halaman Pengaturan.",
                  );
                }}
              />
            ) : (
              <Text style={styles.avatarInitial}>
                {name.charAt(0).toUpperCase()}
              </Text>
            )}
          </View>
          {avatarLoading ? (
            <Text style={styles.mutedText}>Memuat foto profil...</Text>
          ) : null}
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.email}>{user?.email ?? "Email belum tersedia"}</Text>
        </View>

        <View style={styles.detailsCard}>
          <Text style={styles.sectionTitle}>Informasi akun</Text>
          <View style={styles.detailRow}>
            <Ionicons name="person-outline" size={20} color={colors.primary} />
            <View style={styles.detailText}>
              <Text style={styles.detailLabel}>Nama pengguna</Text>
              <Text style={styles.detailValue}>{name}</Text>
            </View>
          </View>
          <View style={styles.separator} />
          <View style={styles.detailRow}>
            <Ionicons name="mail-outline" size={20} color={colors.primary} />
            <View style={styles.detailText}>
              <Text style={styles.detailLabel}>Email</Text>
              <Text style={styles.detailValue}>
                {user?.email ?? "Belum tersedia"}
              </Text>
            </View>
          </View>
          {user?.metadata.creationTime ? (
            <>
              <View style={styles.separator} />
              <View style={styles.detailRow}>
                <Ionicons
                  name="calendar-outline"
                  size={20}
                  color={colors.primary}
                />
                <View style={styles.detailText}>
                  <Text style={styles.detailLabel}>Bergabung sejak</Text>
                  <Text style={styles.detailValue}>
                    {new Date(user.metadata.creationTime).toLocaleDateString(
                      "id-ID",
                      { day: "numeric", month: "long", year: "numeric" },
                    )}
                  </Text>
                </View>
              </View>
            </>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, gap: 16, paddingBottom: 32 },
  profileCard: {
    alignItems: "center",
    padding: 20,
    gap: 8,
    backgroundColor: colors.highlight,
    borderRadius: 16,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    marginBottom: 4,
  },
  avatarImage: { width: "100%", height: "100%" },
  avatarInitial: {
    fontFamily: fonts.bold,
    fontSize: 40,
    color: colors.text,
  },
  mutedText: { fontFamily: fonts.medium, fontSize: 12, color: colors.mutedLight },
  name: { fontFamily: fonts.bold, fontSize: 19, color: colors.text },
  email: { fontFamily: fonts.medium, fontSize: 14, color: colors.muted },
  detailsCard: {
    padding: 16,
    borderRadius: 14,
    backgroundColor: colors.white,
    gap: 14,
  },
  sectionTitle: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: colors.text,
  },
  detailRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  detailText: { flex: 1, gap: 3 },
  detailLabel: { fontFamily: fonts.medium, fontSize: 12, color: colors.mutedLight },
  detailValue: { fontFamily: fonts.semibold, fontSize: 14, color: colors.text },
  separator: { height: 1, backgroundColor: colors.highlight },
});

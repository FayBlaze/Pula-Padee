import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { signOut } from "firebase/auth";
import * as ImagePicker from "expo-image-picker";
import { Image } from "expo-image";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import { LeafPattern } from "../../../shared/components/common/LeafPattern";
import { AppHeader } from "../../../shared/components/layout/AppHeader";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import { auth } from "../../../shared/lib/firebase";
import { getSupabaseClient } from "../../../shared/lib/supabase";
import { goBackOr } from "../../../shared/utils/navigation";
import { DeleteAccountModal } from "../components/DeleteAccountModal";

const MENU_ITEMS = [
  {
    title: "Profil",
    icon: "person-outline" as const,
    route: "/profil" as const,
  },
  {
    title: "Pengaturan",
    icon: "settings-outline" as const,
    route: "/pengaturan-akun" as const,
  },
  {
    title: "Tentang",
    icon: "information-circle-outline" as const,
    route: "/tentang" as const,
  },
];
const MAX_AVATAR_SIZE = 5 * 1024 * 1024;

export default function SettingsPage() {
  const [showDelete, setShowDelete] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [avatarLoading, setAvatarLoading] = useState(true);
  const [avatarSaving, setAvatarSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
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
              "Gagal memuat foto profil",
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

  const handleChangeAvatar = async () => {
    if (avatarSaving) return;
    if (!user) {
      Alert.alert("Sesi login tidak ditemukan", "Silakan login kembali.");
      return;
    }

    setAvatarSaving(true);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled) return;
      const image = result.assets[0];
      if (!image) throw new Error("Foto tidak ditemukan. Silakan pilih ulang.");

      const imageRef = await ImageManipulator.manipulate(image.uri, {
        maxWidth: 512,
        maxHeight: 512,
      }).renderAsync();
      const jpegImage = await imageRef.saveAsync({
        format: SaveFormat.JPEG,
        compress: 0.8,
      });
      const imageData = await fetch(jpegImage.uri).then((response) =>
        response.arrayBuffer(),
      );
      if (imageData.byteLength > MAX_AVATAR_SIZE) {
        throw new Error("Ukuran foto maksimal 5 MB.");
      }
      if (auth.currentUser?.uid !== user.uid) {
        throw new Error("Sesi akun berubah. Silakan coba lagi.");
      }

      const supabase = getSupabaseClient();
      const avatarPath = `${user.uid}/avatar`;
      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(avatarPath, imageData, {
          cacheControl: "0",
          contentType: "image/jpeg",
          upsert: true,
        });

      if (uploadError) throw uploadError;

      const updatedAt = new Date().toISOString();
      const { error: profileError } = await supabase
        .from("user_profiles")
        .upsert(
          {
            owner_id: user.uid,
            avatar_path: avatarPath,
            updated_at: updatedAt,
          },
          { onConflict: "owner_id" },
        );

      if (profileError) throw profileError;

      const { data } = supabase.storage
        .from("avatars")
        .getPublicUrl(avatarPath);

      setAvatarUrl(`${data.publicUrl}?v=${encodeURIComponent(updatedAt)}`);
      Alert.alert("Foto profil diperbarui", "Foto profil berhasil disimpan.");
    } catch (error) {
      Alert.alert(
        "Gagal mengganti foto profil",
        error instanceof Error ? error.message : "Terjadi kesalahan.",
      );
    } finally {
      setAvatarSaving(false);
    }
  };

  const handleDeleted = () => {
    // Nanti di sini panggil hapus akun di Supabase (auth + profiles)
    setShowDelete(false);
    router.replace("/");
  };

  const handleLogout = () => {
    if (loggingOut) return;

    const logout = async () => {
      setLoggingOut(true);
      try {
        await signOut(auth);
        router.replace("/");
      } catch (error) {
        setLoggingOut(false);
        Alert.alert(
          "Gagal keluar",
          error instanceof Error ? error.message : "Terjadi kesalahan.",
        );
      }
    };

    if (Platform.OS === "web") {
      if (
        typeof window !== "undefined" &&
        window.confirm("Keluar dari akun Pula Padee?")
      ) {
        void logout();
      }
      return;
    }

    Alert.alert("Keluar akun?", "Kamu perlu login kembali untuk masuk.", [
      { text: "Batal", style: "cancel" },
      { text: "Keluar", style: "destructive", onPress: () => void logout() },
    ]);
  };

  return (
    <View style={styles.screen}>
      <LeafPattern opacity={0.25} />

      <AppHeader
        title="Pengaturan"
        onBack={() => goBackOr("/home")}
        rightAction={{
          icon: "log-out-outline",
          label: "Keluar dari akun",
          onPress: handleLogout,
          disabled: loggingOut,
        }}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.avatarContainer}>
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
                    "Coba pilih foto profil kembali.",
                  );
                }}
              />
            ) : (
              <Text style={styles.avatarInitial}>
                {name.charAt(0).toUpperCase()}
              </Text>
            )}
          </View>
          <Pressable
            onPress={() => void handleChangeAvatar()}
            disabled={avatarSaving || avatarLoading}
            style={styles.editAvatarButton}
            accessibilityRole="button"
            accessibilityLabel="Ganti foto profil"
            accessibilityState={{
              disabled: avatarSaving || avatarLoading,
            }}
          >
            {avatarSaving || avatarLoading ? (
              <ActivityIndicator size="small" color={colors.highlight} />
            ) : (
              <Ionicons name="pencil" size={17} color={colors.highlight} />
            )}
          </Pressable>
        </View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.meta}>{user?.email ?? "Email"}</Text>

        <View style={styles.menu}>
          {MENU_ITEMS.map((item) => (
            <Pressable
              key={item.title}
              style={({ pressed }) => [
                styles.menuItem,
                pressed && styles.menuItemPressed,
              ]}
              onPress={() => router.push(item.route)}
              accessibilityRole="button"
              accessibilityLabel={item.title}
            >
              <View style={styles.menuItemContent}>
                <Ionicons
                  name={item.icon}
                  size={21}
                  color={colors.text}
                />
                <Text style={styles.menuText}>{item.title}</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.mutedLight}
              />
            </Pressable>
          ))}
        </View>

        <Pressable
          onPress={() => setShowDelete(true)}
          style={styles.deleteButton}
          accessibilityRole="button"
        >
          <Text style={styles.deleteText}>HAPUS AKUN</Text>
        </Pressable>
      </ScrollView>

      <DeleteAccountModal
        visible={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={handleDeleted}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, gap: 12, alignItems: "center", paddingBottom: 32 },
  avatarContainer: {
    width: 104,
    height: 104,
    marginTop: 8,
    marginBottom: 4,
    position: "relative",
  },
  avatar: {
    alignItems: "center",
    justifyContent: "center",
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.accent,
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  avatarInitial: {
    fontFamily: fonts.bold,
    fontSize: 40,
    color: colors.text,
  },
  editAvatarButton: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: colors.background,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  name: {
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.text,
    marginTop: 4,
  },
  meta: { fontFamily: fonts.medium, fontSize: 13, color: colors.text },
  menu: { width: "100%", gap: 10, marginTop: 12 },
  menuItem: {
    minHeight: 52,
    borderRadius: 10,
    backgroundColor: colors.secondary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  menuItemPressed: { opacity: 0.75 },
  menuItemContent: { flexDirection: "row", alignItems: "center", gap: 12 },
  menuText: { fontFamily: fonts.semibold, fontSize: 15, color: colors.text },
  deleteButton: {
    width: "100%",
    height: 48,
    borderRadius: 10,
    backgroundColor: colors.danger,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
  },
  deleteText: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    color: colors.background,
  },
});

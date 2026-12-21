import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { LeafPattern } from "../../../shared/components/common/LeafPattern";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import { auth } from "../../../shared/lib/firebase";
import { goBackOr } from "../../../shared/utils/navigation";
import { DeleteAccountModal } from "../components/DeleteAccountModal";

const MENU_ITEMS = ["Akun", "Ganti Password", "Tentang"];

export default function SettingsPage() {
  const [showDelete, setShowDelete] = useState(false);

  const handleDeleted = () => {
    // Nanti di sini panggil hapus akun di Supabase (auth + profiles)
    setShowDelete(false);
    router.replace("/");
  };

  return (
    <View style={styles.screen}>
      <LeafPattern opacity={0.25} />

      <View style={styles.header}>
        <Pressable
          onPress={() => goBackOr("/home")}
          hitSlop={12}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Pengaturan</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.avatar} />
        <Text style={styles.name}>{auth.currentUser?.displayName ?? "Nama"}</Text>
        <Text style={styles.meta}>{auth.currentUser?.email ?? "Email"}</Text>
        <Text style={styles.meta}>
          {auth.currentUser?.phoneNumber ?? "Handphone"}
        </Text>

        <View style={styles.menu}>
          {MENU_ITEMS.map((item) => (
            <Pressable
              key={item}
              style={styles.menuItem}
              accessibilityRole="button"
            >
              <Text style={styles.menuText}>{item}</Text>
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
  header: {
    height: 64,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  backButton: { position: "absolute", left: 16, padding: 4 },
  backIcon: { fontSize: 28, color: colors.text },
  headerTitle: { fontFamily: fonts.display, fontSize: 22, color: colors.text },
  content: { padding: 16, gap: 12, alignItems: "center", paddingBottom: 32 },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.accent,
    marginTop: 8,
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
    height: 48,
    borderRadius: 10,
    backgroundColor: colors.secondary,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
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

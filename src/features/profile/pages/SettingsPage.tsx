import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import { LeafPattern } from "../../../shared/components/common/LeafPattern";

// Data dummy, nanti diganti dari tabel profiles
const PROFILE = { nama: "Nama", email: "Email", hp: "Handphone" };

const MENU: { label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { label: "Akun", icon: "person-circle-outline" },
  { label: "Ganti Password", icon: "key-outline" },
  { label: "Tentang", icon: "information-circle-outline" },
];

interface SettingsPageProps {
  onDelete?: () => void;
}

export default function SettingsPage({ onDelete }: SettingsPageProps) {
  return (
    <View style={styles.screen}>
      <LeafPattern opacity={0.25} />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.avatar} />
          <Text style={styles.name}>{PROFILE.nama}</Text>
          <Text style={styles.meta}>{PROFILE.email}</Text>
          <Text style={styles.meta}>{PROFILE.hp}</Text>

          <View style={styles.menu}>
            {MENU.map((item) => (
              <Pressable
                key={item.label}
                style={styles.menuItem}
                accessibilityRole="button"
              >
                <Ionicons name={item.icon} size={24} color={colors.text} />
                <Text style={styles.menuText}>{item.label}</Text>
              </Pressable>
            ))}
          </View>

          <Pressable
            style={styles.deleteButton}
            onPress={onDelete}
            accessibilityRole="button"
          >
            <Ionicons
              name="person-remove-outline"
              size={20}
              color={colors.white}
            />
            <Text style={styles.deleteText}>HAPUS AKUN</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { padding: 16, paddingTop: 56 },
  card: {
    backgroundColor: colors.highlight,
    borderRadius: 24,
    paddingTop: 64,
    paddingHorizontal: 24,
    paddingBottom: 24,
    alignItems: "center",
    gap: 6,
  },
  avatar: {
    position: "absolute",
    top: -48,
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.accent,
  },
  name: {
    fontFamily: fonts.semibold,
    fontSize: 22,
    color: colors.text,
    marginTop: 8,
  },
  meta: { fontFamily: fonts.medium, fontSize: 14, color: colors.primary },
  menu: { width: "100%", gap: 12, marginTop: 24 },
  menuItem: {
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.secondary,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  menuText: { fontFamily: fonts.medium, fontSize: 16, color: colors.text },
  deleteButton: {
    width: "100%",
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.danger,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 48,
  },
  deleteText: { fontFamily: fonts.bold, fontSize: 16, color: colors.white },
});

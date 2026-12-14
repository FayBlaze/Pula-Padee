import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../../constants/colors";
import { fonts } from "../../constants/fonts";

export type NavKey = "home" | "tambah" | "pengaturan";

const ITEMS: {
  key: NavKey;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  { key: "home", label: "Beranda", icon: "home" },
  { key: "tambah", label: "Tambah Plan", icon: "add" },
  { key: "pengaturan", label: "Pengaturan", icon: "settings" },
];

interface BottomNavProps {
  active: NavKey;
  onNavigate: (key: NavKey) => void;
}

export function BottomNav({ active, onNavigate }: BottomNavProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.root, { paddingBottom: insets.bottom }]}>
      {ITEMS.map((item) => {
        const isActive = item.key === active;
        const isPlus = item.key === "tambah";
        return (
          <Pressable
            key={item.key}
            style={styles.item}
            onPress={() => onNavigate(item.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
          >
            <Ionicons
              name={item.icon}
              size={isPlus ? 32 : 24}
              color={isActive && !isPlus ? colors.primary : colors.text}
            />
            <Text
              style={[
                styles.label,
                { color: isActive && !isPlus ? colors.primary : colors.text },
              ]}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: "row",
    backgroundColor: colors.highlight,
  },
  item: { flex: 1, alignItems: "center", paddingVertical: 10, gap: 2 },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    textAlign: "center",
  },
});

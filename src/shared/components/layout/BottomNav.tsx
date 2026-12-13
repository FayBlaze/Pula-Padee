import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../../constants/colors";

export type NavKey = "home" | "plan" | "analyst" | "settings";

interface BottomNavProps {
  active: NavKey;
  onNavigate?: (key: NavKey) => void;
}

const ITEMS: {
  key: NavKey;
  label: string;
  icon: (c: string) => React.ReactNode;
}[] = [
  {
    key: "home",
    label: "Home",
    icon: (c) => <Ionicons name="home-outline" size={20} color={c} />,
  },
  {
    key: "plan",
    label: "Plan",
    icon: (c) => (
      <MaterialCommunityIcons name="sprout-outline" size={22} color={c} />
    ),
  },
  {
    key: "analyst",
    label: "Analyst",
    icon: (c) => <Ionicons name="stats-chart" size={18} color={c} />,
  },
  {
    key: "settings",
    label: "Settings",
    icon: (c) => <Ionicons name="settings-sharp" size={20} color={c} />,
  },
];

export function BottomNav({ active, onNavigate }: BottomNavProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.root, { paddingBottom: insets.bottom }]}>
      <View style={styles.row}>
        {ITEMS.map((item) => {
          const color = item.key === active ? colors.accent : colors.secondary;
          return (
            <Pressable
              key={item.key}
              style={styles.item}
              onPress={() => onNavigate?.(item.key)}
            >
              {item.icon(color)}
              <Text style={[styles.label, { color }]}>{item.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { backgroundColor: colors.primary, elevation: 8 },
  row: {
    height: 64,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  item: {
    flex: 1,
    minWidth: 56,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  label: { fontSize: 11, fontWeight: "700", letterSpacing: 0.44 },
});

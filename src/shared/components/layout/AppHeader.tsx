import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../../constants/colors";

interface AppHeaderProps {
  onMenuPress?: () => void;
  onNotificationPress?: () => void;
}

export function AppHeader({
  onMenuPress,
  onNotificationPress,
}: AppHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.row}>
        <Pressable
          onPress={onMenuPress}
          style={styles.iconButton}
          accessibilityRole="button"
          accessibilityLabel="Menu"
          hitSlop={8}
        >
          <Ionicons name="menu" size={26} color={colors.accent} />
        </Pressable>

        <Text style={styles.title}>PULAPADEE</Text>

        <Pressable
          onPress={onNotificationPress}
          style={styles.iconButton}
          accessibilityRole="button"
          accessibilityLabel="Notifikasi"
          hitSlop={8}
        >
          <Ionicons
            name="notifications-outline"
            size={22}
            color={colors.accent}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.primary,
  },
  row: {
    height: 64,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
  },
  title: {
    color: colors.accent,
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: -0.45,
  },
});

import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../../constants/colors";
import { fonts } from "../../constants/fonts";

interface AppHeaderProps {
  title: string;
  onBack?: () => void;
  rightAction?: {
    icon: React.ComponentProps<typeof Ionicons>["name"];
    label: string;
    onPress: () => void;
    disabled?: boolean;
  };
}

export function AppHeader({ title, onBack, rightAction }: AppHeaderProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.row}>
        {onBack ? (
          <Pressable
            onPress={onBack}
            style={styles.back}
            accessibilityRole="button"
            accessibilityLabel="Kembali"
            hitSlop={8}
          >
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </Pressable>
        ) : null}
        <Text
          style={[styles.title, { textAlign: onBack ? "left" : "center" }]}
          numberOfLines={1}
        >
          {title}
        </Text>
        {rightAction ? (
          <Pressable
            onPress={rightAction.onPress}
            style={[styles.rightAction, rightAction.disabled && styles.disabled]}
            disabled={rightAction.disabled}
            accessibilityRole="button"
            accessibilityLabel={rightAction.label}
            accessibilityState={{ disabled: rightAction.disabled ?? false }}
            hitSlop={8}
          >
            <Ionicons
              name={rightAction.icon}
              size={22}
              color={colors.text}
            />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { backgroundColor: colors.primary },
  row: {
    height: 60,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  back: { width: 40, height: 40, justifyContent: "center" },
  rightAction: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  disabled: { opacity: 0.6 },
  title: {
    flex: 1,
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.text,
  },
});

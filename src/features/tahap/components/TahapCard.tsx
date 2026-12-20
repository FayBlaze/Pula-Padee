import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";

interface TahapCardProps {
  title: string;
  desc: string;
  date: string;
  done: boolean;
  onToggle: () => void;
}

export function TahapCard({
  title,
  desc,
  date,
  done,
  onToggle,
}: TahapCardProps) {
  return (
    <Pressable
      onPress={onToggle}
      style={styles.card}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: done }}
    >
      <View style={styles.textGroup}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{desc}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>

      <View style={[styles.checkbox, done && styles.checkboxChecked]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
  },
  textGroup: { flex: 1, paddingRight: 12, gap: 2 },
  title: { fontFamily: fonts.bold, fontSize: 16, color: colors.text },
  desc: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.white,
    marginBottom: 10,
  },
  date: { fontFamily: fonts.semibold, fontSize: 12, color: colors.text },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    backgroundColor: colors.highlight,
  },
  checkboxChecked: {
    backgroundColor: colors.dark,
  },
});

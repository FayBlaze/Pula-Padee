import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../../constants/colors";
import { fonts } from "../../constants/fonts";

export type NavKey = "home" | "tambah" | "pengaturan";

const ITEMS: {
  key: NavKey;
  label: string;
  icon: ImageSourcePropType;
  size: { width: number; height: number };
}[] = [
  {
    key: "home",
    label: "Beranda",
    icon: require("../../../../assets/images/nav/home.png"),
    size: { width: 24, height: 24 },
  },
  {
    key: "tambah",
    label: "Tambah Plan",
    icon: require("../../../../assets/images/nav/plus.png"),
    size: { width: 32, height: 32 },
  },
  {
    key: "pengaturan",
    label: "Pengaturan",
    icon: require("../../../../assets/images/nav/settings.png"),
    size: { width: 24, height: 24 },
  },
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
        const color = isActive ? colors.primary : colors.text;
        return (
          <Pressable
            key={item.key}
            style={styles.item}
            onPress={() => onNavigate(item.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
          >
            <Image
              source={item.icon}
              style={[item.size, { tintColor: color }]}
              resizeMode="contain"
            />
            <Text
              style={[
                styles.label,
                { color },
                item.key === "tambah" && styles.labelTwoLine,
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
  item: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 12,
    paddingBottom: 10,
    gap: 4,
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    textAlign: "center",
  },
  labelTwoLine: {
    width: 60,
    lineHeight: 13,
  },
});

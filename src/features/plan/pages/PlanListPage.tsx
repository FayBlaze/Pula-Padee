import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import { planStore, type RiceVariety } from "../../../shared/store/planStore";
import { AddPlanModal } from "../components/AddPlanModal";

interface PlanListPageProps {
  onAddPlan: (name: string, varietyId: string) => Promise<void>;
}

export default function PlanListPage({ onAddPlan }: PlanListPageProps) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<RiceVariety | null>(null);
  const [varieties, setVarieties] = useState<RiceVariety[]>([]);
  const list = varieties.filter((variety) =>
    variety.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    let isMounted = true;

    void planStore
      .getVarieties()
      .then((data) => {
        if (isMounted) setVarieties(data);
      })
      .catch((error: unknown) => {
        if (isMounted) {
          Alert.alert(
            "Gagal memuat varietas",
            error instanceof Error ? error.message : "Terjadi kesalahan.",
          );
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.search}>
        <Ionicons name="search-outline" size={20} color={colors.primary} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Cari"
          placeholderTextColor={colors.primary}
          style={styles.searchInput}
        />
      </View>

      {list.map((v) => (
        <Pressable
          key={v.id}
          style={styles.card}
          onPress={() => setSelected(v)}
          accessibilityRole="button"
        >
          <Image
            source={require("../../../../assets/images/home/leaf.png")}
            style={styles.leaf}
            resizeMode="contain"
          />
          <Text style={styles.cardTitle}>{v.name}</Text>
          <Text style={styles.cardMeta}>
            {v.durationDays} hari masa tanam
          </Text>
          <Text style={styles.cardDesc}>{v.description}</Text>
        </Pressable>
      ))}

      <AddPlanModal
        visible={selected !== null}
        varietas={selected?.name ?? ""}
        onClose={() => setSelected(null)}
        onSubmit={async (name) => {
          if (!selected) return;

          try {
            await onAddPlan(name, selected.id);
            setSelected(null);
          } catch (error) {
            Alert.alert(
              "Gagal membuat plan",
              error instanceof Error ? error.message : "Terjadi kesalahan.",
            );
          }
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, gap: 16 },
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.highlight,
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: colors.primary,
  },
  card: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 20,
    gap: 6,
    overflow: "hidden",
    minHeight: 140,
  },
  leaf: {
    position: "absolute",
    right: -24,
    top: -10,
    width: 170,
    height: 200,
    opacity: 0.45,
  },
  cardTitle: { fontFamily: fonts.bold, fontSize: 26, color: colors.text },
  cardMeta: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: colors.background,
  },
  cardDesc: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: colors.highlight,
    marginTop: 12,
  },
});

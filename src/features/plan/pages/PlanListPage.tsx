import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import {
  getAllVarietas,
  Varietas,
} from "../../varietas/services/varietasService";

export default function PlanListPage() {
  const [query, setQuery] = useState("");
  const [varietasList, setVarietasList] = useState<Varietas[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllVarietas()
      .then((data) => setVarietasList(data))
      .catch((err) => console.error("Gagal memuat varietas:", err))
      .finally(() => setLoading(false));
  }, []);

  const list = varietasList.filter((v) =>
    v.nama.toLowerCase().includes(query.trim().toLowerCase()),
  );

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

      {loading ? (
        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={{ marginTop: 24 }}
        />
      ) : (
        list.map((v) => (
          <View key={v.id} style={styles.card}>
            <MaterialCommunityIcons
              name="leaf"
              size={150}
              color="rgba(168,185,120,0.55)"
              style={styles.leaf}
            />
            <Text style={styles.cardTitle}>{v.nama}</Text>
            <Text style={styles.cardMeta}>
              {v.umur_panen_hari} hari masa tanam
            </Text>
            <Text style={styles.cardDesc}>
              {v.deskripsi || "Tidak ada deskripsi."}
            </Text>
          </View>
        ))
      )}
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
  leaf: { position: "absolute", right: -20, top: -10 },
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

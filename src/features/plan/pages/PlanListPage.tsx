import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";

// Data dummy, nanti diganti dari tabel varietas
const VARIETAS = [
  { id: "a", nama: "Varietas A" },
  { id: "b", nama: "Varietas B" },
];

export default function PlanListPage() {
  const [query, setQuery] = useState("");
  const list = VARIETAS.filter((v) =>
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

      {list.map((v) => (
        <View key={v.id} style={styles.card}>
          <MaterialCommunityIcons
            name="leaf"
            size={150}
            color="rgba(168,185,120,0.55)"
            style={styles.leaf}
          />
          <Text style={styles.cardTitle}>{v.nama}</Text>
          <Text style={styles.cardMeta}>128 hari masa tanam</Text>
          <Text style={styles.cardDesc}>Desc.</Text>
        </View>
      ))}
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

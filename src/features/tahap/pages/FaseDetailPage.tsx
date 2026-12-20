import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { LeafPattern } from "../../../shared/components/common/LeafPattern";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import { goBackOr } from "../../../shared/utils/navigation";
import { TahapCard } from "../components/TahapCard";

// Data dummy sesuai Figma, nanti diganti dari tabel tahap_tanam
const FASE_SECTIONS = [
  {
    id: "pratanam-1",
    heading: "Fase Pratanam",
    items: [
      {
        id: "1",
        title: "Penyemaian Benih",
        desc: "Desc.",
        date: "12 Oktober 2026",
      },
      {
        id: "2",
        title: "Penyemaian Benih",
        desc: "Desc.",
        date: "12 Oktober 2026",
      },
    ],
  },
  {
    id: "pratanam-2",
    heading: "Fase Pratanam",
    items: [
      {
        id: "3",
        title: "Penyemaian Benih",
        desc: "Desc.",
        date: "12 Oktober 2026",
      },
      {
        id: "4",
        title: "Penyemaian Benih",
        desc: "Desc.",
        date: "12 Oktober 2026",
      },
    ],
  },
];

export default function FaseDetailPage() {
  const [done, setDone] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setDone((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleBack = () => goBackOr("/laporan");

  return (
    <View style={styles.screen}>
      <LeafPattern opacity={0.2} />

      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          hitSlop={12}
          style={styles.backButton}
          accessibilityRole="button"
        >
          <Text style={styles.backIcon}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Laporan</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {FASE_SECTIONS.map((section) => (
          <View key={section.id} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.heading}</Text>

            {section.items.map((item) => (
              <TahapCard
                key={item.id}
                title={item.title}
                desc={item.desc}
                date={item.date}
                done={!!done[item.id]}
                onToggle={() => toggle(item.id)}
              />
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: {
    height: 64,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  backButton: { position: "absolute", left: 16, padding: 4 },
  backIcon: { fontSize: 28, color: colors.text },
  headerTitle: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.text,
  },
  content: { padding: 16, gap: 20, paddingBottom: 32 },
  section: { gap: 12 },
  sectionTitle: {
    fontFamily: fonts.bold,
    fontSize: 26,
    color: colors.text,
  },
});

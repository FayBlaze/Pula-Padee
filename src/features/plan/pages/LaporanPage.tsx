import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { LeafPattern } from "../../../shared/components/common/LeafPattern";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";

// Data dummy, nanti diganti dari database
const REPORT = {
  varietas: "Varietas Josjis",
  progress: 29,
  mulai: "12 Januari 2027",
  panen: "12 Maret 2027",
  fase: [
    { nama: "Fase Pra tanam", progress: 29 },
    { nama: "Fase Vegetatif", progress: 29 },
    { nama: "Fase Generatif", progress: 29 },
    { nama: "Fase Pemasakan", progress: 29 },
    { nama: "Fase Panen", progress: 29 },
  ],
};

// Kartu ringkasan per fase (sesuai Figma, nanti diganti data fase)
const FASE_CARDS = [1, 2, 3, 4].map(() => ({
  judul: "Fase Pratanam",
  desc: "Desc.",
}));

interface LaporanPageProps {
  planName: string;
}

export default function LaporanPage({ planName }: LaporanPageProps) {
  return (
    <View style={styles.screen}>
      <LeafPattern opacity={0.25} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageTitle}>{planName}</Text>

        <View style={styles.reportCard}>
          <Text style={styles.reportTitle}>{REPORT.varietas}</Text>

          <View style={styles.overallBlock}>
            <Text style={styles.label}>Progress Keseluruhan</Text>
            <Bar value={REPORT.progress} color={colors.accent} size="lg" />
          </View>

          <View style={styles.metaRow}>
            <View>
              <Text style={styles.label}>Mulai Tanam</Text>
              <Text style={styles.dateValue}>{REPORT.mulai}</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.label}>Perkiraan Panen</Text>
              <Text style={styles.dateValue}>{REPORT.panen}</Text>
            </View>
          </View>

          {REPORT.fase.map((f) => (
            <View key={f.nama} style={styles.faseBlock}>
              <Text style={styles.label}>{f.nama}</Text>
              <Bar value={f.progress} color={colors.navy} size="sm" />
            </View>
          ))}
        </View>

        {FASE_CARDS.map((card, i) => (
          <Pressable
            key={i}
            style={styles.faseCard}
            onPress={() =>
              router.push({
                pathname: "/fase/[id]",
                params: { id: String(i + 1) },
              })
            }
          >
            <Text style={styles.faseTitle}>{card.judul}</Text>
            <Text style={styles.faseDesc}>{card.desc}</Text>
            <Text style={styles.faseLink}>Lihat selengkapnya →</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

type BarSize = "lg" | "sm";

function Bar({
  value,
  color,
  size,
}: {
  value: number;
  color: string;
  size: BarSize;
}) {
  const isLg = size === "lg";
  return (
    <View style={styles.barRow}>
      <View style={[styles.track, isLg ? styles.trackLg : styles.trackSm]}>
        <View
          style={[
            styles.fill,
            { width: `${value}%`, backgroundColor: color },
            isLg ? styles.trackLg : styles.trackSm,
          ]}
        />
      </View>
      <Text style={isLg ? styles.percentLg : styles.percentSm}>{value} %</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { padding: 16, gap: 16, paddingBottom: 32 },
  pageTitle: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.text,
    textAlign: "center",
    marginTop: 8,
  },
  reportCard: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 18,
    gap: 14,
  },
  reportTitle: {
    fontFamily: fonts.bold,
    fontSize: 26,
    color: colors.text,
  },
  overallBlock: { gap: 8 },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    color: colors.background,
  },
  dateValue: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    color: colors.background,
    marginTop: 2,
  },
  barRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  track: {
    flex: 1,
    borderRadius: 999,
    backgroundColor: colors.background,
    overflow: "hidden",
  },
  trackLg: { height: 22 },
  trackSm: { height: 16 },
  fill: { height: "100%", borderRadius: 999 },
  percentLg: {
    fontFamily: fonts.semibold,
    fontSize: 20,
    color: colors.background,
    minWidth: 62,
    textAlign: "right",
  },
  percentSm: {
    fontFamily: fonts.semibold,
    fontSize: 18,
    color: colors.background,
    minWidth: 62,
    textAlign: "right",
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  faseBlock: { gap: 6 },
  faseCard: {
    backgroundColor: colors.secondary,
    borderRadius: 16,
    padding: 18,
    gap: 4,
  },
  faseTitle: { fontFamily: fonts.bold, fontSize: 26, color: colors.text },
  faseDesc: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    color: colors.navy,
    marginTop: 6,
  },
  faseLink: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.primary,
    marginTop: 8,
  },
});

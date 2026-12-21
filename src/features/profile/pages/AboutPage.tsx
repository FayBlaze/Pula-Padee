import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import appConfig from "../../../../app.json";
import { AppHeader } from "../../../shared/components/layout/AppHeader";
import { LeafPattern } from "../../../shared/components/common/LeafPattern";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import { goBackOr } from "../../../shared/utils/navigation";

const FEATURES = [
  {
    icon: "calendar-outline" as const,
    title: "Rencana tanam",
    description: "Atur rencana budidaya padi sesuai tahap pertumbuhan.",
  },
  {
    icon: "checkbox-outline" as const,
    title: "Aktivitas pertumbuhan",
    description: "Catat aktivitas dan pantau progres rencana tanam.",
  },
  {
    icon: "document-text-outline" as const,
    title: "Laporan",
    description: "Lihat ringkasan aktivitas dalam setiap rencana.",
  },
];

export default function AboutPage() {
  return (
    <View style={styles.screen}>
      <LeafPattern opacity={0.25} />
      <AppHeader title="Tentang" onBack={() => goBackOr("/pengaturan")} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brandCard}>
          <View style={styles.brandIcon}>
            <Ionicons name="leaf" size={32} color={colors.background} />
          </View>
          <Text style={styles.appName}>Pula Padee</Text>
          <Text style={styles.version}>Versi {appConfig.expo.version}</Text>
          <Text style={styles.description}>
            Pula Padee membantu petani mengatur rencana tanam, mencatat
            aktivitas pertumbuhan padi, dan memantau progresnya.
          </Text>
        </View>

        <View style={styles.featuresCard}>
          <Text style={styles.sectionTitle}>Yang bisa kamu lakukan</Text>
          {FEATURES.map((feature, index) => (
            <View key={feature.title}>
              {index > 0 ? <View style={styles.separator} /> : null}
              <View style={styles.featureRow}>
                <Ionicons
                  name={feature.icon}
                  size={22}
                  color={colors.primary}
                />
                <View style={styles.featureText}>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
                  <Text style={styles.featureDescription}>
                    {feature.description}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, gap: 16, paddingBottom: 32 },
  brandCard: {
    alignItems: "center",
    padding: 20,
    borderRadius: 16,
    backgroundColor: colors.highlight,
    gap: 8,
  },
  brandIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary,
    marginBottom: 4,
  },
  appName: { fontFamily: fonts.display, fontSize: 24, color: colors.text },
  version: { fontFamily: fonts.medium, fontSize: 13, color: colors.muted },
  description: {
    marginTop: 6,
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
    color: colors.muted,
  },
  featuresCard: {
    padding: 16,
    borderRadius: 14,
    backgroundColor: colors.white,
    gap: 14,
  },
  sectionTitle: { fontFamily: fonts.semibold, fontSize: 16, color: colors.text },
  featureRow: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  featureText: { flex: 1, gap: 3 },
  featureTitle: { fontFamily: fonts.semibold, fontSize: 14, color: colors.text },
  featureDescription: {
    fontFamily: fonts.medium,
    fontSize: 13,
    lineHeight: 19,
    color: colors.muted,
  },
  separator: { height: 1, backgroundColor: colors.highlight },
});

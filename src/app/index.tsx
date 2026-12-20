import { Link } from 'expo-router';
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const stages = [
  { title: 'Persiapan lahan', status: 'Selesai', complete: true },
  { title: 'Penyemaian benih', status: 'Selesai', complete: true },
  { title: 'Pindah tanam', status: 'Selesai', complete: true },
  { title: 'Pemupukan susulan', status: 'Berikutnya', complete: false },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.topBar}>
            <View style={styles.brandMark}>
              <Text style={styles.brandMarkText}>P</Text>
            </View>
            <Text style={styles.brandName}>Pula Padee</Text>
            <View style={styles.profileMark}>
              <Text style={styles.profileInitial}>F</Text>
            </View>
          </View>

          <View style={styles.pageHeading}>
            <Text style={styles.eyebrow}>SELAMAT DATANG KEMBALI</Text>
            <Text style={styles.pageTitle}>Dashboard</Text>
            <Text style={styles.pageSubtitle}>Pantau perjalanan tanammu hari ini.</Text>
          </View>

          <View style={styles.sampleNotice}>
            <View style={styles.sampleDot} />
            <Text style={styles.sampleNoticeText}>TAMPILAN CONTOH · DATA BELUM TERHUBUNG</Text>
          </View>

          <View style={styles.planCard}>
            <View style={styles.planTopRow}>
              <Text style={styles.cardEyebrow}>MUSIM TANAM AKTIF</Text>
              <View style={styles.activeBadge}>
                <Text style={styles.activeBadgeText}>BERJALAN</Text>
              </View>
            </View>
            <Text style={styles.planName}>Sawah Utara</Text>
            <Text style={styles.planDetails}>Musim Hujan 2026 · Ciherang</Text>

            <View style={styles.progressHeading}>
              <Text style={styles.progressLabel}>Progress tanam</Text>
              <Text style={styles.progressCount}>3 dari 8 tahap</Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={styles.progressFill} />
            </View>
            <View style={styles.progressFooter}>
              <Text style={styles.progressPercent}>38%</Text>
              <Text style={styles.progressHint}>Tahap panen masih 5 langkah lagi</Text>
            </View>
          </View>

          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>Agenda berikutnya</Text>
              <Text style={styles.sectionSubtitle}>Jangan lewatkan jadwal tanammu</Text>
            </View>
            <View style={styles.dateBadge}>
              <Text style={styles.dateBadgeTop}>21</Text>
              <Text style={styles.dateBadgeBottom}>DES</Text>
            </View>
          </View>

          <View style={styles.agendaCard}>
            <View style={styles.agendaIcon}>
              <Text style={styles.agendaIconText}>04</Text>
            </View>
            <View style={styles.agendaCopy}>
              <Text style={styles.agendaTitle}>Pemupukan susulan</Text>
              <Text style={styles.agendaDetails}>Tahap 4 · Besok, 21 Desember</Text>
            </View>
            <View style={styles.dueBadge}>
              <Text style={styles.dueBadgeText}>BESOK</Text>
            </View>
          </View>

          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>Perjalanan tanam</Text>
              <Text style={styles.sectionSubtitle}>Tahapan yang sudah dan akan dilalui</Text>
            </View>
          </View>

          <View style={styles.stagesCard}>
            {stages.map((stage, index) => (
              <View key={stage.title} style={styles.stageRow}>
                <View style={styles.stageMarkerColumn}>
                  <View style={[styles.stageMarker, stage.complete && styles.stageMarkerComplete]}>
                    {stage.complete && <Text style={styles.stageCheck}>✓</Text>}
                  </View>
                  {index < stages.length - 1 && <View style={styles.stageConnector} />}
                </View>
                <Text style={[styles.stageTitle, !stage.complete && styles.stageTitleUpcoming]}>
                  {stage.title}
                </Text>
                <Text style={[styles.stageStatus, stage.complete && styles.stageStatusComplete]}>
                  {stage.status}
                </Text>
              </View>
            ))}

            <Link href="/laporan" asChild>
              <Pressable style={({ pressed }) => [styles.allStagesButton, pressed && styles.pressed]}>
                <Text style={styles.allStagesButtonText}>Lihat semua tahapan</Text>
                <Text style={styles.allStagesArrow}>›</Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F6F6EF',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  content: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
  },
  topBar: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 26,
  },
  brandMark: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#52683D',
  },
  brandMarkText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  brandName: {
    marginLeft: 10,
    color: '#28351F',
    fontSize: 16,
    fontWeight: '700',
  },
  profileMark: {
    width: 36,
    height: 36,
    marginLeft: 'auto',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E4E8D8',
  },
  profileInitial: {
    color: '#52683D',
    fontSize: 15,
    fontWeight: '700',
  },
  pageHeading: {
    marginBottom: 18,
  },
  eyebrow: {
    color: '#788269',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  pageTitle: {
    marginTop: 6,
    color: '#26321F',
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  pageSubtitle: {
    marginTop: 5,
    color: '#788071',
    fontSize: 14,
  },
  sampleNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 12,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#ECEEE5',
  },
  sampleDot: {
    width: 6,
    height: 6,
    marginRight: 7,
    borderRadius: 3,
    backgroundColor: '#8C956F',
  },
  sampleNoticeText: {
    color: '#687253',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  planCard: {
    padding: 20,
    borderRadius: 20,
    backgroundColor: '#52683D',
  },
  planTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardEyebrow: {
    color: '#DCE4D2',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  activeBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 10,
    backgroundColor: '#6E8259',
  },
  activeBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  planName: {
    marginTop: 18,
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },
  planDetails: {
    marginTop: 4,
    color: '#DCE4D2',
    fontSize: 13,
  },
  progressHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
    marginBottom: 9,
  },
  progressLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  progressCount: {
    color: '#DCE4D2',
    fontSize: 12,
  },
  progressTrack: {
    height: 7,
    overflow: 'hidden',
    borderRadius: 4,
    backgroundColor: '#77886A',
  },
  progressFill: {
    width: '38%',
    height: '100%',
    borderRadius: 4,
    backgroundColor: '#D9C98A',
  },
  progressFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  progressPercent: {
    color: '#F1E5B8',
    fontSize: 13,
    fontWeight: '700',
  },
  progressHint: {
    marginLeft: 8,
    color: '#DCE4D2',
    fontSize: 11,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 27,
    marginBottom: 13,
  },
  sectionTitle: {
    color: '#2D3826',
    fontSize: 17,
    fontWeight: '700',
  },
  sectionSubtitle: {
    marginTop: 4,
    color: '#858B7D',
    fontSize: 12,
  },
  dateBadge: {
    width: 44,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#E8EADB',
  },
  dateBadgeTop: {
    color: '#45583A',
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 20,
  },
  dateBadgeBottom: {
    color: '#788269',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  agendaCard: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E8E9E0',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  agendaIcon: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    backgroundColor: '#EEF0E6',
  },
  agendaIconText: {
    color: '#52683D',
    fontSize: 13,
    fontWeight: '800',
  },
  agendaCopy: {
    flex: 1,
    marginLeft: 12,
  },
  agendaTitle: {
    color: '#30392A',
    fontSize: 13,
    fontWeight: '700',
  },
  agendaDetails: {
    marginTop: 5,
    color: '#858B7D',
    fontSize: 11,
  },
  dueBadge: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#F4EEDB',
  },
  dueBadgeText: {
    color: '#88723B',
    fontSize: 9,
    fontWeight: '700',
  },
  stagesCard: {
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 4,
    borderWidth: 1,
    borderColor: '#E8E9E0',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  stageRow: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stageMarkerColumn: {
    width: 20,
    alignItems: 'center',
    alignSelf: 'stretch',
  },
  stageMarker: {
    zIndex: 1,
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#CFD3C7',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  stageMarkerComplete: {
    borderColor: '#52683D',
    backgroundColor: '#52683D',
  },
  stageCheck: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    lineHeight: 12,
  },
  stageConnector: {
    position: 'absolute',
    top: 16,
    bottom: 0,
    width: 1,
    backgroundColor: '#E1E4D9',
  },
  stageTitle: {
    flex: 1,
    marginLeft: 10,
    color: '#3D4735',
    fontSize: 12,
    fontWeight: '600',
  },
  stageTitleUpcoming: {
    color: '#6D765F',
  },
  stageStatus: {
    color: '#969B8E',
    fontSize: 10,
  },
  stageStatusComplete: {
    color: '#71805B',
  },
  allStagesButton: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    borderTopWidth: 1,
    borderTopColor: '#EFF0EA',
  },
  allStagesButtonText: {
    color: '#52683D',
    fontSize: 12,
    fontWeight: '700',
  },
  allStagesArrow: {
    marginLeft: 6,
    color: '#52683D',
    fontSize: 20,
    lineHeight: 22,
  },
  pressed: {
    opacity: 0.75,
  },
});

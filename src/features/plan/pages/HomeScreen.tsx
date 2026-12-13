import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { AppHeader } from "../../../shared/components/layout/AppHeader";
import { BottomNav, NavKey } from "../../../shared/components/layout/BottomNav";
import { colors } from "../../../shared/constants/colors";

// ---------- Types ----------
interface Task {
  id: string;
  title: string;
  time: string;
  place: string;
  note: string;
  done: boolean;
}

interface Stage {
  label: string;
  state: "done" | "current" | "upcoming";
}

interface HomeScreenProps {
  onNavigate?: (key: NavKey) => void;
  onSeeAllTasks?: () => void;
  onAddTask?: () => void;
  onFinanceDetail?: () => void;
}

// ---------- Mock data (ganti dengan data asli / API) ----------
const TASKS: Task[] = [
  {
    id: "1",
    title: "Tebar pupuk NPK",
    time: "07:30 AM",
    place: "ladang",
    note: "-",
    done: true,
  },
  {
    id: "2",
    title: "Buka Pintu irigasi",
    time: "07:30 AM",
    place: "ladang",
    note: "-",
    done: false,
  },
];

const STAGES: Stage[] = [
  { label: "Prep", state: "done" },
  { label: "Sow", state: "done" },
  { label: "Tillering", state: "current" },
  { label: "Panicle", state: "upcoming" },
  { label: "Harvest", state: "upcoming" },
];

const CYCLE_PROGRESS = 36.5; // %
const FUNDS_LEFT_PERCENT = 58.4; // %

// ---------- Sub-components ----------
function WeatherCard() {
  return (
    <View
      style={[
        styles.card,
        styles.cardClip,
        { paddingVertical: 16, paddingHorizontal: 16, gap: 16 },
      ]}
    >
      {/* TODO: ganti dengan aset gambar lokal (ilustrasi pot tanaman, dekoratif) */}
      <MaterialCommunityIcons
        name="flower-pollen"
        size={200}
        color="rgba(82,122,58,0.10)"
        style={styles.watermarkPlant}
      />

      <View style={styles.rowBetween}>
        <View>
          <Text style={styles.dayText}>Senin</Text>
          <Text style={styles.dateText}>17 Oktober 2026</Text>
        </View>
        <View style={styles.locationPill}>
          <Ionicons
            name="location-outline"
            size={14}
            color={colors.secondary}
          />
          <Text style={styles.locationText}>Nagan raya, Aceh</Text>
        </View>
      </View>

      <View style={styles.rowBetween}>
        <View style={{ gap: 12 }}>
          <Text style={styles.plotName}>Lahan Nagan</Text>
          <View style={styles.rowCenter}>
            <Ionicons
              name="contrast-outline"
              size={14}
              color={colors.primary}
            />
            <Text style={styles.dayCounter}>Hari ke-42 dari 115</Text>
          </View>
        </View>
        <View style={styles.progressBlock}>
          <Text style={styles.progressLabel}>
            {CYCLE_PROGRESS}% Progres Siklus Tanam
          </Text>
          <View style={styles.progressTrack}>
            <View
              style={[styles.progressFill, { width: `${CYCLE_PROGRESS}%` }]}
            />
          </View>
        </View>
      </View>

      <View style={{ gap: 4 }}>
        <View style={[styles.rowBetween, { paddingBottom: 4 }]}>
          <Text style={styles.weatherTitle}>Cuaca</Text>
          <View style={styles.rowCenter}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>Live</Text>
          </View>
        </View>

        <View style={styles.rowBetween}>
          <View style={styles.rowCenter}>
            <MaterialCommunityIcons
              name="weather-cloudy"
              size={64}
              color={colors.navy}
            />
            <Text style={styles.temp}>
              29°<Text style={styles.tempUnit}>C</Text>
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.metricsCol}>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Kelembapan</Text>
              <Text style={styles.metricValue}>
                79<Text style={styles.metricUnit}>%</Text>
              </Text>
            </View>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Kec. Angin</Text>
              <Text style={styles.metricValue}>
                12 <Text style={styles.metricUnit}>km/jam</Text>
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.insightBox}>
          <Text style={styles.insightTitle}>insight</Text>
          <Text style={styles.insightBody}>
            Cuaca cerah hari ini mendukung pemupukan lahan padi. Manfaatkan
            kondisi ini agar pupuk terserap optimal dan pertumbuhan tanaman
            lebih baik.
          </Text>
        </View>
      </View>
    </View>
  );
}

function TaskItem({ task }: { task: Task }) {
  const fg = task.done ? colors.secondary : colors.taskIdleText;
  const titleColor = task.done ? colors.accent : colors.primary;
  return (
    <View
      style={[
        styles.task,
        { backgroundColor: task.done ? colors.primary : colors.taskIdle },
      ]}
    >
      {/* TODO: ganti dengan aset gambar lokal (watermark "notes") */}
      <Ionicons
        name="document-text"
        size={132}
        color={task.done ? "rgba(168,185,120,0.25)" : "rgba(82,122,58,0.10)"}
        style={styles.taskWatermark}
      />
      <View style={{ gap: 8 }}>
        <Text style={[styles.taskTitle, { color: titleColor }]}>
          {task.title}
        </Text>
        <View style={{ gap: 4, paddingTop: 2 }}>
          <View style={styles.taskMeta}>
            <Ionicons name="time-outline" size={16} color={fg} />
            <Text style={[styles.taskMetaText, { color: fg }]}>
              {task.time}
            </Text>
          </View>
          <View style={styles.taskMeta}>
            <Ionicons name="location-outline" size={16} color={fg} />
            <Text style={[styles.taskMetaText, { color: fg }]}>
              {task.place}
            </Text>
          </View>
          <View style={styles.taskMeta}>
            <Ionicons name="document-text-outline" size={16} color={fg} />
            <Text style={[styles.taskMetaText, { color: fg }]}>
              {task.note}
            </Text>
          </View>
        </View>
      </View>
      <MaterialCommunityIcons
        name={task.done ? "sprout" : "sprout-outline"}
        size={32}
        color={task.done ? colors.background : colors.primary}
      />
    </View>
  );
}

function ActivitiesCard({
  onSeeAll,
  onAdd,
}: {
  onSeeAll?: () => void;
  onAdd?: () => void;
}) {
  return (
    <View style={[styles.card, styles.cardClip, { padding: 16, gap: 16 }]}>
      <View style={styles.rowBetween}>
        <View style={[styles.rowCenter, { gap: 8 }]}>
          <MaterialCommunityIcons
            name="format-list-checks"
            size={32}
            color={colors.text}
          />
          <Text style={styles.sectionTitle}>Aktivitas</Text>
        </View>
        <Pressable onPress={onSeeAll} style={styles.linkButton}>
          <Text style={styles.linkText}>Lihat Semua</Text>
        </Pressable>
      </View>

      <View style={{ gap: 8 }}>
        {TASKS.map((t) => (
          <TaskItem key={t.id} task={t} />
        ))}
      </View>

      <Pressable
        onPress={onAdd}
        style={({ pressed }) => [
          styles.addButton,
          pressed && { opacity: 0.85 },
        ]}
      >
        <Ionicons
          name="add-circle-outline"
          size={18}
          color={colors.secondary}
        />
        <Text style={styles.addButtonText}>Tambah Aktivitas</Text>
      </Pressable>
    </View>
  );
}

function FinanceCard({ onDetail }: { onDetail?: () => void }) {
  return (
    <View style={[styles.card, styles.cardClip, { padding: 16, gap: 16 }]}>
      {/* TODO: ganti dengan aset gambar lokal (watermark uang) */}
      <MaterialCommunityIcons
        name="cash-multiple"
        size={260}
        color="rgba(44,105,78,0.07)"
        style={styles.watermarkMoney}
      />

      <View style={styles.rowBetween}>
        <View style={[styles.rowCenter, { gap: 8 }]}>
          <MaterialCommunityIcons name="cash" size={36} color={colors.green} />
          <Text style={styles.sectionTitle}>Keuangan</Text>
        </View>
        <Pressable onPress={onDetail}>
          <Text style={styles.linkText}>Rincian</Text>
        </Pressable>
      </View>

      <View style={{ gap: 4 }}>
        <Text style={styles.fundsLabel}>Sisa Dana</Text>
        <Text style={styles.fundsValue}>Rp 8.750.000</Text>
      </View>

      <View style={styles.allocBox}>
        <View style={styles.rowBetween}>
          <Text style={styles.allocLabel}>Alokasi penggunaan</Text>
          <Text style={styles.allocLabelBold}>
            {FUNDS_LEFT_PERCENT}% Tersisa
          </Text>
        </View>
        <View style={styles.allocTrack}>
          <View
            style={{
              width: `${100 - FUNDS_LEFT_PERCENT}%`,
              backgroundColor: colors.greenDark,
            }}
          />
          <View style={{ flex: 1, backgroundColor: colors.green }} />
        </View>
        <View style={[styles.rowBetween, { paddingTop: 4 }]}>
          <View style={[styles.rowCenter, { gap: 6 }]}>
            <View
              style={[styles.legendDot, { backgroundColor: colors.greenDark }]}
            />
            <Text style={[styles.legendText, { color: colors.greenDark }]}>
              Pengeluaran
            </Text>
          </View>
          <View style={[styles.rowCenter, { gap: 6 }]}>
            <View
              style={[styles.legendDot, { backgroundColor: colors.green }]}
            />
            <Text style={[styles.legendText, { color: colors.green }]}>
              Sisa dana
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.expenseBox}>
        <Text style={styles.expenseLabel}>Total Pengeluran</Text>
        <Text style={styles.expenseValue}>Rp 6.250.000</Text>
        <Text style={styles.expenseHint}>Masih dibawah batas</Text>
      </View>
    </View>
  );
}

function StageIndicator({ stage }: { stage: Stage }) {
  const isDone = stage.state === "done";
  const isCurrent = stage.state === "current";
  const bg = isDone
    ? colors.greenDark
    : isCurrent
      ? colors.mint
      : colors.trackBlue;
  const labelColor = isDone
    ? colors.muted
    : isCurrent
      ? colors.green
      : colors.mutedLight;
  return (
    <View style={styles.stageItem}>
      <View style={[styles.stageCircle, { backgroundColor: bg }]}>
        {isDone ? (
          <Ionicons name="checkmark" size={14} color={colors.white} />
        ) : (
          <Ionicons
            name={isCurrent ? "leaf" : "ellipse-outline"}
            size={14}
            color={isCurrent ? colors.green : colors.mutedLight}
          />
        )}
      </View>
      <Text style={[styles.stageLabel, { color: labelColor }]}>
        {stage.label}
      </Text>
    </View>
  );
}

function MilestoneStrip() {
  return (
    <View style={[styles.card, { padding: 16, gap: 8 }]}>
      <View style={styles.rowBetween}>
        <Text style={styles.milestoneTitle}>ACTIVE GROWTH JOURNEY</Text>
        <Text style={styles.milestoneStage}>Stage 3 of 7</Text>
      </View>
      <View style={[styles.rowCenter, { paddingTop: 4 }]}>
        {STAGES.map((stage, i) => (
          <React.Fragment key={stage.label}>
            <StageIndicator stage={stage} />
            {i < STAGES.length - 1 && (
              <View style={styles.connectorWrap}>
                <View
                  style={[
                    styles.connector,
                    {
                      backgroundColor:
                        i === 0
                          ? colors.greenDark
                          : i === 1
                            ? colors.green
                            : colors.stepTrack,
                    },
                  ]}
                />
              </View>
            )}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
}

// ---------- Screen ----------
export default function HomeScreen({
  onNavigate,
  onSeeAllTasks,
  onAddTask,
  onFinanceDetail,
}: HomeScreenProps) {
  return (
    <View style={styles.screen}>
      <AppHeader />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <WeatherCard />
        <ActivitiesCard onSeeAll={onSeeAllTasks} onAdd={onAddTask} />
        <FinanceCard onDetail={onFinanceDetail} />
        <MilestoneStrip />
      </ScrollView>
      <BottomNav active="home" onNavigate={onNavigate} />
    </View>
  );
}

// ---------- Styles ----------
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.pageBg },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: 16,
    paddingTop: 32,
    paddingBottom: 32,
    gap: 16,
  },

  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  cardClip: { overflow: "hidden" },
  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 0,
  },
  rowCenter: { flexDirection: "row", alignItems: "center", gap: 4 },

  // Weather card
  watermarkPlant: { position: "absolute", right: -40, bottom: -30 },
  dayText: {
    fontSize: 32,
    lineHeight: 36,
    fontWeight: "600",
    color: colors.primary,
  },
  dateText: { fontSize: 12, fontWeight: "600", color: colors.primary },
  locationPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.background,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 9999,
  },
  locationText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.secondary,
    letterSpacing: 0.24,
  },
  plotName: { fontSize: 18, fontWeight: "600", color: colors.primary },
  dayCounter: { fontSize: 13, color: colors.primary },
  progressBlock: { width: 164, gap: 6, alignItems: "flex-end" },
  progressLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.primary,
    letterSpacing: 0.44,
  },
  progressTrack: {
    height: 8,
    width: "100%",
    borderRadius: 9999,
    backgroundColor: colors.trackBlue,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 9999,
    backgroundColor: colors.primary,
  },
  weatherTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.navy,
  },
  liveText: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.navy,
    letterSpacing: 0.44,
  },
  temp: { fontSize: 40, fontWeight: "600", color: colors.navy },
  tempUnit: { fontSize: 24 },
  divider: {
    width: 2,
    height: 72,
    borderRadius: 12,
    backgroundColor: colors.navy,
  },
  metricsCol: { width: 144, gap: 8 },
  metricRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  metricLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: colors.navy,
    letterSpacing: 0.6,
    textTransform: "capitalize",
  },
  metricValue: { fontSize: 20, fontWeight: "600", color: colors.navy },
  metricUnit: { fontSize: 10 },
  insightBox: {
    backgroundColor: colors.secondary,
    borderRadius: 8,
    padding: 8,
    gap: 4,
  },
  insightTitle: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "600",
    color: colors.background,
  },
  insightBody: { fontSize: 13, lineHeight: 18, color: colors.background },

  // Activities card
  sectionTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "600",
    color: colors.text,
  },
  linkButton: { minHeight: 44, justifyContent: "center", paddingHorizontal: 8 },
  linkText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.green,
    letterSpacing: 0.14,
  },
  task: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: 8,
    paddingRight: 32,
    paddingVertical: 8,
    borderRadius: 8,
    overflow: "hidden",
  },
  taskWatermark: {
    position: "absolute",
    right: -20,
    top: -24,
    transform: [{ rotate: "-13.85deg" }],
  },
  taskTitle: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: "600",
    letterSpacing: 0.14,
  },
  taskMeta: { flexDirection: "row", alignItems: "center", gap: 12 },
  taskMetaText: { fontSize: 12, lineHeight: 18 },
  addButton: {
    height: 48,
    borderRadius: 8,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.secondary,
    letterSpacing: 0.14,
  },

  // Finance card
  watermarkMoney: {
    position: "absolute",
    left: 40,
    top: 35,
    transform: [{ rotate: "19.65deg" }],
  },
  fundsLabel: {
    fontSize: 20,
    lineHeight: 36,
    fontWeight: "700",
    color: colors.green,
    letterSpacing: -0.7,
  },
  fundsValue: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "700",
    color: colors.green,
    letterSpacing: -0.7,
  },
  allocBox: {
    backgroundColor: colors.secondary,
    borderRadius: 8,
    padding: 8,
    gap: 4,
  },
  allocLabel: {
    fontSize: 11,
    fontWeight: "500",
    color: colors.background,
    letterSpacing: 0.44,
  },
  allocLabelBold: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.background,
    letterSpacing: 0.44,
  },
  allocTrack: {
    height: 12,
    borderRadius: 9999,
    overflow: "hidden",
    flexDirection: "row",
    backgroundColor: "rgba(177,240,206,0.4)",
  },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { fontSize: 11, fontWeight: "700", letterSpacing: 0.44 },
  expenseBox: {
    backgroundColor: colors.secondary,
    borderRadius: 8,
    padding: 8,
  },
  expenseLabel: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: "700",
    color: colors.primary,
    letterSpacing: 0.44,
  },
  expenseValue: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "600",
    color: colors.primary,
    paddingTop: 4,
  },
  expenseHint: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: "500",
    color: colors.background,
    letterSpacing: 0.44,
    paddingTop: 2,
  },

  // Milestones
  milestoneTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.muted,
    letterSpacing: 0.6,
  },
  milestoneStage: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.green,
    letterSpacing: 0.44,
  },
  stageItem: { alignItems: "center", gap: 4 },
  stageCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  stageLabel: { fontSize: 11, fontWeight: "700", letterSpacing: 0.44 },
  connectorWrap: { flex: 1, paddingHorizontal: 4, marginBottom: 18 },
  connector: { height: 4, borderRadius: 9999 },
});

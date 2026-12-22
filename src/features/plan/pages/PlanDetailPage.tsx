import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  ActivityIndicator,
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
import {
  isValidDateOnly,
  type PlanActivity,
  type UserPlan,
} from "../../../shared/store/planStore";

interface PlanDetailPageProps {
  plan: UserPlan | null;
  userName: string;
  loading: boolean;
  onAddPlan?: () => void;
  onAddSchedule?: () => void;
  onOpenReport?: () => void;
  onToggleActivity?: (activity: PlanActivity) => void;
  onDeleteActivity?: (activity: PlanActivity) => void;
  onEditActivity?: (
    activity: PlanActivity,
    changes: { title: string; notes: string; scheduledDate: string },
  ) => Promise<void>;
  onDeletePlan?: () => void;
}

export default function PlanDetailPage({
  plan,
  userName,
  loading,
  onAddPlan,
  onAddSchedule,
  onOpenReport,
  onToggleActivity,
  onDeleteActivity,
  onEditActivity,
  onDeletePlan,
}: PlanDetailPageProps) {
  const [editingActivityId, setEditingActivityId] = useState<string | null>(
    null,
  );
  const [editTitle, setEditTitle] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  const startEditing = (activity: PlanActivity) => {
    setEditingActivityId(activity.id);
    setEditTitle(activity.title);
    setEditDate(activity.scheduledDate);
    setEditNotes(activity.notes);
  };

  const saveEdit = async (activity: PlanActivity) => {
    if (!onEditActivity || savingEdit) return;
    if (!editTitle.trim()) {
      Alert.alert("Judul aktivitas kosong", "Masukkan judul aktivitas.");
      return;
    }
    if (!isValidDateOnly(editDate.trim())) {
      Alert.alert(
        "Tanggal tidak valid",
        "Masukkan tanggal yang benar dengan format YYYY-MM-DD.",
      );
      return;
    }

    setSavingEdit(true);
    try {
      await onEditActivity(activity, {
        title: editTitle,
        notes: editNotes,
        scheduledDate: editDate,
      });
      setEditingActivityId(null);
    } catch (error) {
      Alert.alert(
        "Gagal mengedit aktivitas",
        error instanceof Error ? error.message : "Terjadi kesalahan.",
      );
    } finally {
      setSavingEdit(false);
    }
  };

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.greet}>
          <Text style={styles.script}>Peu Haba? </Text>
          <Text style={styles.user}>{userName}</Text>
        </Text>

        {loading ? null : plan === null ? (
          <Pressable
            style={styles.emptyCard}
            onPress={onAddPlan}
            accessibilityRole="button"
          >
            <Ionicons
              name="add-circle-outline"
              size={64}
              color={colors.highlight}
            />
            <Text style={styles.emptyText}>Tambah Plan</Text>
          </Pressable>
        ) : (
          <>
            <Pressable
              style={styles.planCard}
              onPress={onOpenReport}
              accessibilityRole="button"
            >
              <Image
                source={require("../../../../assets/images/home/leaf.png")}
                style={styles.leaf}
                resizeMode="contain"
              />

              <View style={styles.rowBetween}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.planName}>{plan.name}</Text>
                  <Text style={styles.planVar}>{plan.variety.name}</Text>
                </View>
                <View style={{ alignItems: "flex-end" }}>
                  <Text style={styles.day}>
                    {new Date().toLocaleDateString("id-ID", {
                      weekday: "long",
                    })}
                  </Text>
                  <Text style={styles.date}>{formatDate(getLocalDate())}</Text>
                </View>
              </View>

              <View style={styles.progressRow}>
                <View style={styles.track}>
                  <View
                    style={[styles.fill, { width: `${plan.progress}%` }]}
                  />
                </View>
                <Text style={styles.percent}>{plan.progress} %</Text>
              </View>

              <View style={styles.rowBetween}>
                <View>
                  <Text style={styles.metaLabel}>Mulai Tanam</Text>
                  <Text style={styles.metaValue}>
                    {formatDate(plan.plantingDate, true)}
                  </Text>
                </View>
                <View style={{ alignItems: "flex-end" }}>
                  <Text style={styles.metaLabel}>Perkiraan Panen</Text>
                  <Text style={styles.metaValue}>
                    {formatDate(plan.estimatedHarvestDate, true)}
                  </Text>
                </View>
              </View>
            </Pressable>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Aktivitas</Text>
              {onDeletePlan ? (
                <Pressable
                  onPress={onDeletePlan}
                  style={styles.deletePlanButton}
                  accessibilityRole="button"
                  accessibilityLabel="Hapus plan"
                >
                  <Ionicons
                    name="trash-outline"
                    size={17}
                    color={colors.danger}
                  />
                  <Text style={styles.deletePlanText}>Hapus plan</Text>
                </Pressable>
              ) : null}
            </View>

            {plan.activities.map((activity) => {
              const isUserAddedActivity =
                activity.phase === "custom" &&
                !activity.isSeeded &&
                activity.templateId === null;
              const isEditing = editingActivityId === activity.id;

              return (
                <View
                  key={activity.id}
                  style={[
                    styles.activity,
                    isUserAddedActivity && styles.customActivity,
                  ]}
                >
                  <View style={styles.activityBody}>
                    {isEditing ? (
                      <>
                        <TextInput
                          value={editTitle}
                          onChangeText={setEditTitle}
                          placeholder="Judul aktivitas"
                          placeholderTextColor={colors.mutedLight}
                          accessibilityLabel="Judul aktivitas"
                          style={[styles.editInput, styles.editTitle]}
                        />
                        <TextInput
                          value={editDate}
                          onChangeText={setEditDate}
                          placeholder="YYYY-MM-DD"
                          placeholderTextColor={colors.mutedLight}
                          maxLength={10}
                          accessibilityLabel="Tanggal aktivitas, format YYYY-MM-DD"
                          style={styles.editInput}
                        />
                        <TextInput
                          value={editNotes}
                          onChangeText={setEditNotes}
                          placeholder="Catatan"
                          placeholderTextColor={colors.mutedLight}
                          multiline
                          textAlignVertical="top"
                          accessibilityLabel="Catatan aktivitas"
                          style={[styles.editInput, styles.editNotes]}
                        />
                      </>
                    ) : (
                      <>
                        <Text
                          style={[
                            styles.activityTitle,
                            isUserAddedActivity && styles.customActivityText,
                          ]}
                        >
                          {activity.title}
                        </Text>
                        <Text
                          style={[
                            styles.activityDate,
                            isUserAddedActivity && styles.customActivityDate,
                          ]}
                        >
                          {formatDate(activity.scheduledDate)}
                        </Text>
                      </>
                    )}
                  </View>
                  <View style={styles.activityActions}>
                    {isUserAddedActivity ? (
                      <View style={styles.topActions}>
                        {isEditing ? (
                          <>
                            <Pressable
                              onPress={() => setEditingActivityId(null)}
                              disabled={savingEdit}
                              style={styles.actionButton}
                              accessibilityRole="button"
                              accessibilityLabel="Batal mengedit aktivitas"
                            >
                              <Ionicons
                                name="close-outline"
                                size={21}
                                color={colors.background}
                              />
                            </Pressable>
                            {savingEdit ? (
                              <ActivityIndicator
                                size="small"
                                color={colors.background}
                              />
                            ) : (
                              <Pressable
                                onPress={() => void saveEdit(activity)}
                                style={styles.actionButton}
                                accessibilityRole="button"
                                accessibilityLabel="Simpan perubahan aktivitas"
                              >
                                <Ionicons
                                  name="checkmark-outline"
                                  size={21}
                                  color={colors.background}
                                />
                              </Pressable>
                            )}
                          </>
                        ) : (
                          <>
                            {onEditActivity ? (
                              <Pressable
                                onPress={() => startEditing(activity)}
                                style={styles.actionButton}
                                accessibilityRole="button"
                                accessibilityLabel={`Edit aktivitas ${activity.title}`}
                              >
                                <Ionicons
                                  name="create-outline"
                                  size={19}
                                  color={colors.background}
                                />
                              </Pressable>
                            ) : null}
                            {onDeleteActivity ? (
                              <Pressable
                                onPress={() => onDeleteActivity(activity)}
                                style={styles.actionButton}
                                accessibilityRole="button"
                                accessibilityLabel={`Hapus aktivitas ${activity.title}`}
                              >
                                <Ionicons
                                  name="trash-outline"
                                  size={18}
                                  color={colors.background}
                                />
                              </Pressable>
                            ) : null}
                          </>
                        )}
                      </View>
                    ) : null}
                    <Pressable
                      onPress={() => onToggleActivity?.(activity)}
                      disabled={isEditing}
                      style={[styles.check, isEditing && styles.disabledCheck]}
                      accessibilityRole="checkbox"
                      accessibilityState={{
                        checked: activity.isComplete,
                        disabled: isEditing,
                      }}
                    >
                      {activity.isComplete ? (
                        <Ionicons
                          name="checkmark"
                          size={18}
                          color={colors.primary}
                        />
                      ) : null}
                    </Pressable>
                  </View>
                </View>
              );
            })}
          </>
        )}
      </ScrollView>

      {!loading && plan !== null ? (
        <Pressable
          style={styles.addActivityButton}
          onPress={onAddSchedule}
          accessibilityRole="button"
          accessibilityLabel="Tambah aktivitas"
        >
          <Ionicons name="add" size={30} color={colors.highlight} />
        </Pressable>
      ) : null}
    </View>
  );
}

function formatDate(value: string, includeYear = false): string {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    ...(includeYear ? { year: "numeric" } : {}),
  });
}

function getLocalDate(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 92, gap: 14 },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  greet: { fontSize: 22, color: colors.text },
  script: { fontFamily: fonts.script, color: colors.accent, fontSize: 20 },
  user: { fontFamily: fonts.display, fontSize: 22, color: colors.text },

  emptyCard: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 40,
    alignItems: "center",
    gap: 12,
  },
  emptyText: {
    fontFamily: fonts.semibold,
    fontSize: 20,
    color: colors.highlight,
  },

  planCard: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    gap: 14,
    overflow: "hidden",
  },
  leaf: {
    position: "absolute",
    right: -20,
    top: 0,
    width: 170,
    height: 220,
    opacity: 0.45,
  },
  planName: { fontFamily: fonts.bold, fontSize: 22, color: colors.text },
  planVar: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.background,
    marginTop: 4,
  },
  day: { fontFamily: fonts.bold, fontSize: 22, color: colors.background },
  date: { fontFamily: fonts.semibold, fontSize: 13, color: colors.accent },
  progressRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  track: {
    flex: 1,
    height: 10,
    borderRadius: 999,
    backgroundColor: colors.background,
    overflow: "hidden",
  },
  fill: { height: "100%", backgroundColor: colors.accent },
  percent: { fontFamily: fonts.bold, fontSize: 16, color: colors.background },
  metaLabel: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    color: colors.background,
  },
  metaValue: { fontFamily: fonts.bold, fontSize: 13, color: colors.background },

  sectionTitle: {
    fontFamily: fonts.medium,
    fontSize: 24,
    color: colors.text,
  },
  sectionHeader: {
    marginTop: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  deletePlanButton: {
    minHeight: 36,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 8,
  },
  deletePlanText: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    color: colors.danger,
  },
  activity: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  customActivity: { backgroundColor: colors.primary },
  activityBody: { flex: 1, gap: 5 },
  activityTitle: { fontFamily: fonts.bold, fontSize: 18, color: colors.text },
  customActivityText: { color: colors.background },
  activityDate: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.background,
    marginTop: 2,
  },
  customActivityDate: { color: colors.highlight },
  editInput: {
    minHeight: 36,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: colors.background,
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.text,
  },
  editTitle: { fontFamily: fonts.bold, fontSize: 16 },
  editNotes: { minHeight: 60 },
  activityActions: {
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  topActions: {
    minHeight: 32,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 2,
  },
  actionButton: {
    width: 30,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  check: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  disabledCheck: { opacity: 0.6 },
  deleteActivityButton: {
    width: 32,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  addActivityButton: {
    position: "absolute",
    right: 18,
    bottom: 18,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 6,
  },
});

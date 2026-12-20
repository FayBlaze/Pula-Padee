import { useState } from "react";
import { Image, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";

interface DeleteAccountModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteAccountModal({
  visible,
  onClose,
  onConfirm,
}: DeleteAccountModalProps) {
  const [agreed, setAgreed] = useState(false);

  const handleClose = () => {
    setAgreed(false);
    onClose();
  };

  const handleConfirm = () => {
    if (!agreed) return;
    setAgreed(false);
    onConfirm();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Image
            source={require("../../../../assets/images/profile/warning.png")}
            style={styles.icon}
            resizeMode="contain"
          />

          <Text style={styles.title}>Konfirmasi{"\n"}Penghapusan akun</Text>

          <Text style={styles.body}>
            setelah dihapus, akun dan data{"\n"}anda akan lenyap
          </Text>

          <Pressable
            onPress={() => setAgreed((v) => !v)}
            style={styles.agreeRow}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: agreed }}
          >
            <View style={[styles.checkbox, agreed && styles.checkboxChecked]} />
            <Text style={styles.agreeText}>Saya setuju dengan konsekuensi</Text>
          </Pressable>

          <Pressable
            onPress={handleConfirm}
            disabled={!agreed}
            style={[
              styles.deleteButton,
              !agreed && styles.deleteButtonDisabled,
            ]}
            accessibilityRole="button"
            accessibilityState={{ disabled: !agreed }}
          >
            <Text style={styles.deleteText}>HAPUS AKUN</Text>
          </Pressable>

          <Pressable
            onPress={handleClose}
            style={styles.cancelButton}
            accessibilityRole="button"
          >
            <Text style={styles.cancelText}>BATAL</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  box: {
    width: "100%",
    maxWidth: 340,
    backgroundColor: colors.danger,
    borderRadius: 16,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: "center",
    gap: 14,
  },
  icon: { width: 56, height: 56 },
  title: {
    fontFamily: fonts.bold,
    fontSize: 22,
    color: colors.background,
    textAlign: "center",
  },
  body: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.background,
    textAlign: "center",
  },
  agreeRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    backgroundColor: colors.background,
  },
  checkboxChecked: { backgroundColor: colors.dark },
  agreeText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.background,
  },
  deleteButton: {
    width: "100%",
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteButtonDisabled: { opacity: 0.5 },
  deleteText: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    color: colors.danger,
  },
  cancelButton: { paddingVertical: 6 },
  cancelText: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    color: colors.background,
  },
});

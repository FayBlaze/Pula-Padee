import { useEffect, useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";

interface AddPlanModalProps {
  visible: boolean;
  varietas: string;
  onClose: () => void;
  onSubmit: (nama: string) => void;
}

export function AddPlanModal({
  visible,
  varietas,
  onClose,
  onSubmit,
}: AddPlanModalProps) {
  const [nama, setNama] = useState("");

  useEffect(() => {
    if (visible) setNama("");
  }, [visible]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.card} onPress={() => {}}>
          <Text style={styles.title}>Tambahkan Plan</Text>

          <Text style={styles.label}>Nama Plan</Text>
          <View style={styles.input}>
            <Image
              source={require("../../../../assets/images/plan/development-plan.png")}
              style={styles.icon}
              resizeMode="contain"
            />
            <TextInput
              value={nama}
              onChangeText={setNama}
              placeholder={varietas}
              placeholderTextColor={colors.mutedLight}
              style={styles.inputText}
            />
          </View>

          <Pressable
            style={styles.button}
            onPress={() => onSubmit(nama.trim() || varietas)}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>TAMBAHKAN</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(38,51,38,0.45)",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    backgroundColor: colors.secondary,
    borderRadius: 16,
    padding: 20,
    gap: 10,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: colors.text,
    textAlign: "center",
    marginBottom: 6,
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    color: colors.primary,
  },
  input: {
    height: 50,
    borderRadius: 12,
    backgroundColor: colors.highlight,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  icon: { width: 22, height: 22 },
  inputText: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.text,
  },
  button: {
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  buttonText: {
    fontFamily: fonts.semibold,
    fontSize: 17,
    color: colors.text,
  },
});

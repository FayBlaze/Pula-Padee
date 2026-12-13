import React from "react";
import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../constants/colors";

const ROWS = 14;
const COLS = 6;
const SIZE = 40;
const CELL_X = 84;
const CELL_Y = 64;

// Tiga salinan dengan geseran tipis, supaya garis daun terlihat lebih tebal
const THICK_OFFSETS = [
  { dx: 0, dy: 0 },
  { dx: 1.5, dy: 0 },
  { dx: 0, dy: 1.5 },
];

interface LeafPatternProps {
  opacity?: number;
}

export function LeafPattern({ opacity = 0.6 }: LeafPatternProps) {
  const leaves: React.ReactNode[] = [];

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const shift = row % 2 === 0 ? 0 : CELL_X / 2;
      const left = col * CELL_X + shift - 12;
      const top = row * CELL_Y - 12;

      THICK_OFFSETS.forEach((o, i) => {
        leaves.push(
          <Ionicons
            key={`${row}-${col}-${i}`}
            name="leaf-outline"
            size={SIZE}
            color={colors.primary}
            style={{
              position: "absolute",
              left: left + o.dx,
              top: top + o.dy,
            }}
          />,
        );
      });
    }
  }

  return (
    <View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, { overflow: "hidden", opacity }]}
    >
      {leaves}
    </View>
  );
}

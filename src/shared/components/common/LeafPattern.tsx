import React from "react";
import { Image, StyleSheet, useWindowDimensions, View } from "react-native";

// Satu daun utuh dari pola Figma (54x54). Diulang sesuai kisi asli:
// baris berjarak 40px, kolom berjarak 160px, baris ganjil bergeser 80px.
const SPRITE = require("../../../../assets/images/leaf/leaf-sprite.png");
const SIZE = 54;
const ROW_H = 39.9;
const COL_W = 160;
const ORIGIN_X = 24;
const ORIGIN_Y = 21.8;

interface LeafPatternProps {
  opacity?: number;
}

export function LeafPattern({ opacity = 0.3 }: LeafPatternProps) {
  const { width, height } = useWindowDimensions();
  const rows = Math.ceil(height / ROW_H) + 2;
  const cols = Math.ceil(width / COL_W) + 2;
  const leaves: React.ReactNode[] = [];

  for (let r = 0; r < rows; r++) {
    const shift = r % 2 === 0 ? 0 : COL_W / 2;
    for (let c = -1; c < cols; c++) {
      const cx = ORIGIN_X + shift + c * COL_W;
      const cy = ORIGIN_Y + r * ROW_H;
      leaves.push(
        <Image
          key={`${r}-${c}`}
          source={SPRITE}
          style={{
            position: "absolute",
            width: SIZE,
            height: SIZE,
            left: cx - SIZE / 2,
            top: cy - SIZE / 2,
          }}
        />,
      );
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

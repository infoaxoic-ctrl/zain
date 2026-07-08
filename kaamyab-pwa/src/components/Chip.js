import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme.js';

export default function Chip({ label, tint, style, textStyle }) {
  return (
    <View style={[styles.chip, tint && { backgroundColor: tint.bg }, style]}>
      <Text style={[styles.text, tint && { color: tint.text }, textStyle]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: { backgroundColor: COLORS.bg, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, marginRight: 6, marginBottom: 6 },
  text: { fontSize: 11.5, fontWeight: '700', color: COLORS.text }
});

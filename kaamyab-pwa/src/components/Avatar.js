import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { initials } from '../helpers.js';

export default function Avatar({ name, color, size = 48, fontSize = 16, style }) {
  return (
    <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2, backgroundColor: color }, style]}>
      <Text style={[styles.text, { fontSize }]}>{initials(name)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  text: { color: '#fff', fontWeight: '800' }
});

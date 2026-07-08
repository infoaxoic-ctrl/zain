import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext.js';
import { COLORS } from '../theme.js';

export default function BottomNav() {
  const { t, tab, setTab, setViewingId } = useApp();
  const go = (name) => { setViewingId(null); setTab(name); };

  const Item = ({ name, icon, label }) => (
    <TouchableOpacity style={styles.item} onPress={() => go(name)}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={[styles.label, tab === name && styles.labelActive]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.wrap}>
      <Item name="home" icon="🏠" label={t('home')} />
      <Item name="search" icon="🔍" label={t('search')} />
      <Item name="profile" icon="👤" label={t('profile')} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', backgroundColor: COLORS.surface, borderTopWidth: 1, borderTopColor: COLORS.border },
  item: { flex: 1, alignItems: 'center', paddingVertical: 9, gap: 2 },
  icon: { fontSize: 21 },
  label: { fontSize: 11, fontWeight: '700', color: COLORS.textMuted },
  labelActive: { color: COLORS.primary }
});

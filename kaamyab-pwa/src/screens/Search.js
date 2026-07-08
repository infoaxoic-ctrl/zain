import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext.js';
import { CITIES, SKILLS } from '../data/constants.js';
import { avgRating } from '../helpers.js';
import { SelectField } from '../components/FormFields.js';
import WorkerCard from '../components/WorkerCard.js';
import { COLORS } from '../theme.js';

export default function Search() {
  const { t, lang, profiles } = useApp();
  const [city, setCity] = useState('');
  const [skill, setSkill] = useState('');

  let results = profiles.filter(p => p.role === 'worker');
  if (city) results = results.filter(p => p.city === city);
  if (skill) results = results.filter(p => p.skill === skill);
  results = [...results].sort((a, b) => avgRating(b) - avgRating(a));

  const cityOpts = CITIES.map(c => ({ value: c.key, label: c[lang] }));
  const skillOpts = SKILLS.map(s => ({ value: s.key, label: `${s.icon} ${s[lang]}` }));

  return (
    <ScrollView>
      <View style={styles.filterRow}>
        <View style={{ flex: 1 }}><SelectField label="" value={city} onValueChange={setCity} options={cityOpts} placeholder={t('filterCity')} /></View>
        <View style={{ flex: 1 }}><SelectField label="" value={skill} onValueChange={setSkill} options={skillOpts} placeholder={t('filterSkill')} /></View>
      </View>

      <View style={styles.skillGrid}>
        {SKILLS.map(s => (
          <TouchableOpacity key={s.key} style={[styles.skillChip, skill === s.key && styles.skillChipActive]} onPress={() => setSkill(skill === s.key ? '' : s.key)}>
            <Text style={{ fontSize: 20 }}>{s.icon}</Text>
            <Text style={styles.skillLabel}>{s[lang]}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {results.length ? results.map(p => <WorkerCard key={p.id} profile={p} />) : (
        <View style={styles.empty}>
          <Text style={{ fontSize: 36, marginBottom: 10 }}>🧭</Text>
          <Text style={{ color: COLORS.textMuted }}>{t('noResults')}</Text>
        </View>
      )}
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  filterRow: { flexDirection: 'row', gap: 8 },
  skillGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  skillChip: { width: '22.5%', alignItems: 'center', gap: 6, backgroundColor: COLORS.surface, borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 12, paddingVertical: 12 },
  skillChipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryTint },
  skillLabel: { fontSize: 10.5, fontWeight: '700', color: COLORS.text, textAlign: 'center' },
  empty: { alignItems: 'center', padding: 40 }
});

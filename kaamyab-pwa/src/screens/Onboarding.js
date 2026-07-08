import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext.js';
import { CITIES, SKILLS } from '../data/constants.js';
import { TextField, SelectField } from '../components/FormFields.js';
import { COLORS } from '../theme.js';

export function OnboardWorker() {
  const { t, lang, setScreen, upsertProfile, login, randomAvatarColor } = useApp();
  const [form, setForm] = useState({ name: '', phone: '', city: '', skill: '', rate: '', experience: '', bio: '', portfolio: 3 });
  const [error, setError] = useState('');
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const cityOpts = CITIES.map(c => ({ value: c.key, label: c[lang] }));
  const skillOpts = SKILLS.map(s => ({ value: s.key, label: `${s.icon} ${s[lang]}` }));

  const submit = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.city || !form.skill) {
      setError(lang === 'en' ? 'Please fill in name, phone, city and skill.' : 'براہ کرم نام، فون، شہر اور ہنر درج کریں۔');
      return;
    }
    const profile = {
      id: 'w_' + Date.now(), role: 'worker', name: form.name.trim(), phone: form.phone.trim(),
      city: form.city, skill: form.skill, rate: Number(form.rate) || 0, experience: Number(form.experience) || 0,
      bio: form.bio.trim(), portfolio: Number(form.portfolio) || 2, views: 0, reviews: [],
      createdAt: Date.now(), avatarColor: randomAvatarColor()
    };
    upsertProfile(profile);
    login(profile);
  };

  return (
    <ScrollView keyboardShouldPersistTaps="handled">
      <TouchableOpacity style={styles.backBtn} onPress={() => setScreen('splash')}>
        <Text style={styles.backText}>← {t('back')}</Text>
      </TouchableOpacity>
      <Text style={styles.h2}>{t('needWork')}</Text>

      <TextField label={t('fullName')} value={form.name} onChangeText={v => update('name', v)} placeholder={lang === 'en' ? 'e.g. Imran Sadiq' : 'مثلاً: عمران صادق'} />
      <TextField label={t('phone')} value={form.phone} onChangeText={v => update('phone', v)} placeholder="03xx-xxxxxxx" keyboardType="phone-pad" />
      <SelectField label={t('city')} value={form.city} onValueChange={v => update('city', v)} options={cityOpts} placeholder={t('chooseCity')} />
      <SelectField label={t('skill')} value={form.skill} onValueChange={v => update('skill', v)} options={skillOpts} placeholder={t('chooseSkill')} />
      <TextField label={t('dailyRate')} value={form.rate} onChangeText={v => update('rate', v)} placeholder="1500" keyboardType="numeric" />
      <TextField label={t('experience')} value={form.experience} onChangeText={v => update('experience', v)} placeholder="5" keyboardType="numeric" />
      <TextField label={t('bio')} value={form.bio} onChangeText={v => update('bio', v)} placeholder={t('bioPh')} multiline />

      <Text style={styles.label}>{t('portfolioPhotos')}</Text>
      <Text style={styles.muted}>{t('portfolioHint')}</Text>
      <View style={styles.portfolioRow}>
        {[1, 2, 3, 4].map(n => (
          <TouchableOpacity key={n} style={[styles.portfolioChip, form.portfolio === n && styles.portfolioChipActive]} onPress={() => update('portfolio', n)}>
            <Text style={{ fontSize: 18 }}>📷</Text>
            <Text style={styles.portfolioNum}>{n}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {!!error && <Text style={styles.error}>{error}</Text>}
      <TouchableOpacity style={styles.primaryBtn} onPress={submit}>
        <Text style={styles.primaryBtnText}>{t('createProfile')}</Text>
      </TouchableOpacity>
      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

export function OnboardHirer() {
  const { t, lang, setScreen, upsertProfile, login, randomAvatarColor } = useApp();
  const [form, setForm] = useState({ name: '', phone: '', city: '' });
  const [error, setError] = useState('');
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const cityOpts = CITIES.map(c => ({ value: c.key, label: c[lang] }));

  const submit = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.city) {
      setError(lang === 'en' ? 'Please fill in name, phone and city.' : 'براہ کرم نام، فون اور شہر درج کریں۔');
      return;
    }
    const profile = {
      id: 'h_' + Date.now(), role: 'hirer', name: form.name.trim(), phone: form.phone.trim(),
      city: form.city, reviewsGiven: [], createdAt: Date.now(), avatarColor: randomAvatarColor()
    };
    upsertProfile(profile);
    login(profile);
  };

  return (
    <ScrollView keyboardShouldPersistTaps="handled">
      <TouchableOpacity style={styles.backBtn} onPress={() => setScreen('splash')}>
        <Text style={styles.backText}>← {t('back')}</Text>
      </TouchableOpacity>
      <Text style={styles.h2}>{t('needWorker')}</Text>

      <TextField label={t('fullName')} value={form.name} onChangeText={v => update('name', v)} placeholder={lang === 'en' ? 'Your name' : 'آپ کا نام'} />
      <TextField label={t('phone')} value={form.phone} onChangeText={v => update('phone', v)} placeholder="03xx-xxxxxxx" keyboardType="phone-pad" />
      <SelectField label={t('city')} value={form.city} onValueChange={v => update('city', v)} options={cityOpts} placeholder={t('chooseCity')} />

      {!!error && <Text style={styles.error}>{error}</Text>}
      <TouchableOpacity style={styles.primaryBtn} onPress={submit}>
        <Text style={styles.primaryBtnText}>{t('createHirerProfile')}</Text>
      </TouchableOpacity>
      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  backBtn: { alignSelf: 'flex-start', borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 8, marginBottom: 14 },
  backText: { fontWeight: '700', fontSize: 13, color: COLORS.text },
  h2: { fontSize: 20, fontWeight: '800', marginBottom: 14, color: COLORS.text },
  label: { fontSize: 13, fontWeight: '700', marginBottom: 4, color: COLORS.text },
  muted: { fontSize: 12.5, color: COLORS.textMuted, marginBottom: 8 },
  portfolioRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  portfolioChip: { flex: 1, alignItems: 'center', gap: 4, backgroundColor: '#fff', borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 12, paddingVertical: 12 },
  portfolioChipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryTint },
  portfolioNum: { fontSize: 11.5, fontWeight: '700', color: COLORS.text },
  error: { color: COLORS.danger, fontSize: 13, marginBottom: 10 },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: 8, paddingVertical: 14, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '700', fontSize: 14.5 }
});

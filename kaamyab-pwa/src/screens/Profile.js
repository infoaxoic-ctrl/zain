import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext.js';
import { CITIES, SKILLS } from '../data/constants.js';
import { avgRating, cityName, skillName } from '../helpers.js';
import { TextField, SelectField } from '../components/FormFields.js';
import Avatar from '../components/Avatar.js';
import { COLORS } from '../theme.js';

export default function Profile() {
  const { session } = useApp();
  return session.role === 'worker' ? <WorkerProfile session={session} /> : <HirerProfile session={session} />;
}

function HirerProfile({ session }) {
  const { t, lang, profiles, logout } = useApp();
  const reviewed = (session.reviewsGiven || []).map(id => profiles.find(p => p.id === id)).filter(Boolean);

  return (
    <ScrollView>
      <View style={styles.headerCard}>
        <Avatar name={session.name} color={session.avatarColor} size={60} fontSize={20} style={{ marginBottom: 10 }} />
        <Text style={styles.name}>{session.name}</Text>
        <Text style={styles.muted}>{cityName(session.city, lang)} · {session.phone}</Text>
      </View>

      <Text style={styles.sectionTitle}>{t('myActivity')}</Text>
      <View style={styles.card}>
        {reviewed.length ? reviewed.map(p => (
          <Text key={p.id} style={styles.activityLine}>{skillName(p.skill, lang)} — {p.name}</Text>
        )) : <Text style={styles.muted}>{t('hiredHistoryEmpty')}</Text>}
      </View>

      <TouchableOpacity style={styles.outlineBtn} onPress={logout}>
        <Text style={styles.outlineBtnText}>{t('switchRole')}</Text>
      </TouchableOpacity>
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

function WorkerProfile({ session }) {
  const { t, lang, upsertProfile, logout } = useApp();
  const [form, setForm] = useState({
    name: session.name, phone: session.phone, city: session.city, skill: session.skill,
    rate: String(session.rate), experience: String(session.experience), bio: session.bio || ''
  });
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const cityOpts = CITIES.map(c => ({ value: c.key, label: c[lang] }));
  const skillOpts = SKILLS.map(s => ({ value: s.key, label: `${s.icon} ${s[lang]}` }));

  const save = () => {
    upsertProfile({
      ...session,
      name: form.name.trim() || session.name,
      phone: form.phone.trim() || session.phone,
      city: form.city,
      skill: form.skill,
      rate: Number(form.rate) || session.rate,
      experience: Number(form.experience) || session.experience,
      bio: form.bio.trim()
    });
  };

  return (
    <ScrollView keyboardShouldPersistTaps="handled">
      <View style={styles.headerCard}>
        <Avatar name={session.name} color={session.avatarColor} size={60} fontSize={20} style={{ marginBottom: 10 }} />
        <Text style={styles.name}>{session.name}</Text>
        <Text style={styles.muted}>{skillName(session.skill, lang)} · {cityName(session.city, lang)}</Text>
      </View>

      <View style={styles.statGrid}>
        <StatBox num={session.views || 0} label={t('profileViews')} />
        <StatBox num={avgRating(session) ? avgRating(session).toFixed(1) : '–'} label={t('rating')} />
        <StatBox num={(session.reviews || []).length} label={t('reviews')} />
      </View>

      <Text style={styles.sectionTitle}>{t('editProfile')}</Text>
      <TextField label={t('fullName')} value={form.name} onChangeText={v => update('name', v)} />
      <TextField label={t('phone')} value={form.phone} onChangeText={v => update('phone', v)} keyboardType="phone-pad" />
      <SelectField label={t('city')} value={form.city} onValueChange={v => update('city', v)} options={cityOpts} />
      <SelectField label={t('skill')} value={form.skill} onValueChange={v => update('skill', v)} options={skillOpts} />
      <TextField label={t('dailyRate')} value={form.rate} onChangeText={v => update('rate', v)} keyboardType="numeric" />
      <TextField label={t('experience')} value={form.experience} onChangeText={v => update('experience', v)} keyboardType="numeric" />
      <TextField label={t('bio')} value={form.bio} onChangeText={v => update('bio', v)} multiline />

      <TouchableOpacity style={styles.primaryBtn} onPress={save}>
        <Text style={styles.primaryBtnText}>{t('saveChanges')}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.outlineBtn} onPress={logout}>
        <Text style={styles.outlineBtnText}>{t('switchRole')}</Text>
      </TouchableOpacity>
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

function StatBox({ num, label }) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statNum}>{num}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  headerCard: { backgroundColor: COLORS.surface, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border, padding: 16, alignItems: 'center', marginBottom: 12 },
  name: { fontSize: 16, fontWeight: '700', marginBottom: 2 },
  muted: { color: COLORS.textMuted, fontSize: 12.5 },
  sectionTitle: { fontSize: 15.5, fontWeight: '800', marginVertical: 10 },
  card: { backgroundColor: COLORS.surface, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginBottom: 12 },
  activityLine: { fontSize: 13.5, fontWeight: '700', paddingVertical: 6 },
  statGrid: { flexDirection: 'row', gap: 8, marginBottom: 6 },
  statBox: { flex: 1, backgroundColor: COLORS.surface, borderRadius: 12, paddingVertical: 14, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  statNum: { fontSize: 18, fontWeight: '800', color: COLORS.primary },
  statLabel: { fontSize: 10.5, color: COLORS.textMuted, fontWeight: '700', marginTop: 2 },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: 8, paddingVertical: 14, alignItems: 'center', marginBottom: 10 },
  primaryBtnText: { color: '#fff', fontWeight: '700', fontSize: 14.5 },
  outlineBtn: { borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 8, paddingVertical: 13, alignItems: 'center' },
  outlineBtnText: { fontWeight: '700', fontSize: 14, color: COLORS.text }
});

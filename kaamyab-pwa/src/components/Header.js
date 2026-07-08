import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext.js';
import { skillName } from '../helpers.js';
import { COLORS } from '../theme.js';

export default function Header() {
  const { t, lang, setLang, session } = useApp();

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <View style={styles.logoRow}>
          <View style={styles.mark}><Text style={{ fontSize: 16 }}>🛠️</Text></View>
          <Text style={styles.logoText}>{t('appName')}</Text>
        </View>
        <TouchableOpacity style={styles.langBtn} onPress={() => setLang(lang === 'en' ? 'ur' : 'en')}>
          <Text style={styles.langText}>{lang === 'en' ? 'اردو' : 'EN'}</Text>
        </TouchableOpacity>
      </View>
      {session ? (
        <Text style={styles.sub}>
          {t('welcome')}, {session.name.split(' ')[0]} · {session.role === 'worker' ? skillName(session.skill, lang) : t('needWorker')}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: COLORS.surface, borderBottomWidth: 1, borderBottomColor: COLORS.border, paddingHorizontal: 16, paddingVertical: 12 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  mark: { width: 34, height: 34, borderRadius: 10, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  logoText: { fontWeight: '800', fontSize: 20, color: COLORS.primary },
  langBtn: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
  langText: { fontSize: 12, fontWeight: '700', color: COLORS.text },
  sub: { marginTop: 8, fontSize: 12.5, color: COLORS.textMuted, fontWeight: '500' }
});

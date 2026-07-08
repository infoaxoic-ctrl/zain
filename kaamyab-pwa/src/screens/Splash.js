import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext.js';
import { COLORS } from '../theme.js';

export default function Splash() {
  const { t, setScreen } = useApp();

  return (
    <View style={styles.wrap}>
      <View style={styles.bigMark}><Text style={{ fontSize: 40 }}>🛠️</Text></View>
      <Text style={styles.title}>{t('appName')}</Text>
      <Text style={styles.tagline}>{t('tagline')}</Text>

      <TouchableOpacity style={styles.roleBtn} onPress={() => setScreen('onboardWorker')}>
        <View style={styles.emojiBox}><Text style={{ fontSize: 26 }}>🧰</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={styles.roleTitle}>{t('needWork')}</Text>
          <Text style={styles.roleSub}>{t('needWorkSub')}</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.roleBtn} onPress={() => setScreen('onboardHirer')}>
        <View style={styles.emojiBox}><Text style={{ fontSize: 26 }}>🔎</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={styles.roleTitle}>{t('needWorker')}</Text>
          <Text style={styles.roleSub}>{t('needWorkerSub')}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', paddingTop: 20, paddingHorizontal: 4 },
  bigMark: { width: 84, height: 84, borderRadius: 22, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  title: { fontSize: 27, fontWeight: '800', marginBottom: 2, color: COLORS.text },
  tagline: { color: COLORS.textMuted, fontSize: 14, marginBottom: 24, textAlign: 'center', lineHeight: 20 },
  roleBtn: {
    width: '100%', backgroundColor: COLORS.surface, borderWidth: 1.5, borderColor: COLORS.border,
    borderRadius: 18, padding: 18, marginBottom: 12, flexDirection: 'row', gap: 14, alignItems: 'center'
  },
  emojiBox: { width: 52, height: 52, borderRadius: 16, backgroundColor: COLORS.primaryTint, alignItems: 'center', justifyContent: 'center' },
  roleTitle: { fontSize: 15.5, fontWeight: '700', color: COLORS.text, marginBottom: 2 },
  roleSub: { fontSize: 12.5, color: COLORS.textMuted }
});

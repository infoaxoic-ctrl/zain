import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, TouchableWithoutFeedback, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext.js';
import { CITIES, SKILLS } from '../data/constants.js';
import { TextField, SelectField } from './FormFields.js';
import { COLORS } from '../theme.js';

export default function ComposerModal() {
  const { t, lang, session, composerOpen, setComposerOpen, upsertPost } = useApp();
  const isWorker = session.role === 'worker';

  const [skill, setSkill] = useState(isWorker ? session.skill : '');
  const [city, setCity] = useState(session.city || '');
  const [text, setText] = useState(isWorker ? (session.bio || '') : '');
  const [rate, setRate] = useState(isWorker ? String(session.rate || '') : '');

  const close = () => setComposerOpen(false);

  const submit = () => {
    if (!text.trim() || !skill || !city) return;
    const post = {
      id: 'post_' + Date.now(), authorId: session.id, authorName: session.name, authorRole: session.role,
      avatarColor: session.avatarColor, type: isWorker ? 'available' : 'need_worker',
      skill, city, text: text.trim(), rate: Number(rate) || 0, createdAt: Date.now(), comments: [], likes: []
    };
    upsertPost(post);
    close();
  };

  const cityOpts = CITIES.map(c => ({ value: c.key, label: c[lang] }));
  const skillOpts = SKILLS.map(s => ({ value: s.key, label: `${s.icon} ${s[lang]}` }));

  return (
    <Modal visible={composerOpen} transparent animationType="slide" onRequestClose={close}>
      <TouchableWithoutFeedback onPress={close}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback>
            <View style={styles.sheet}>
              <Text style={styles.title}>{t('postSomething')}</Text>
              <SelectField label={isWorker ? t('availSkill') : t('jobSkill')} value={skill} onValueChange={setSkill} options={skillOpts} placeholder={t('chooseSkill')} />
              <SelectField label={isWorker ? t('availCity') : t('jobCity')} value={city} onValueChange={setCity} options={cityOpts} placeholder={t('chooseCity')} />
              <TextField label={isWorker ? t('availDesc') : t('jobDesc')} value={text} onChangeText={setText} placeholder={isWorker ? t('availDescPh') : t('jobDescPh')} multiline />
              <TextField label={isWorker ? t('availRate') : t('jobBudget')} value={rate} onChangeText={setRate} keyboardType="numeric" />

              <TouchableOpacity style={[styles.submitBtn, { backgroundColor: isWorker ? COLORS.primary : COLORS.danger }]} onPress={submit}>
                <Text style={styles.submitText}>{isWorker ? t('postAvailability') : t('postJob')}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelBtn} onPress={close}>
                <Text style={styles.cancelText}>{t('cancel')}</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 20, maxHeight: '85%' },
  title: { fontSize: 18, fontWeight: '800', marginBottom: 12, color: COLORS.text },
  submitBtn: { borderRadius: 8, paddingVertical: 14, alignItems: 'center', marginBottom: 10 },
  submitText: { color: '#fff', fontWeight: '700', fontSize: 14.5 },
  cancelBtn: { borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 8, paddingVertical: 13, alignItems: 'center' },
  cancelText: { fontWeight: '700', fontSize: 14, color: COLORS.text }
});

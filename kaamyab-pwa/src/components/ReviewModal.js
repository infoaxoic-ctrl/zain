import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, TouchableWithoutFeedback, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext.js';
import { TextField } from './FormFields.js';
import { COLORS } from '../theme.js';

export default function ReviewModal() {
  const { t, lang, session, profiles, upsertProfile, reviewTargetId, setReviewTargetId } = useApp();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const close = () => setReviewTargetId(null);

  const submit = () => {
    const target = profiles.find(p => p.id === reviewTargetId);
    if (!target) return;
    const reviews = [...(target.reviews || []), { by: session.name, rating, comment: comment.trim() || (lang === 'en' ? 'Good work.' : 'اچھا کام کیا۔') }];
    upsertProfile({ ...target, reviews });
    if (session.role === 'hirer') {
      upsertProfile({ ...session, reviewsGiven: [...(session.reviewsGiven || []), target.id] });
    }
    close();
  };

  return (
    <Modal visible={!!reviewTargetId} transparent animationType="slide" onRequestClose={close}>
      <TouchableWithoutFeedback onPress={close}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback>
            <View style={styles.sheet}>
              <Text style={styles.title}>{t('leaveReview')}</Text>
              <Text style={styles.muted}>{t('yourRating')}</Text>
              <View style={styles.starRow}>
                {[1, 2, 3, 4, 5].map(n => (
                  <TouchableOpacity key={n} onPress={() => setRating(n)}>
                    <Text style={[styles.star, n <= rating && styles.starOn]}>★</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TextField label={t('yourComment')} value={comment} onChangeText={setComment} placeholder={t('yourComment')} multiline />
              <TouchableOpacity style={styles.submitBtn} onPress={submit}>
                <Text style={styles.submitText}>{t('submitReview')}</Text>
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
  title: { fontSize: 18, fontWeight: '800', marginBottom: 4, color: COLORS.text },
  muted: { textAlign: 'center', color: COLORS.textMuted, fontSize: 12.5, marginBottom: 6 },
  starRow: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 14 },
  star: { fontSize: 32, color: COLORS.accent, opacity: 0.3 },
  starOn: { opacity: 1 },
  submitBtn: { backgroundColor: COLORS.primary, borderRadius: 8, paddingVertical: 14, alignItems: 'center', marginBottom: 10 },
  submitText: { color: '#fff', fontWeight: '700', fontSize: 14.5 },
  cancelBtn: { borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 8, paddingVertical: 13, alignItems: 'center' },
  cancelText: { fontWeight: '700', fontSize: 14, color: COLORS.text }
});

import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Linking, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext.js';
import { avgRating, starString, cityName, skillName, skillObj } from '../helpers.js';
import { COLORS } from '../theme.js';
import Avatar from '../components/Avatar.js';
import Chip from '../components/Chip.js';

export default function WorkerDetail() {
  const { t, lang, session, profiles, viewingId, setViewingId, setReviewTargetId, upsertProfile } = useApp();
  const profile = profiles.find(p => p.id === viewingId);

  useEffect(() => {
    if (profile && session.id !== profile.id) {
      upsertProfile({ ...profile, views: (profile.views || 0) + 1 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewingId]);

  if (!profile) return <View style={styles.empty}><Text>Not found.</Text></View>;

  const rating = avgRating(profile);
  const sk = skillObj(profile.skill);
  const isOwn = session.id === profile.id;
  const isHirerViewing = session.role === 'hirer';
  const waNumber = '92' + profile.phone.replace(/^0/, '').replace(/[^0-9]/g, '');

  return (
    <ScrollView>
      <TouchableOpacity style={styles.backBtn} onPress={() => setViewingId(null)}>
        <Text style={styles.backText}>← {t('back')}</Text>
      </TouchableOpacity>

      <View style={styles.headerRow}>
        <Avatar name={profile.name} color={profile.avatarColor} size={66} fontSize={22} />
        <View style={{ marginLeft: 14, flex: 1 }}>
          <Text style={styles.h2}>{profile.name}</Text>
          <View style={styles.badgeRow}>
            <Chip label={`${sk ? sk.icon : ''} ${skillName(profile.skill, lang)}`} />
            <Chip label={`📍 ${cityName(profile.city, lang)}`} />
          </View>
        </View>
      </View>

      <View style={[styles.badgeRow, { marginBottom: 10 }]}>
        <Text style={{ color: COLORS.accent, fontSize: 16, letterSpacing: 1 }}>{starString(rating)}</Text>
        <Text style={styles.muted}>  {rating ? rating.toFixed(1) : '–'} · {(profile.reviews || []).length} {t('reviewsCount')}</Text>
      </View>

      <View style={styles.statGrid}>
        <StatBox num={`₨${profile.rate}`} label={t('perDay')} />
        <StatBox num={profile.experience} label={t('yrsExp')} />
        <StatBox num={profile.views || 0} label={t('profileViews')} />
      </View>

      <View style={styles.card}>
        <Text style={{ fontWeight: '700' }}>{t('about')}</Text>
        <Text style={styles.aboutText}>{profile.bio || '—'}</Text>
      </View>

      <Text style={styles.sectionTitle}>{t('workPhotos')}</Text>
      <View style={styles.portfolioGrid}>
        {Array.from({ length: profile.portfolio || 2 }).map((_, i) => (
          <View key={i} style={[styles.portfolioTile, { backgroundColor: sk ? sk.color : '#888' }]}>
            <Text style={{ fontSize: 22, color: '#fff' }}>{sk ? sk.icon : '📷'}</Text>
          </View>
        ))}
      </View>

      {isOwn ? (
        <View style={styles.tipBanner}><Text style={styles.tipText}>👀 {t('ownProfileNote')}</Text></View>
      ) : (
        <View style={styles.contactRow}>
          <TouchableOpacity style={[styles.contactBtn, { backgroundColor: COLORS.primary }]} onPress={() => Linking.openURL(`tel:${profile.phone}`)}>
            <Text style={styles.contactText}>📞 {t('call')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.contactBtn, { backgroundColor: COLORS.bg }]} onPress={() => Linking.openURL(`https://wa.me/${waNumber}`)}>
            <Text style={[styles.contactText, { color: COLORS.text }]}>💬 {t('whatsapp')}</Text>
          </TouchableOpacity>
        </View>
      )}

      {(isHirerViewing && !isOwn) && (
        <TouchableOpacity style={styles.reviewBtn} onPress={() => setReviewTargetId(profile.id)}>
          <Text style={styles.reviewBtnText}>⭐ {t('markHired')}</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.sectionTitle}>{t('clientReviews')}</Text>
      <View style={styles.card}>
        {(profile.reviews && profile.reviews.length) ? (
          [...profile.reviews].reverse().map((r, i) => (
            <View style={[styles.reviewItem, i > 0 && styles.reviewItemBorder]} key={i}>
              <Text style={{ fontWeight: '700', fontSize: 13.5 }}>{r.by}  <Text style={{ color: COLORS.accent }}>{starString(r.rating)}</Text></Text>
              <Text style={styles.reviewComment}>{r.comment}</Text>
            </View>
          ))
        ) : <Text style={styles.muted}>{t('noReviewsYet')}</Text>}
      </View>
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
  empty: { alignItems: 'center', padding: 40 },
  backBtn: { alignSelf: 'flex-start', borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 8, marginBottom: 14 },
  backText: { fontWeight: '700', fontSize: 13 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  h2: { fontSize: 19, fontWeight: '800', marginBottom: 3 },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  muted: { color: COLORS.textMuted, fontSize: 12.5 },
  statGrid: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  statBox: { flex: 1, backgroundColor: COLORS.surface, borderRadius: 12, paddingVertical: 14, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  statNum: { fontSize: 18, fontWeight: '800', color: COLORS.primary },
  statLabel: { fontSize: 10.5, color: COLORS.textMuted, fontWeight: '700', marginTop: 2 },
  card: { backgroundColor: COLORS.surface, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginBottom: 12 },
  aboutText: { marginTop: 8, fontSize: 14, color: COLORS.textMuted, lineHeight: 20 },
  sectionTitle: { fontSize: 15.5, fontWeight: '800', marginVertical: 10 },
  portfolioGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 6 },
  portfolioTile: { width: '31%', aspectRatio: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  tipBanner: { backgroundColor: COLORS.primaryTint, borderRadius: 12, padding: 14, marginBottom: 14 },
  tipText: { color: COLORS.primaryDark, fontSize: 13, fontWeight: '500' },
  contactRow: { flexDirection: 'row', gap: 10, marginVertical: 12 },
  contactBtn: { flex: 1, borderRadius: 8, paddingVertical: 13, alignItems: 'center' },
  contactText: { color: '#fff', fontWeight: '700' },
  reviewBtn: { backgroundColor: COLORS.danger, borderRadius: 8, paddingVertical: 14, alignItems: 'center', marginBottom: 12 },
  reviewBtnText: { color: '#fff', fontWeight: '700' },
  reviewItem: { paddingVertical: 10 },
  reviewItemBorder: { borderTopWidth: 1, borderTopColor: COLORS.border },
  reviewComment: { marginTop: 3, fontSize: 13.5, color: COLORS.textMuted }
});

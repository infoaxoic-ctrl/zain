import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext.js';
import { avgRating, starString, cityName, skillName, skillObj } from '../helpers.js';
import { COLORS } from '../theme.js';
import Avatar from './Avatar.js';
import Chip from './Chip.js';

export default function WorkerCard({ profile }) {
  const { t, lang, setViewingId } = useApp();
  const rating = avgRating(profile);
  const sk = skillObj(profile.skill);

  return (
    <TouchableOpacity style={styles.card} onPress={() => setViewingId(profile.id)}>
      <Avatar name={profile.name} color={profile.avatarColor} size={52} fontSize={18} />
      <View style={{ flex: 1, marginLeft: 12 }}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.rate}>₨{profile.rate}{t('perDay')}</Text>
        </View>
        <View style={styles.badgeRow}>
          <Chip label={`${sk ? sk.icon : ''} ${skillName(profile.skill, lang)}`} />
          <Chip label={`📍 ${cityName(profile.city, lang)}`} />
        </View>
        <View style={styles.badgeRow}>
          <Text style={styles.stars}>{starString(rating)}</Text>
          <Text style={styles.muted}>  {rating ? rating.toFixed(1) : '–'} ({(profile.reviews || []).length} {t('reviewsCount')})</Text>
        </View>
        <Text style={styles.muted}>{profile.experience} {t('yrsExp')}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', backgroundColor: COLORS.surface, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border, padding: 14, marginBottom: 12 },
  nameRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  name: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  rate: { fontWeight: '800', color: COLORS.primary, fontSize: 14 },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', marginVertical: 3 },
  stars: { color: COLORS.accent, fontSize: 13, letterSpacing: 1 },
  muted: { color: COLORS.textMuted, fontSize: 12.5 }
});

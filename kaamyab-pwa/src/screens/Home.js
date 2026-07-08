import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext.js';
import Avatar from '../components/Avatar.js';
import PostCard from '../components/PostCard.js';
import { COLORS } from '../theme.js';

export default function Home() {
  const { t, session, posts, setComposerOpen } = useApp();
  const feed = [...posts].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <ScrollView>
      <TouchableOpacity style={styles.composer} onPress={() => setComposerOpen(true)}>
        <Avatar name={session.name} color={session.avatarColor} size={40} fontSize={14} />
        <View style={styles.fakeInput}><Text style={{ color: COLORS.textMuted, fontSize: 13.5 }}>{t('whatsOnMind')}</Text></View>
      </TouchableOpacity>

      {feed.length ? feed.map(p => <PostCard key={p.id} post={p} />) : (
        <View style={styles.empty}>
          <Text style={{ fontSize: 38, marginBottom: 10 }}>📭</Text>
          <Text style={{ color: COLORS.textMuted }}>{t('noPostsYet')}</Text>
        </View>
      )}
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  composer: {
    flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: COLORS.surface,
    borderRadius: 12, borderWidth: 1, borderColor: COLORS.border, padding: 12, marginBottom: 12
  },
  fakeInput: { flex: 1, backgroundColor: COLORS.bg, borderRadius: 22, paddingHorizontal: 16, paddingVertical: 11, marginLeft: 10 },
  empty: { alignItems: 'center', padding: 44 }
});

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext.js';
import { cityName, skillName, skillObj, timeAgo } from '../helpers.js';
import { COLORS } from '../theme.js';
import Avatar from './Avatar.js';
import Chip from './Chip.js';

export default function PostCard({ post }) {
  const { t, lang, session, upsertPost } = useApp();
  const [expanded, setExpanded] = useState(false);
  const [commentText, setCommentText] = useState('');

  const sk = skillObj(post.skill);
  const isNeed = post.type === 'need_worker';
  const likedByMe = (post.likes || []).includes(session.id);
  const comments = post.comments || [];
  const commentsToShow = expanded ? comments : comments.slice(-1);
  const hiddenCount = comments.length - commentsToShow.length;

  const toggleLike = () => {
    const likes = post.likes || [];
    const idx = likes.indexOf(session.id);
    const nextLikes = idx >= 0 ? likes.filter(id => id !== session.id) : [...likes, session.id];
    upsertPost({ ...post, likes: nextLikes });
  };

  const submitComment = () => {
    const text = commentText.trim();
    if (!text) return;
    upsertPost({ ...post, comments: [...comments, { authorId: session.id, authorName: session.name, text, createdAt: Date.now() }] });
    setCommentText('');
    setExpanded(true);
  };

  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Avatar name={post.authorName} color={post.avatarColor} size={44} fontSize={15} />
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Text style={styles.name}>{post.authorName}</Text>
          <Text style={styles.muted}>{timeAgo(post.createdAt, lang)} · 📍 {cityName(post.city, lang)}</Text>
        </View>
        <Chip label={isNeed ? t('needBadge') : t('availBadge')} tint={isNeed ? { bg: COLORS.needTint, text: COLORS.needText } : { bg: COLORS.primaryTint, text: COLORS.primaryDark }} />
      </View>

      <View style={styles.body}>
        <View style={styles.badgeRow}>
          <Chip label={`${sk ? sk.icon : ''} ${skillName(post.skill, lang)}`} />
          {post.rate ? <Chip label={`₨${post.rate}${t('perDay')}`} /> : null}
        </View>
        <Text style={styles.text}>{post.text}</Text>
      </View>

      <View style={styles.actionBar}>
        <TouchableOpacity style={styles.actionBtn} onPress={toggleLike}>
          <Text style={[styles.actionText, likedByMe && { color: COLORS.danger }]}>
            {likedByMe ? '❤️' : '🤍'} {t('like')} {(post.likes || []).length ? `· ${(post.likes || []).length}` : ''}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={() => setExpanded(e => !e)}>
          <Text style={styles.actionText}>💬 {t('comment')} {comments.length ? `· ${comments.length}` : ''}</Text>
        </TouchableOpacity>
      </View>

      {hiddenCount > 0 && (
        <TouchableOpacity onPress={() => setExpanded(true)}>
          <Text style={styles.viewComments}>{t('viewComments')} {hiddenCount} {t('comments')}</Text>
        </TouchableOpacity>
      )}

      <View style={{ gap: 8, marginTop: 6 }}>
        {commentsToShow.map((c, i) => (
          <View style={styles.commentRow} key={i}>
            <Avatar name={c.authorName} color="#8E44AD" size={30} fontSize={11} />
            <View style={styles.commentBubble}>
              <Text style={styles.commentName}>{c.authorName}</Text>
              <Text style={{ fontSize: 13 }}>{c.text}</Text>
            </View>
          </View>
        ))}
        {expanded && comments.length > 1 && (
          <TouchableOpacity onPress={() => setExpanded(false)}>
            <Text style={styles.viewComments}>{t('hideComments')}</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.inputRow}>
        <Avatar name={session.name} color={session.avatarColor} size={30} fontSize={11} />
        <TextInput
          style={styles.input}
          value={commentText}
          onChangeText={setCommentText}
          placeholder={isNeed ? t('offerHelp') : t('askAvailability')}
          placeholderTextColor={COLORS.textMuted}
          onSubmitEditing={submitComment}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={submitComment}>
          <Text style={styles.sendText}>{t('send')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.surface, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border, padding: 14, marginBottom: 12 },
  head: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  name: { fontWeight: '700', fontSize: 14.5, color: COLORS.text },
  muted: { fontSize: 12, color: COLORS.textMuted, marginTop: 1 },
  body: { marginBottom: 10 },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 6 },
  text: { fontSize: 14.5, lineHeight: 21, color: COLORS.text },
  actionBar: { flexDirection: 'row', borderTopWidth: 1, borderBottomWidth: 1, borderColor: COLORS.border, marginVertical: 6 },
  actionBtn: { flex: 1, alignItems: 'center', paddingVertical: 9 },
  actionText: { fontSize: 13, fontWeight: '700', color: COLORS.textMuted },
  viewComments: { fontSize: 12.5, color: COLORS.textMuted, fontWeight: '700', paddingVertical: 6 },
  commentRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  commentBubble: { backgroundColor: COLORS.bg, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 8, flex: 1, marginLeft: 8 },
  commentName: { fontWeight: '700', fontSize: 12.5, marginBottom: 1 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  input: { flex: 1, borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, fontSize: 13.5, marginLeft: 8, backgroundColor: COLORS.bg },
  sendBtn: { backgroundColor: COLORS.primary, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 9, marginLeft: 8 },
  sendText: { color: '#fff', fontWeight: '700', fontSize: 12.5 }
});

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { I18N, AVATAR_COLORS } from '../data/constants.js';
import {
  loadProfiles, saveProfiles, loadPosts, savePosts,
  loadSessionId, saveSessionId, loadLang, saveLang, seedIfNeeded
} from '../storage.js';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLangState] = useState('en');
  const [profiles, setProfiles] = useState([]);
  const [posts, setPosts] = useState([]);
  const [sessionId, setSessionId] = useState(null);
  const [screen, setScreen] = useState('splash'); // splash | onboardWorker | onboardHirer | app
  const [tab, setTab] = useState('home'); // home | search | profile
  const [viewingId, setViewingId] = useState(null);
  const [reviewTargetId, setReviewTargetId] = useState(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      await seedIfNeeded();
      const [p, po, l, sid] = await Promise.all([loadProfiles(), loadPosts(), loadLang(), loadSessionId()]);
      setProfiles(p);
      setPosts(po);
      setLangState(l);
      if (sid) {
        setSessionId(sid);
        setScreen('app');
      }
      setReady(true);
    })();
  }, []);

  const t = useCallback((key) => I18N[lang][key] || key, [lang]);

  const setLang = useCallback((l) => {
    setLangState(l);
    saveLang(l);
  }, []);

  const session = profiles.find(p => p.id === sessionId) || null;

  const upsertProfile = useCallback((profile) => {
    setProfiles(prev => {
      const idx = prev.findIndex(p => p.id === profile.id);
      const next = idx >= 0 ? prev.map(p => p.id === profile.id ? profile : p) : [...prev, profile];
      saveProfiles(next);
      return next;
    });
  }, []);

  const upsertPost = useCallback((post) => {
    setPosts(prev => {
      const idx = prev.findIndex(p => p.id === post.id);
      const next = idx >= 0 ? prev.map(p => p.id === post.id ? post : p) : [post, ...prev];
      savePosts(next);
      return next;
    });
  }, []);

  const login = useCallback((profile) => {
    setSessionId(profile.id);
    saveSessionId(profile.id);
    setScreen('app');
    setTab('home');
  }, []);

  const logout = useCallback(() => {
    setSessionId(null);
    saveSessionId(null);
    setScreen('splash');
    setTab('home');
    setViewingId(null);
  }, []);

  const randomAvatarColor = () => AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];

  const value = {
    lang, setLang, t,
    profiles, upsertProfile,
    posts, upsertPost,
    session, sessionId, login, logout,
    screen, setScreen, tab, setTab,
    viewingId, setViewingId,
    reviewTargetId, setReviewTargetId,
    composerOpen, setComposerOpen,
    randomAvatarColor, ready
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

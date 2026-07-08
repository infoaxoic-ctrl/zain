import React, { Suspense, lazy } from 'react';
import { SafeAreaView, View, StyleSheet, Platform, useWindowDimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { AppProvider, useApp } from './src/context/AppContext.js';
import Header from './src/components/Header.js';
import BottomNav from './src/components/BottomNav.js';
import Splash from './src/screens/Splash.js';
import Home from './src/screens/Home.js';
import Search from './src/screens/Search.js';
import { COLORS } from './src/theme.js';

// Deferred: not needed for the very first paint, so they're split out of the
// critical path. (Metro's web bundle-splitting is still limited compared to
// Webpack/Vite — see README — but this keeps the initial component tree
// small and avoids mounting cost until each is actually shown.)
const OnboardWorker = lazy(() => import('./src/screens/Onboarding.js').then(m => ({ default: m.OnboardWorker })));
const OnboardHirer = lazy(() => import('./src/screens/Onboarding.js').then(m => ({ default: m.OnboardHirer })));
const WorkerDetail = lazy(() => import('./src/screens/WorkerDetail.js'));
const Profile = lazy(() => import('./src/screens/Profile.js'));
const ComposerModal = lazy(() => import('./src/components/ComposerModal.js'));
const ReviewModal = lazy(() => import('./src/components/ReviewModal.js'));

function Shell() {
  const { session, screen, tab, viewingId, composerOpen, reviewTargetId, ready } = useApp();
  const { width } = useWindowDimensions();
  const isWideScreen = Platform.OS === 'web' && width >= 700;

  if (!ready) return <View style={styles.root} />;

  let body;
  if (!session) {
    body = screen === 'onboardWorker' ? <OnboardWorker />
      : screen === 'onboardHirer' ? <OnboardHirer />
      : <Splash />;
  } else if (viewingId) {
    body = <WorkerDetail />;
  } else if (tab === 'search') {
    body = <Search />;
  } else if (tab === 'profile') {
    body = <Profile />;
  } else {
    body = <Home />;
  }

  const shell = (
    <SafeAreaView style={[styles.root, isWideScreen && styles.cardShell]}>
      <StatusBar style="dark" />
      <Header />
      <View style={styles.content}>
        <Suspense fallback={<View style={styles.root} />}>{body}</Suspense>
      </View>
      {session && <BottomNav />}
      <Suspense fallback={null}>
        {composerOpen && <ComposerModal />}
        {!!reviewTargetId && <ReviewModal />}
      </Suspense>
    </SafeAreaView>
  );

  if (!isWideScreen) return shell;

  // On tablet/desktop web, center the app in a phone-width card so it reads
  // like a proper product rather than a stretched mobile layout.
  return <View style={styles.desktopWrap}>{shell}</View>;
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  content: { flex: 1, padding: 12 },
  desktopWrap: {
    flex: 1, alignItems: 'center', justifyContent: 'flex-start', paddingVertical: 30,
    backgroundColor: '#D8DEE6', minHeight: '100vh'
  },
  cardShell: {
    width: 430, maxWidth: '100%', minHeight: 844, maxHeight: '90vh', borderRadius: 24,
    overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.25)'
  }
});

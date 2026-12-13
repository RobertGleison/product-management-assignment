import { useEffect, useState } from 'react';
import Intro from './components/Intro';
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router';
import { App as CapApp } from '@capacitor/app';
import { SystemBars, SystemBarsStyle } from '@capacitor/core';
import { AppProvider } from './store/AppStore';
import { TAB_ROOTS } from './dc/A';

const screens = import.meta.glob<{ default: () => React.JSX.Element }>('./screens/*.tsx', { eager: true });
const byName = Object.fromEntries(Object.entries(screens).map(([path, mod]) => [path.match(/(\w+)\.tsx$/)![1], mod.default]));

/** Screens with a dark background need light status-bar icons. */
const DARK_SCREENS = ['/Timer'];

function Shell() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    SystemBars.setStyle({ style: DARK_SCREENS.includes(pathname) ? SystemBarsStyle.Dark : SystemBarsStyle.Light }).catch(() => {});
  }, [pathname]);

  // Tapping the reading notification opens readchamp://timer.
  useEffect(() => {
    const openUrl = (url?: string) => url?.startsWith('readchamp://timer') && navigate('/Timer');
    CapApp.getLaunchUrl()
      .then((r) => openUrl(r?.url))
      .catch(() => {});
    const sub = CapApp.addListener('appUrlOpen', (e) => openUrl(e.url));
    return () => {
      sub.then((s) => s.remove());
    };
  }, [navigate]);

  useEffect(() => {
    const sub = CapApp.addListener('backButton', () => {
      const here = location.hash.slice(1) || '/Main';
      if (here === '/Main') CapApp.exitApp();
      else if (TAB_ROOTS.includes(here) || history.length <= 1) navigate('/Main', { replace: true });
      else navigate(-1);
    });
    return () => {
      sub.then((s) => s.remove());
    };
  }, [navigate]);

  return (
    <div className="screen">
      <Routes>
        <Route path="/" element={<Navigate to="/Main" replace />} />
        {Object.entries(byName).map(([name, Screen]) => (
          <Route key={name} path={'/' + name} element={<Screen />} />
        ))}
        <Route path="*" element={<Navigate to="/Main" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  const [intro, setIntro] = useState(true);
  return (
    <AppProvider>
      {intro && <Intro onDone={() => setIntro(false)} />}
      <HashRouter>
        <Shell />
      </HashRouter>
    </AppProvider>
  );
}

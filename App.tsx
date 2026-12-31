import React, { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Dock } from './components/Dock';
import { skipReveals } from './components/home/Section';
import { ViewState } from './types';
import { applySeo } from './utils/seo';
import { VIEW_ROUTES, viewFromPath } from './data/routes';

export interface ViewProps {
  onNavigate: (view: ViewState) => void;
  onBack: () => void;
}

const LOADERS: Record<ViewState, () => Promise<React.ComponentType<ViewProps>>> = {
  portfolio: () => import('./views/PortfolioView').then((m) => m.PortfolioView),
  'app-detail': () => import('./views/AppDetailView').then((m) => m.AppDetailView),
  'remainingweeks-detail': () => import('./views/RemainingWeeksDetailView').then((m) => m.RemainingWeeksDetailView),
  'triplook-detail': () => import('./views/TriplookDetailView').then((m) => m.TriplookDetailView),
  'walletme-detail': () => import('./views/WalletMeDetailView').then((m) => m.WalletMeDetailView),
  'duogym-detail': () => import('./views/DuoGymDetailView').then((m) => m.DuoGymDetailView),
  'raro-detail': () => import('./views/RaroDetailView').then((m) => m.RaroDetailView),
};

const loaded: Partial<Record<ViewState, React.ComponentType<ViewProps>>> = {};

/** Loads a view's code before it is shown, so no placeholder is ever painted in between. */
export const loadView = async (view: ViewState) => {
  loaded[view] ??= await LOADERS[view]();
};

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function App() {
  const [currentView, setCurrentView] = useState<ViewState>(() => viewFromPath(window.location.pathname));
  const shown = useRef(currentView);
  const homeScroll = useRef(0);

  // Crossfades between views; an app's icon travels from its card to its case study and back.
  const show = useCallback(async (view: ViewState) => {
    if (view === shown.current) return;
    if (shown.current === 'portfolio') homeScroll.current = window.scrollY;
    shown.current = view;
    applySeo(VIEW_ROUTES[view]);
    await loadView(view);
    if (shown.current !== view) return;
    const update = () => {
      skipReveals.current = true;
      flushSync(() => setCurrentView(view));
      window.scrollTo({ top: view === 'portfolio' ? homeScroll.current : 0, behavior: 'instant' });
    };
    if (document.startViewTransition && !reducedMotion()) document.startViewTransition(update);
    else update();
  }, []);

  const navigate = useCallback(
    (view: ViewState) => {
      const route = VIEW_ROUTES[view];
      if (window.location.pathname.replace(/\/+$/, '') !== route.path.replace(/\/+$/, '')) {
        window.history.scrollRestoration = 'manual'; // show() restores it, in step with the transition
        window.history.pushState({ from: viewFromPath(window.location.pathname) }, '', route.path);
      }
      void show(view);
    },
    [show]
  );

  // "Back to portfolio": if this case study was opened from the portfolio, pop that
  // entry instead of stacking a second one, so the browser's Back button stays sane.
  const goBack = useCallback(() => {
    const state = window.history.state as { from?: ViewState } | null;
    if (state?.from === 'portfolio') {
      window.history.back();
    } else {
      navigate('portfolio');
    }
  }, [navigate]);

  useEffect(() => {
    applySeo(VIEW_ROUTES[viewFromPath(window.location.pathname)]);
    const handlePopState = () => void show(viewFromPath(window.location.pathname));
    window.addEventListener('popstate', handlePopState);
    // The page is drawn by JavaScript, so a link like /#project-duogym has to be followed by hand.
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    return () => window.removeEventListener('popstate', handlePopState);
  }, [show]);

  const View = loaded[currentView]!;

  return (
    <div className="min-h-[100dvh] bg-[#09090b] text-zinc-50 antialiased">
      <div className="mesh-bg" aria-hidden />
      <div className="noise-bg" aria-hidden />
      <div className="grid-lines" aria-hidden />

      <main>
        <View onNavigate={navigate} onBack={goBack} />
      </main>

      <Dock currentView={currentView} setView={navigate} />
    </div>
  );
}

export default App;

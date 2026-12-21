import { useCallback, useEffect, useRef, useState } from 'react';
import { GameIntro } from './components/game/GameIntro';
import { LevelScene } from './components/game/LevelScene';
import { WorldMap } from './components/game/WorldMap';
import { Navbar } from './components/layout/Navbar';
import { WORLD_LOCATIONS } from './data/translations';
import type { GamePhase, LocationId } from './types/portfolio';

function resolveLocationFromHash(hash: string): LocationId | null {
  if (hash === '#especialidades') return 'skill-library';
  const match = WORLD_LOCATIONS.find((loc) => loc.hash === hash);
  return match ? match.id : null;
}

function getInitialLocation(): LocationId {
  if (typeof window === 'undefined') return 'my-world';
  return resolveLocationFromHash(window.location.hash) ?? 'my-world';
}

function getInitialPhase(): GamePhase {
  if (typeof window === 'undefined') return 'intro';
  return resolveLocationFromHash(window.location.hash) ? 'scene' : 'intro';
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function App() {
  const [phase, setPhase] = useState<GamePhase>(getInitialPhase);
  const [selectedLocationId, setSelectedLocationId] = useState<LocationId>(getInitialLocation);
  const [restoreMapFocus, setRestoreMapFocus] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearPendingTimer, [clearPendingTimer]);

  // Sincroniza enlaces por hash internos (Hero CTAs, Footer, enlaces directos)
  useEffect(() => {
    const onHashChange = () => {
      const target = resolveLocationFromHash(window.location.hash);
      if (!target) return;
      clearPendingTimer();
      setRestoreMapFocus(false);
      setSelectedLocationId(target);
      setPhase('scene');
      window.scrollTo({ top: 0 });
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [clearPendingTimer]);

  const handleEnterMapFromIntro = () => {
    clearPendingTimer();
    setRestoreMapFocus(false);
    setPhase('map');
    window.scrollTo({ top: 0 });
  };

  const handleReturnToIntro = () => {
    clearPendingTimer();
    setRestoreMapFocus(false);
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setPhase('intro');
    window.scrollTo({ top: 0 });
  };

  const handleEnterLocation = (id: LocationId) => {
    clearPendingTimer();
    setRestoreMapFocus(false);
    setSelectedLocationId(id);

    if (prefersReducedMotion()) {
      setPhase('scene');
      window.scrollTo({ top: 0 });
      return;
    }

    setPhase('entering');
    timerRef.current = window.setTimeout(() => {
      setPhase('scene');
      window.scrollTo({ top: 0 });
      timerRef.current = null;
    }, 360);
  };

  const handleReturnToMap = useCallback(() => {
    clearPendingTimer();
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    if (prefersReducedMotion()) {
      setRestoreMapFocus(true);
      setPhase('map');
      window.scrollTo({ top: 0 });
      return;
    }

    setPhase('exiting');
    window.scrollTo({ top: 0 });
    timerRef.current = window.setTimeout(() => {
      setRestoreMapFocus(true);
      setPhase('map');
      timerRef.current = null;
    }, 220);
  }, [clearPendingTimer]);

  const handleSelectScene = useCallback(
    (id: LocationId) => {
      clearPendingTimer();
      setRestoreMapFocus(false);
      setSelectedLocationId(id);
      setPhase('scene');
      window.scrollTo({ top: 0 });
    },
    [clearPendingTimer],
  );

  if (phase === 'intro') {
    return <GameIntro onStart={handleEnterMapFromIntro} />;
  }

  return (
    <div className="min-h-screen bg-[#FFF0D9] text-[#393044]">
      <Navbar
        selectedLocationId={selectedLocationId}
        showLocationPill={phase !== 'scene'}
        onReturnToIntro={handleReturnToIntro}
      />

      {phase === 'scene' ? (
        <LevelScene
          locationId={selectedLocationId}
          onReturnToMap={handleReturnToMap}
          onSelectLocation={handleSelectScene}
        />
      ) : (
        <WorldMap
          selectedLocationId={selectedLocationId}
          cameraPhase={phase}
          restoreFocus={restoreMapFocus}
          onEnterLocation={handleEnterLocation}
        />
      )}
    </div>
  );
}

export default App;

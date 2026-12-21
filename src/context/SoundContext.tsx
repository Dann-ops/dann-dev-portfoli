import { useCallback, useState } from 'react';
import type { ReactNode } from 'react';
import { playRetroSfx } from '../utils/sound';
import type { RetroSfxKind } from '../utils/sound';
import { SoundContext } from './soundContextValue';

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(true);

  const toggleSound = useCallback(() => {
    setEnabled((prev) => !prev);
  }, []);

  const playSfx = useCallback(
    (kind: RetroSfxKind) => {
      if (!enabled) return;
      playRetroSfx(kind);
    },
    [enabled],
  );

  return (
    <SoundContext.Provider value={{ enabled, toggleSound, playSfx }}>
      {children}
    </SoundContext.Provider>
  );
}

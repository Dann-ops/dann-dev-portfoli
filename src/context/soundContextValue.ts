import { createContext } from 'react';
import type { RetroSfxKind } from '../utils/sound';

export interface SoundContextValue {
  enabled: boolean;
  toggleSound: () => void;
  playSfx: (kind: RetroSfxKind) => void;
}

export const SoundContext = createContext<SoundContextValue | undefined>(undefined);

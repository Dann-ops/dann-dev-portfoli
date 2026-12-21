import { useContext } from 'react';
import { SoundContext } from '../context/soundContextValue';

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error('useSound must be used inside a SoundProvider');
  }
  return context;
}

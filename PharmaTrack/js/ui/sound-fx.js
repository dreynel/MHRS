/**
 * PharmaTrack - Audio System Stub
 * Kept silent and clean (Zero AI-slop / No audio beeps)
 */
(function (window) {
  'use strict';
  const SoundFX = {
    isEnabled: () => false,
    toggle: () => false,
    updateUI: () => {},
    playClick: () => {},
    playScan: () => {},
    playSuccess: () => {},
    playAlert: () => {},
    playBeep: () => {}
  };
  window.SoundFX = SoundFX;
})(window);

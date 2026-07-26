import { Howl } from 'howler';
import { useAppStore } from '../store/useAppStore';

const sounds = {
  click: new Howl({ src: ['/assets/sounds/click.mp3'] }),
  typing: new Howl({ src: ['/assets/sounds/typing.mp3'] }),
  success: new Howl({ src: ['/assets/sounds/success.mp3'] }),
};

export const useSound = () => {
  const soundEnabled = useAppStore(state => state.soundEnabled);

  const playSound = (name) => {
    if (soundEnabled && sounds[name]) {
      sounds[name].play();
    }
  };

  return { playSound };
};

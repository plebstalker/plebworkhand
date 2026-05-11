import { useCallback } from 'react';

export function useSpeech() {
  const speak = useCallback((text: string, options?: { rate?: number; pitch?: number; voice?: SpeechSynthesisVoice }) => {
    if (!('speechSynthesis' in window)) {
      console.warn('Text-to-Speech not supported in this browser');
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.rate = options?.rate ?? 1.0;
    utterance.pitch = options?.pitch ?? 1.1;
    utterance.volume = 1;

    // Optional: Try to use a nicer voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(voice => 
      voice.name.includes('Samantha') || 
      voice.name.includes('Karen') || 
      voice.lang.includes('en-US')
    );
    
    if (preferredVoice) utterance.voice = preferredVoice;

    window.speechSynthesis.speak(utterance);
  }, []);

  const stopSpeaking = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const isSpeaking = () => {
    return 'speechSynthesis' in window && window.speechSynthesis.speaking;
  };

  return { speak, stopSpeaking, isSpeaking };
}
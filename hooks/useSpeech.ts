"use client";

import { useCallback, useRef } from "react";

export function useSpeech() {
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;

  const speakRef = useRef<boolean>(false);

  const speak = useCallback(
    (text: string, lang: string = "zh-CN"): Promise<void> => {
      return new Promise((resolve) => {
        if (!supported) {
          resolve();
          return;
        }

        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;

        const voices = window.speechSynthesis.getVoices();
        if (voices.length > 0) {
          const zhVoice = voices.find((v) => v.lang.startsWith("zh"));
          if (zhVoice) utterance.voice = zhVoice;
        }

        utterance.onend = () => resolve();
        utterance.onerror = () => resolve();

        window.speechSynthesis.speak(utterance);
      });
    },
    [supported],
  );

  const cancel = useCallback(() => {
    if (supported) {
      window.speechSynthesis.cancel();
    }
  }, [supported]);

  return { speak, cancel, supported };
}

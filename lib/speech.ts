export function speak(text: string, lang: string = "zh-CN"): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.9;
  utterance.pitch = 1;
  utterance.volume = 1;

  // Try to find a Chinese voice
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    const zhVoice = voices.find((v) => v.lang.startsWith("zh"));
    if (zhVoice) {
      utterance.voice = zhVoice;
    }
  }

  window.speechSynthesis.speak(utterance);
}

export function speakWithCallback(
  text: string,
  onEnd: () => void,
  lang: string = "zh-CN"
): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd();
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
    if (zhVoice) {
      utterance.voice = zhVoice;
    }
  }

  utterance.onend = onEnd;
  utterance.onerror = () => onEnd();

  window.speechSynthesis.speak(utterance);
}

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

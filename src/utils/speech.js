/**
 * Shared German text-to-speech helper using the Web Speech API.
 * Explicitly selects a German voice (`de-DE` / `de-*`) so browsers do not
 * fall back to the default English system voice.
 */

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function pickGermanVoice(voices) {
  if (!Array.isArray(voices) || voices.length === 0) return null;

  const germanVoices = voices.filter((v) =>
    v.lang?.toLowerCase().replace('_', '-').startsWith('de')
  );
  if (germanVoices.length === 0) return null;

  // Prefer de-DE over other German locales, and avoid novelty voices if possible
  const deDE = germanVoices.filter(
    (v) => v.lang.toLowerCase().replace('_', '-') === 'de-de'
  );
  const candidates = deDE.length > 0 ? deDE : germanVoices;

  const preferred = candidates.find((v) =>
    /google deutsch|anna|petra|helena|markus|yannick|katrin|siri/i.test(v.name)
  );
  return preferred || candidates[0];
}

function cleanTextForSpeech(text) {
  return String(text || '')
    .replace(/\.\.\./g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function dispatchUtterance(text, voices) {
  const synth = window.speechSynthesis;
  synth.cancel();

  const utterance = new SpeechSynthesisUtterance(cleanTextForSpeech(text));
  const germanVoice = pickGermanVoice(voices);

  if (germanVoice) {
    utterance.voice = germanVoice;
    utterance.lang = germanVoice.lang;
  } else {
    utterance.lang = 'de-DE';
  }

  utterance.rate = 0.92;
  synth.speak(utterance);
}

export function speakGerman(text) {
  if (!isSpeechSupported() || !text) return;

  const synth = window.speechSynthesis;
  const voices = synth.getVoices();

  if (voices.length > 0) {
    dispatchUtterance(text, voices);
    return;
  }

  // Some browsers populate voices asynchronously on first use
  let handled = false;
  const onVoicesChanged = () => {
    if (handled) return;
    handled = true;
    synth.removeEventListener?.('voiceschanged', onVoicesChanged);
    dispatchUtterance(text, synth.getVoices());
  };

  synth.addEventListener?.('voiceschanged', onVoicesChanged);
  setTimeout(() => {
    if (!handled) {
      handled = true;
      synth.removeEventListener?.('voiceschanged', onVoicesChanged);
      dispatchUtterance(text, synth.getVoices());
    }
  }, 250);
}

import { Info } from 'lucide-react';
import { isSpeechSupported } from '../utils/speech.js';

export default function SpeechVoiceHint() {
  if (!isSpeechSupported()) return null;

  return (
    <p role="note" className="flex items-start gap-1.5 text-xs text-ink-muted">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
      <span>
        Audio uses voices provided by your browser or device. If German pronunciation is
        unavailable or sounds wrong, enable or download a German voice in your device&apos;s
        text-to-speech settings.
      </span>
    </p>
  );
}

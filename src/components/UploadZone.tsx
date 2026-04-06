'use client';

import { useState, useRef, useCallback } from 'react';
import { UploadStep } from '@/lib/types';

interface Props {
  onPhrasesGenerated: (phrases: string[]) => void;
}

const AUDIO_TYPES = ['.mp3', '.m4a', '.wav', '.webm'];
const VIDEO_TYPES = ['.mp4', '.mov'];
const TEXT_TYPES = ['.txt', '.vtt', '.srt', '.doc', '.docx'];
const ALL_ACCEPTED = [...AUDIO_TYPES, ...VIDEO_TYPES, ...TEXT_TYPES].join(',');

export default function UploadZone({ onPhrasesGenerated }: Props) {
  const [step, setStep] = useState<UploadStep>('idle');
  const [error, setError] = useState('');
  const [pasteText, setPasteText] = useState('');
  const [showPaste, setShowPaste] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const isAudioOrVideo = (name: string) => {
    const ext = '.' + name.split('.').pop()?.toLowerCase();
    return AUDIO_TYPES.includes(ext) || VIDEO_TYPES.includes(ext);
  };

  const isTextFile = (name: string) => {
    const ext = '.' + name.split('.').pop()?.toLowerCase();
    return TEXT_TYPES.includes(ext);
  };

  const processFile = useCallback(async (file: File) => {
    setError('');

    if (isAudioOrVideo(file.name)) {
      if (file.size > 25 * 1024 * 1024) {
        setError('Audio/video files must be under 25MB.');
        return;
      }
      setStep('uploading');
      try {
        // Step 1: Transcribe
        setStep('transcribing');
        const formData = new FormData();
        formData.append('file', file);
        const transcribeRes = await fetch('/api/transcribe', { method: 'POST', body: formData });
        if (!transcribeRes.ok) {
          const err = await transcribeRes.json();
          throw new Error(err.error || 'Transcription failed');
        }
        const { text } = await transcribeRes.json();

        // Step 2: Analyze
        await analyzeTranscript(text);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Processing failed');
        setStep('error');
      }
    } else if (isTextFile(file.name)) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Text files must be under 5MB.');
        return;
      }
      setStep('uploading');
      try {
        const text = await file.text();
        await analyzeTranscript(text);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Processing failed');
        setStep('error');
      }
    } else {
      setError('Unsupported file type. Please upload audio, video, or text files.');
    }
  }, []);

  const analyzeTranscript = async (text: string) => {
    setStep('analyzing');
    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ transcript: text }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Analysis failed');
    }
    const { phrases } = await res.json();
    if (!phrases || phrases.length < 24) {
      throw new Error('Could not extract enough phrases. Try a longer transcript.');
    }
    setStep('done');
    onPhrasesGenerated(phrases);
  };

  const handlePasteSubmit = async () => {
    if (pasteText.trim().length < 50) {
      setError('Please paste at least a few sentences of meeting text.');
      return;
    }
    setError('');
    try {
      await analyzeTranscript(pasteText);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Analysis failed');
      setStep('error');
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const stepLabel: Record<UploadStep, string> = {
    idle: '',
    uploading: 'Uploading file...',
    transcribing: 'Transcribing audio...',
    analyzing: "Analyzing your team's meeting habits...",
    done: 'Card generated!',
    error: 'Something went wrong.',
  };

  if (step !== 'idle' && step !== 'error') {
    return (
      <div className="w-full max-w-lg mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl border-2 border-violet-200 dark:border-violet-800 p-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            {step !== 'done' && (
              <div className="w-5 h-5 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
            )}
            {step === 'done' && <span className="text-xl">{'\u2705'}</span>}
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{stepLabel[step]}</span>
          </div>
          <div className="flex gap-1 justify-center">
            {(['uploading', 'transcribing', 'analyzing'] as UploadStep[]).map((s, i) => (
              <div
                key={s}
                className={`h-1.5 w-16 rounded-full transition-colors duration-500 ${
                  step === s ? 'bg-violet-500 animate-pulse' :
                  (['uploading', 'transcribing', 'analyzing'].indexOf(step) > i || step === 'done') ? 'bg-violet-500' :
                  'bg-gray-200 dark:bg-gray-700'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto px-4 space-y-3">
      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        onClick={() => fileRef.current?.click()}
        className={`
          relative border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all
          ${dragActive
            ? 'border-violet-500 bg-violet-50 dark:bg-violet-950/30'
            : 'border-gray-300 dark:border-gray-700 hover:border-violet-400 dark:hover:border-violet-600 bg-white dark:bg-gray-800'
          }
        `}
      >
        <input
          ref={fileRef}
          type="file"
          accept={ALL_ACCEPTED}
          onChange={handleFileChange}
          className="hidden"
        />
        <div className="text-3xl mb-2">{'\uD83D\uDCC1'}</div>
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Drop a meeting recording or transcript
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
          Audio (.mp3, .m4a, .wav, .webm) &middot; Video (.mp4, .mov) &middot; Text (.txt, .vtt, .srt)
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500">
          Audio/video up to 25MB &middot; Transcripts up to 5MB
        </p>
      </div>

      {/* Paste option */}
      <div className="text-center">
        <button
          onClick={() => setShowPaste(!showPaste)}
          className="text-xs text-violet-600 dark:text-violet-400 hover:underline font-medium"
        >
          {showPaste ? 'Hide paste option' : 'Or paste meeting text instead'}
        </button>
      </div>

      {showPaste && (
        <div className="space-y-2">
          <textarea
            value={pasteText}
            onChange={e => setPasteText(e.target.value)}
            placeholder="Paste your meeting transcript or notes here..."
            className="w-full h-32 p-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300 resize-none focus:outline-none focus:border-violet-500 dark:focus:border-violet-500 placeholder:text-gray-400"
          />
          <button
            onClick={handlePasteSubmit}
            disabled={pasteText.trim().length < 50}
            className="w-full py-2 rounded-full text-sm font-semibold bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Generate Custom Card
          </button>
        </div>
      )}

      {error && (
        <div className="text-center">
          <p className="text-sm text-red-500 dark:text-red-400">{error}</p>
          <button
            onClick={() => { setStep('idle'); setError(''); }}
            className="text-xs text-violet-600 dark:text-violet-400 hover:underline mt-1"
          >
            Try again
          </button>
        </div>
      )}

      {/* Privacy notice */}
      <p className="text-center text-[10px] text-gray-400 dark:text-gray-600 px-4">
        {'\uD83D\uDD12'} Your recordings are processed to extract phrases only. Audio is not stored after processing.
      </p>
    </div>
  );
}

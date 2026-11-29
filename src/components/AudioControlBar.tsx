import { useEffect, useState } from 'react';
import { Play, Square, Volume2, VolumeX, Gauge, Radio } from 'lucide-react';
import { audioEngine, type AudioState } from '../utils/audioEngine';

interface AudioControlBarProps {
  onPlayCurrent: () => void;
  currentLang: 'id-ID' | 'en-US';
  currentLabel: string;
}

export function AudioControlBar({ onPlayCurrent, currentLang, currentLabel }: AudioControlBarProps) {
  const [audio, setAudio] = useState<AudioState>(audioEngine.getState());

  useEffect(() => {
    return audioEngine.subscribe(setAudio);
  }, []);

  return (
    <div className="bg-[#EDE8DC] border-b border-[#2A241E]/30">
      <div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 text-xs text-[#44403C]">
          <Volume2 className="w-4 h-4 text-[#15803D] shrink-0" />
          <span className="font-bold text-[#1C1917] whitespace-nowrap shrink-0">
            Suara Pemandu
          </span>
          <span aria-hidden="true" className="text-[#A8A29E]">·</span>
          <span className="truncate">
            {audio.isSpeaking
              ? `Membacakan: ${audio.activeSpeechLabel}`
              : `${currentLabel} (${currentLang === 'en-US' ? 'English' : 'Indonesia'})`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onPlayCurrent();
            }}
            className="mc-btn mc-btn-emerald px-2.5 py-1 text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <Play className="w-3 h-3" />
            <span>Putar</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              audioEngine.stopSpeaking();
            }}
            disabled={!audio.isSpeaking}
            className="mc-btn mc-btn-redstone px-2.5 py-1 text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0 disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <Square className="w-3 h-3" />
            <span>Hentikan</span>
          </button>

          <button
            type="button"
            onClick={() => audioEngine.toggleAutoDubbing()}
            title="Toggle Dubbing Otomatis saat berpindah soal"
            className={`mc-btn px-2.5 py-1 text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0 ${
              audio.autoDubbing ? 'mc-btn-diamond' : 'mc-btn-stone'
            }`}
          >
            <Radio className="w-3 h-3" />
            <span>Otomatis: {audio.autoDubbing ? 'Nyala' : 'Mati'}</span>
          </button>

          <button
            type="button"
            onClick={() => audioEngine.toggleSpeed()}
            title="Ubah kecepatan suara pemandu"
            className="mc-btn mc-btn-stone px-2.5 py-1 text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <Gauge className="w-3 h-3" />
            <span>{audio.speed === 'normal' ? 'Normal' : 'Pelan'}</span>
          </button>

          <button
            type="button"
            onClick={() => audioEngine.toggleSfxMuted()}
            title="Aktifkan atau bisukan efek suara blok Minecraft"
            className={`mc-btn px-2.5 py-1 text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0 ${
              audio.sfxMuted ? 'mc-btn-stone' : 'mc-btn-oak'
            }`}
          >
            {audio.sfxMuted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
            <span>{audio.sfxMuted ? 'Efek Bisu' : 'Efek Suara'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

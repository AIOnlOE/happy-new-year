import { useState } from 'react';
import { Music, SlidersHorizontal, Volume2, VolumeX, AlertCircle, X } from 'lucide-react';
import { audioConfig } from '../data/audio';

interface MusicControlProps {
  isPlaying: boolean;
  isMutedByUser: boolean;
  isUnavailable: boolean;
  volume: number;
  onTogglePlay: () => void;
  onChangeVolume: (volume: number) => void;
}

export function MusicControl({
  isPlaying,
  isMutedByUser,
  isUnavailable,
  volume,
  onTogglePlay,
  onChangeVolume,
}: MusicControlProps) {
  const [showVolume, setShowVolume] = useState(false);
  const [dismissedNotice, setDismissedNotice] = useState(false);

  const buttonLabel = isUnavailable
    ? audioConfig.labels.unavailable
    : isPlaying
      ? audioConfig.labels.pause
      : audioConfig.labels.play;

  const shortText = isUnavailable
    ? 'Chưa có nhạc'
    : isPlaying
      ? 'Đang phát'
      : isMutedByUser
        ? 'Đã tắt'
        : 'Nhạc nền';

  return (
    <div
      data-no-firework="true"
      className="fixed right-3 top-3 z-40 flex flex-col items-end gap-2 sm:right-6 sm:top-5"
    >
      <div className="flex items-center gap-1.5 rounded-full border border-warmgold-200/15 bg-midnight-900/75 p-1 shadow-lg backdrop-blur-md">
        <button
          type="button"
          onClick={onTogglePlay}
          disabled={isUnavailable}
          aria-pressed={!isUnavailable ? isPlaying : undefined}
          aria-label={buttonLabel}
          title={buttonLabel}
          className={`inline-flex min-h-[38px] items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
            isUnavailable
              ? 'cursor-not-allowed text-ivory-200/45'
              : isPlaying
                ? 'bg-warmgold-300/15 text-warmgold-200 hover:bg-warmgold-300/25'
                : 'text-ivory-100/85 hover:bg-white/10 hover:text-ivory-50'
          }`}
        >
          {isUnavailable ? (
            <AlertCircle className="h-4 w-4 shrink-0 text-ivory-200/50" aria-hidden="true" />
          ) : isPlaying ? (
            <Volume2 className="h-4 w-4 shrink-0 text-warmgold-300" aria-hidden="true" />
          ) : isMutedByUser ? (
            <VolumeX className="h-4 w-4 shrink-0 text-softpink-300/80" aria-hidden="true" />
          ) : (
            <Music className="h-4 w-4 shrink-0 text-warmgold-300/85" aria-hidden="true" />
          )}

          <span>{shortText}</span>

          {isPlaying && (
            <span
              aria-hidden="true"
              className="flex items-end gap-[2px] h-3"
            >
              <span className="w-[2px] h-2 bg-warmgold-300 rounded-full animate-pulse" />
              <span className="w-[2px] h-3 bg-softpink-300 rounded-full animate-pulse" />
              <span className="w-[2px] h-1.5 bg-warmgold-300 rounded-full animate-pulse" />
            </span>
          )}
        </button>

        {!isUnavailable && (
          <button
            type="button"
            onClick={() => setShowVolume((prev) => !prev)}
            aria-expanded={showVolume}
            aria-label="Điều chỉnh âm lượng"
            title="Điều chỉnh âm lượng"
            className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full text-ivory-100/75 transition-colors hover:bg-white/10 hover:text-ivory-50"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {showVolume && !isUnavailable && (
        <div className="glass-panel flex items-center gap-3 rounded-2xl px-3.5 py-2.5 shadow-xl">
          <label
            htmlFor="music-volume-slider"
            className="text-xs text-ivory-100/80 whitespace-nowrap"
          >
            Âm lượng {Math.round(volume * 100)}%
          </label>
          <input
            id="music-volume-slider"
            type="range"
            min={0}
            max={100}
            value={Math.round(volume * 100)}
            onChange={(e) => onChangeVolume(Number(e.target.value) / 100)}
            aria-label={audioConfig.labels.volume}
            className="h-1.5 w-24 cursor-pointer accent-warmgold-300"
          />
        </div>
      )}

      {isUnavailable && !dismissedNotice && (
        <div
          role="status"
          className="glass-panel flex max-w-[260px] items-start gap-2 rounded-2xl px-3 py-2 text-xs text-ivory-100/80 shadow-lg"
        >
          <p className="leading-relaxed">{audioConfig.labels.unavailableHint}</p>
          <button
            type="button"
            onClick={() => setDismissedNotice(true)}
            aria-label="Đóng thông báo nhạc nền"
            className="rounded-full p-1 text-ivory-200/60 hover:bg-white/10 hover:text-ivory-50"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

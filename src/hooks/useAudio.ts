import { useCallback, useEffect, useRef, useState } from 'react';
import { audioConfig } from '../data/audio';

export type AudioStatus = 'idle' | 'playing' | 'paused' | 'unavailable';

export interface UseAudioResult {
  status: AudioStatus;
  isPlaying: boolean;
  isMutedByUser: boolean;
  isUnavailable: boolean;
  volume: number;
  setVolume: (nextVolume: number) => void;
  togglePlay: () => Promise<void>;
  startFromUserGesture: () => Promise<void>;
  setDucked: (ducked: boolean) => void;
}

function clampVolume(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function useAudio(): UseAudioResult {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);

  const userMutedRef = useRef<boolean>(false);
  const isDuckedRef = useRef<boolean>(false);
  const userVolumeRef = useRef<number>(clampVolume(audioConfig.defaultVolume));
  const unavailableRef = useRef<boolean>(false);

  const [status, setStatus] = useState<AudioStatus>('idle');
  const [isMutedByUser, setIsMutedByUser] = useState<boolean>(false);
  const [volume, setVolumeState] = useState<number>(
    clampVolume(audioConfig.defaultVolume),
  );

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const getEffectiveTargetVolume = useCallback(() => {
    const base = userVolumeRef.current;
    if (!isDuckedRef.current) return base;
    return Math.min(base, audioConfig.letterDuckVolume);
  }, []);

  const fadeVolumeTo = useCallback(
    (targetVolume: number, durationMs: number) => {
      const audio = audioRef.current;
      if (!audio) return;

      cancelFade();

      const clampedTarget = clampVolume(targetVolume);
      if (durationMs <= 0) {
        audio.volume = clampedTarget;
        return;
      }

      const startVolume = clampVolume(audio.volume);
      const startTime = performance.now();

      const step = (now: number) => {
        const currentAudio = audioRef.current;
        if (!currentAudio) {
          fadeRafRef.current = null;
          return;
        }
        const progress = Math.min(1, (now - startTime) / durationMs);
        // Ease-out cubic giúp âm lượng lên êm ái
        const eased = 1 - Math.pow(1 - progress, 3);
        currentAudio.volume = clampVolume(
          startVolume + (clampedTarget - startVolume) * eased,
        );

        if (progress < 1) {
          fadeRafRef.current = window.requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
        }
      };

      fadeRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade],
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') {
      unavailableRef.current = true;
      setStatus('unavailable');
      return undefined;
    }

    const audio = new Audio(audioConfig.src);
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = 0;
    audioRef.current = audio;

    const handleError = () => {
      cancelFade();
      unavailableRef.current = true;
      setStatus('unavailable');
    };

    const handleEnded = () => {
      // Dự phòng nếu loop bị trình duyệt bỏ qua
      if (!userMutedRef.current && !unavailableRef.current) {
        audio.currentTime = 0;
        void audio.play().catch(() => {});
      }
    };

    audio.addEventListener('error', handleError);
    audio.addEventListener('ended', handleEnded);

    return () => {
      cancelFade();
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
    };
  }, [cancelFade]);

  const playWithFade = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || unavailableRef.current) {
      setStatus('unavailable');
      return;
    }

    try {
      audio.volume = 0;
      await audio.play();
      if (unavailableRef.current) return;
      setStatus('playing');
      fadeVolumeTo(getEffectiveTargetVolume(), audioConfig.fadeInDurationMs);
    } catch (error) {
      const errName = error instanceof Error ? error.name : '';
      // NotSupportedError / MEDIA_ERR nghĩa là file thiếu, sai đường dẫn hoặc lỗi decode
      if (
        errName === 'NotSupportedError' ||
        audio.error !== null ||
        unavailableRef.current
      ) {
        unavailableRef.current = true;
        setStatus('unavailable');
      } else {
        // Trình duyệt chặn autoplay hoặc thao tác bị ngắt: giữ trạng thái tạm dừng an toàn
        setStatus((prev) => (prev === 'unavailable' ? 'unavailable' : 'paused'));
      }
    }
  }, [fadeVolumeTo, getEffectiveTargetVolume]);

  const startFromUserGesture = useCallback(async () => {
    if (unavailableRef.current) return;
    // Tôn trọng tuyệt đối lựa chọn tắt nhạc trước đó của người dùng
    if (userMutedRef.current) return;

    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) return;

    await playWithFade();
  }, [playWithFade]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || unavailableRef.current) {
      setStatus('unavailable');
      return;
    }

    if (!audio.paused) {
      cancelFade();
      audio.pause();
      userMutedRef.current = true;
      setIsMutedByUser(true);
      setStatus('paused');
      return;
    }

    userMutedRef.current = false;
    setIsMutedByUser(false);
    await playWithFade();
  }, [cancelFade, playWithFade]);

  const setVolume = useCallback(
    (nextVolume: number) => {
      const clamped = clampVolume(nextVolume);
      userVolumeRef.current = clamped;
      setVolumeState(clamped);

      const audio = audioRef.current;
      if (audio && !audio.paused && !userMutedRef.current && !unavailableRef.current) {
        cancelFade();
        audio.volume = isDuckedRef.current
          ? Math.min(clamped, audioConfig.letterDuckVolume)
          : clamped;
      }
    },
    [cancelFade],
  );

  const setDucked = useCallback(
    (ducked: boolean) => {
      isDuckedRef.current = ducked;
      const audio = audioRef.current;
      // Tuyệt đối không tự bật hoặc tăng âm lượng nếu nhạc đang tắt hoặc bị mute bởi người dùng
      if (!audio || audio.paused || userMutedRef.current || unavailableRef.current) {
        return;
      }
      fadeVolumeTo(getEffectiveTargetVolume(), audioConfig.fadeTransitionMs);
    },
    [fadeVolumeTo, getEffectiveTargetVolume],
  );

  return {
    status,
    isPlaying: status === 'playing',
    isMutedByUser,
    isUnavailable: status === 'unavailable',
    volume,
    setVolume,
    togglePlay,
    startFromUserGesture,
    setDucked,
  };
}

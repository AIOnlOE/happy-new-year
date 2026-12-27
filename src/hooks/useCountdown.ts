import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CountdownBreakdown,
  NEW_YEAR_2027_VN_MS,
  calculateCountdown,
} from '../utils/countdown';

export type DemoClockMode = 'real' | 'countdown-10s' | 'new-year';

export interface UseCountdownOptions {
  /** Bật chỉ khi URL có ?demo=true */
  isDemoEnabled: boolean;
  /** Thời điểm đích thực tế (mặc định là 2027-01-01 00:00:00+07:00) */
  realTargetMs?: number;
}

export interface UseCountdownResult {
  countdown: CountdownBreakdown;
  isNewYear: boolean;
  demoClockMode: DemoClockMode;
  setDemoClockMode: (mode: DemoClockMode) => void;
  startTenSecondDemo: () => void;
}

export function useCountdown({
  isDemoEnabled,
  realTargetMs = NEW_YEAR_2027_VN_MS,
}: UseCountdownOptions): UseCountdownResult {
  const [demoClockMode, setDemoClockModeState] = useState<DemoClockMode>('real');
  const demoTargetRef = useRef<number>(Date.now() + 10_000);

  const computeState = useCallback(
    (mode: DemoClockMode): CountdownBreakdown => {
      if (isDemoEnabled && mode === 'new-year') {
        return {
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          totalRemainingMs: 0,
          isReached: true,
        };
      }

      if (isDemoEnabled && mode === 'countdown-10s') {
        return calculateCountdown(Date.now(), demoTargetRef.current);
      }

      return calculateCountdown(Date.now(), realTargetMs);
    },
    [isDemoEnabled, realTargetMs],
  );

  const [countdown, setCountdown] = useState<CountdownBreakdown>(() =>
    computeState('real'),
  );

  const setDemoClockMode = useCallback(
    (mode: DemoClockMode) => {
      if (!isDemoEnabled) return;
      if (mode === 'countdown-10s') {
        demoTargetRef.current = Date.now() + 10_000;
      }
      setDemoClockModeState(mode);
      setCountdown(computeState(mode));
    },
    [computeState, isDemoEnabled],
  );

  const startTenSecondDemo = useCallback(() => {
    setDemoClockMode('countdown-10s');
  }, [setDemoClockMode]);

  useEffect(() => {
    const activeMode: DemoClockMode = isDemoEnabled ? demoClockMode : 'real';

    const sync = () => {
      setCountdown(computeState(activeMode));
    };

    sync();

    if (activeMode === 'new-year') {
      return undefined;
    }

    const intervalId = window.setInterval(sync, 250);
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        sync();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [computeState, demoClockMode, isDemoEnabled]);

  return {
    countdown,
    isNewYear: countdown.isReached,
    demoClockMode: isDemoEnabled ? demoClockMode : 'real',
    setDemoClockMode,
    startTenSecondDemo,
  };
}

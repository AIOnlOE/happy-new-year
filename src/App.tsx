import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CountdownScene } from './components/CountdownScene';
import { DemoToolbar } from './components/DemoToolbar';
import { IntroScene } from './components/IntroScene';
import { LetterScene } from './components/LetterScene';
import { MemoryGallery } from './components/MemoryGallery';
import { MusicControl } from './components/MusicControl';
import { NewYearScene } from './components/NewYearScene';
import { NightSkyBackground } from './components/NightSkyBackground';
import { SceneId, SceneNav } from './components/SceneNav';
import { SceneTransition } from './components/SceneTransition';
import { siteConfig } from './data/siteConfig';
import { useAudio } from './hooks/useAudio';
import { useCountdown } from './hooks/useCountdown';
import { useReducedMotion } from './hooks/useReducedMotion';

function detectDemoParam(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  const flag = params.get('demo');
  return flag === 'true' || flag === '1';
}

export function App() {
  const isDemoEnabled = useMemo(() => detectDemoParam(), []);
  const reducedMotion = useReducedMotion();

  const realTargetMs = useMemo(
    () => Date.parse(siteConfig.countdown.targetIso),
    [],
  );

  const {
    countdown,
    isNewYear,
    demoClockMode,
    setDemoClockMode,
    startTenSecondDemo,
  } = useCountdown({
    isDemoEnabled,
    realTargetMs,
  });

  const audio = useAudio();
  const { startFromUserGesture, setDucked } = audio;

  const [activeScene, setActiveScene] = useState<SceneId>('intro');
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const prevIsNewYearRef = useRef<boolean>(isNewYear);

  useEffect(() => {
    document.title = siteConfig.websiteTitle;
  }, []);

  // Tự động chuyển sang trạng thái năm mới đúng thời khắc 00:00:00 mà không cần refresh trang
  useEffect(() => {
    const wasNewYear = prevIsNewYearRef.current;
    prevIsNewYearRef.current = isNewYear;

    if (!wasNewYear && isNewYear && hasStarted) {
      if (activeScene === 'countdown' || activeScene === 'gallery') {
        setActiveScene('newyear');
      }
    }
  }, [activeScene, hasStarted, isNewYear]);

  const navigateTo = useCallback(
    (nextScene: SceneId) => {
      const canAccessCelebration = isNewYear || isDemoEnabled;
      if (
        !canAccessCelebration &&
        (nextScene === 'newyear' || nextScene === 'letter')
      ) {
        return;
      }

      setHasStarted(true);
      setActiveScene(nextScene);

      if (typeof window !== 'undefined') {
        window.scrollTo({
          top: 0,
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [isDemoEnabled, isNewYear, reducedMotion],
  );

  const handleStartJourney = useCallback(() => {
    void startFromUserGesture();
    setHasStarted(true);
    setActiveScene(isNewYear ? 'newyear' : 'countdown');
  }, [isNewYear, startFromUserGesture]);

  const handleReadingChange = useCallback(
    (isReading: boolean) => {
      setDucked(isReading);
    },
    [setDucked],
  );

  return (
    <div className="relative min-h-dvh w-full overflow-x-clip text-ivory-50">
      <NightSkyBackground />

      {isDemoEnabled && (
        <DemoToolbar
          activeScene={activeScene}
          demoClockMode={demoClockMode}
          onSelectScene={navigateTo}
          onSetDemoClockMode={setDemoClockMode}
          onStartTenSecondDemo={startTenSecondDemo}
        />
      )}

      <MusicControl
        isPlaying={audio.isPlaying}
        isMutedByUser={audio.isMutedByUser}
        isUnavailable={audio.isUnavailable}
        volume={audio.volume}
        onTogglePlay={() => void audio.togglePlay()}
        onChangeVolume={audio.setVolume}
      />

      <main className="relative z-20 flex min-h-dvh w-full flex-col justify-between">
        <div className="flex-1">
          <SceneTransition sceneKey={activeScene}>
            {activeScene === 'intro' && (
              <IntroScene
                onStart={handleStartJourney}
                isMusicUnavailable={audio.isUnavailable}
                isMutedByUser={audio.isMutedByUser}
              />
            )}

            {activeScene === 'countdown' && (
              <CountdownScene
                countdown={countdown}
                isNewYear={isNewYear}
                onGoToGallery={() => navigateTo('gallery')}
                onGoToNewYear={() => navigateTo('newyear')}
              />
            )}

            {activeScene === 'gallery' && (
              <MemoryGallery
                isNewYear={isNewYear}
                countdown={countdown}
                onBackToCountdown={() => navigateTo('countdown')}
                onGoToNewYear={() => navigateTo('newyear')}
              />
            )}

            {activeScene === 'newyear' && (
              <NewYearScene
                onOpenLetter={() => navigateTo('letter')}
                onViewGallery={() => navigateTo('gallery')}
              />
            )}

            {activeScene === 'letter' && (
              <LetterScene
                onReadingChange={handleReadingChange}
                onGoToFireworks={() => navigateTo('newyear')}
                onGoToGallery={() => navigateTo('gallery')}
              />
            )}
          </SceneTransition>
        </div>

        <footer
          data-no-firework="true"
          className={`relative z-20 px-4 text-center text-xs text-ivory-200/45 ${
            hasStarted ? 'pb-20 pt-2 sm:pb-24' : 'pb-6 pt-2'
          }`}
        >
          <p>{siteConfig.footer.note}</p>
          <p className="mt-0.5 text-[11px] text-ivory-200/35">
            {siteConfig.footer.signatureLine}
          </p>
        </footer>
      </main>

      {(hasStarted || isDemoEnabled) && (
        <SceneNav
          activeScene={activeScene}
          isNewYear={isNewYear}
          isDemoEnabled={isDemoEnabled}
          onSelectScene={navigateTo}
        />
      )}
    </div>
  );
}

export default App;

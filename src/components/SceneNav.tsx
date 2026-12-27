import { Clock, Home, Images, Lock, Mail, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export type SceneId = 'intro' | 'countdown' | 'gallery' | 'newyear' | 'letter';

interface SceneNavProps {
  activeScene: SceneId;
  isNewYear: boolean;
  isDemoEnabled: boolean;
  onSelectScene: (scene: SceneId) => void;
}

interface NavItem {
  id: SceneId;
  label: string;
  icon: typeof Home;
  locked: boolean;
}

export function SceneNav({
  activeScene,
  isNewYear,
  isDemoEnabled,
  onSelectScene,
}: SceneNavProps) {
  const showCountdownTab = !isNewYear || isDemoEnabled;
  const unlockCelebration = isNewYear || isDemoEnabled;

  const items: NavItem[] = [
    {
      id: 'intro',
      label: siteConfig.navLabels.intro,
      icon: Home,
      locked: false,
    },
    ...(showCountdownTab
      ? [
          {
            id: 'countdown' as const,
            label: siteConfig.navLabels.countdown,
            icon: Clock,
            locked: false,
          },
        ]
      : []),
    {
      id: 'gallery',
      label: siteConfig.navLabels.gallery,
      icon: Images,
      locked: false,
    },
    {
      id: 'newyear',
      label: siteConfig.navLabels.newyear,
      icon: Sparkles,
      locked: !unlockCelebration,
    },
    {
      id: 'letter',
      label: siteConfig.navLabels.letter,
      icon: Mail,
      locked: !unlockCelebration,
    },
  ];

  return (
    <nav
      data-no-firework="true"
      aria-label="Điều hướng các cảnh"
      className="fixed bottom-3 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 sm:bottom-5"
    >
      <ul className="glass-panel flex items-center justify-between gap-1 rounded-full p-1.5 shadow-2xl">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeScene === item.id;

          return (
            <li key={item.id} className="flex-1">
              <button
                type="button"
                disabled={item.locked}
                onClick={() => onSelectScene(item.id)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={
                  item.locked
                    ? `${item.label} (Mở khoá lúc 00:00 ngày 01/01/2027)`
                    : item.label
                }
                title={
                  item.locked
                    ? 'Mở khoá lúc 00:00 · 01/01/2027'
                    : item.label
                }
                className={`flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full px-2 py-1.5 text-[11px] font-medium transition-all sm:px-3 sm:text-xs ${
                  isActive
                    ? 'bg-warmgold-300/20 text-warmgold-200 ring-1 ring-warmgold-200/35'
                    : item.locked
                      ? 'cursor-not-allowed text-ivory-200/35'
                      : 'text-ivory-100/75 hover:bg-white/10 hover:text-ivory-50'
                }`}
              >
                {item.locked ? (
                  <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span
                  className={`truncate ${
                    isActive ? 'inline' : 'hidden sm:inline'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

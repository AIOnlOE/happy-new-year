import { useState } from 'react';
import { ChevronDown, ChevronUp, Eye, RotateCcw, Sparkles, Timer } from 'lucide-react';
import { DemoClockMode } from '../hooks/useCountdown';
import { SceneId } from './SceneNav';

interface DemoToolbarProps {
  activeScene: SceneId;
  demoClockMode: DemoClockMode;
  onSelectScene: (scene: SceneId) => void;
  onSetDemoClockMode: (mode: DemoClockMode) => void;
  onStartTenSecondDemo: () => void;
}

const DEMO_SCENES: Array<{ id: SceneId; label: string }> = [
  { id: 'intro', label: '1. Mở đầu' },
  { id: 'countdown', label: '2. Đếm ngược' },
  { id: 'gallery', label: '3. Kỷ niệm' },
  { id: 'newyear', label: '4. Pháo hoa' },
  { id: 'letter', label: '5. Bức thư' },
];

export function DemoToolbar({
  activeScene,
  demoClockMode,
  onSelectScene,
  onSetDemoClockMode,
  onStartTenSecondDemo,
}: DemoToolbarProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      data-no-firework="true"
      aria-label="Bảng điều khiển chế độ demo"
      className={`fixed left-3 top-3 z-50 sm:left-6 sm:top-5 ${
        expanded ? 'right-3 sm:right-auto sm:max-w-md' : 'max-w-[140px] sm:max-w-md'
      }`}
    >
      <div className="glass-panel overflow-hidden rounded-2xl border border-softpink-300/30 shadow-2xl">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label={expanded ? 'Thu gọn bảng điều khiển demo' : 'Mở bảng điều khiển demo'}
          className="flex min-h-[38px] w-full items-center justify-between gap-2 px-3 py-1.5 text-left text-xs font-medium text-softpink-200 hover:bg-white/5"
        >
          <span className="inline-flex items-center gap-1.5" aria-hidden="true">
            <Eye className="h-3.5 w-3.5 text-warmgold-300" />
            <span className="sm:hidden">Demo</span>
            <span className="hidden sm:inline">CHẾ ĐỘ DEMO</span>
          </span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>

        {expanded && (
          <div className="border-t border-white/10 p-3 text-xs">
            <p className="mb-2 text-[11px] leading-relaxed text-ivory-200/70">
              Đang bật qua <code>?demo=true</code>. Mốc giao thừa thật không bị thay đổi.
            </p>

            {/* Điều khiển trạng thái đồng hồ */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onSetDemoClockMode('real');
                  onSelectScene('countdown');
                }}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-medium transition-colors ${
                  demoClockMode === 'real'
                    ? 'bg-warmgold-300/25 text-warmgold-200 ring-1 ring-warmgold-200/40'
                    : 'bg-white/5 text-ivory-100/80 hover:bg-white/10'
                }`}
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Giờ thật 2027</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onStartTenSecondDemo();
                  onSelectScene('countdown');
                }}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-medium transition-colors ${
                  demoClockMode === 'countdown-10s'
                    ? 'bg-warmgold-300/25 text-warmgold-200 ring-1 ring-warmgold-200/40'
                    : 'bg-white/5 text-ivory-100/80 hover:bg-white/10'
                }`}
              >
                <Timer className="h-3 w-3" aria-hidden="true" />
                <span>Thử đếm 10s</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onSetDemoClockMode('new-year');
                  onSelectScene('newyear');
                }}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-medium transition-colors ${
                  demoClockMode === 'new-year'
                    ? 'bg-softpink-300/25 text-softpink-200 ring-1 ring-softpink-300/45'
                    : 'bg-white/5 text-ivory-100/80 hover:bg-white/10'
                }`}
              >
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>Giao thừa 2027</span>
              </button>
            </div>

            {/* Chuyển nhanh 5 cảnh */}
            <div className="mt-2.5 flex flex-wrap gap-1 border-t border-white/10 pt-2.5">
              {DEMO_SCENES.map((scene) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => onSelectScene(scene.id)}
                  className={`rounded-md px-2 py-1 text-[11px] transition-colors ${
                    activeScene === scene.id
                      ? 'bg-white/20 font-medium text-ivory-50'
                      : 'bg-white/5 text-ivory-200/75 hover:bg-white/10 hover:text-ivory-50'
                  }`}
                >
                  {scene.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

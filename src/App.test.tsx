// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MotionGlobalConfig } from 'framer-motion';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { letterConfig } from './data/letter';
import { photos } from './data/photos';
import { isValidSpecialLinkUrl } from './data/siteConfig';

MotionGlobalConfig.skipAnimations = true;

class MockAudio {
  static instances: MockAudio[] = [];
  src: string;
  loop = false;
  preload = 'auto';
  volume = 1;
  paused = true;
  currentTime = 0;
  error: MediaError | null = null;
  playMock = vi.fn(() => {
    this.paused = false;
    return Promise.resolve();
  });
  pauseMock = vi.fn(() => {
    this.paused = true;
  });
  private listeners: Record<string, Array<() => void>> = {};

  constructor(src = '') {
    this.src = src;
    MockAudio.instances.push(this);
  }

  play() {
    return this.playMock();
  }

  pause() {
    this.pauseMock();
  }

  load() {}

  removeAttribute(attr: string) {
    if (attr === 'src') this.src = '';
  }

  addEventListener(event: string, cb: () => void) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(cb);
  }

  removeEventListener(event: string, cb: () => void) {
    if (!this.listeners[event]) return;
    this.listeners[event] = this.listeners[event].filter((fn) => fn !== cb);
  }

  emit(event: string) {
    (this.listeners[event] || []).forEach((cb) => cb());
  }
}

function setupMatchMedia(reducedMotion = false) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion') ? reducedMotion : false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

function setupCanvasMock() {
  const ctxMock = {
    setTransform: vi.fn(),
    clearRect: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
    createRadialGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    globalAlpha: 1,
    globalCompositeOperation: 'source-over',
  };

  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
    () => ctxMock as unknown as CanvasRenderingContext2D,
  );
  return ctxMock;
}

describe('specialLink validation', () => {
  it('accepts valid https/http/internal URLs and rejects empty or unsafe ones', () => {
    expect(isValidSpecialLinkUrl('')).toBe(false);
    expect(isValidSpecialLinkUrl('   ')).toBe(false);
    expect(isValidSpecialLinkUrl('javascript:alert(1)')).toBe(false);
    expect(isValidSpecialLinkUrl('//evil.example.com')).toBe(false);
    expect(isValidSpecialLinkUrl('/special')).toBe(true);
    expect(isValidSpecialLinkUrl('https://example.com/gift')).toBe(true);
  });
});

describe('Đêm giao thừa dành cho em — end-to-end UI flow', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    MockAudio.instances = [];
    vi.stubGlobal('Audio', MockAudio);
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    setupMatchMedia(false);
    setupCanvasMock();
    window.history.replaceState({}, '', '/');
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('follows pre-midnight journey, handles missing audio & image safely, supports Lightbox, and auto-transitions at 00:00', async () => {
    vi.setSystemTime(new Date('2026-12-31T23:59:55+07:00'));

    render(<App />);

    // Scene 1: Intro, no demo toolbar, no autoplay
    expect(screen.getByRole('heading', { name: /Đêm giao thừa dành cho em/i })).toBeTruthy();
    expect(screen.queryByText(/CHẾ ĐỘ DEMO/i)).toBeNull();
    expect(MockAudio.instances).toHaveLength(1);
    expect(MockAudio.instances[0].src).toBe('/assets/audio/music.mp3');
    expect(MockAudio.instances[0].playMock).not.toHaveBeenCalled();

    // Start journey -> transitions to Countdown and triggers audio gesture
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu hành trình/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Đếm ngược tới năm mới 2027/i })).toBeTruthy();
    });
    expect(MockAudio.instances[0].playMock).toHaveBeenCalledTimes(1);

    // Simulate missing audio file error -> MusicControl marks unavailable without crashing
    act(() => {
      MockAudio.instances[0].emit('error');
    });
    expect(screen.getByText(/Chưa có nhạc/i)).toBeTruthy();

    // Go to Memory Gallery while waiting
    fireEvent.click(screen.getByRole('button', { name: /Ngắm lại kỷ niệm trong lúc chờ/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Kỷ niệm của chúng ta/i })).toBeTruthy();
    });

    // New Year & Letter tabs remain locked before midnight
    const letterNav = screen.getByRole('button', { name: /Bức thư \(Mở khoá lúc 00:00/i });
    expect((letterNav as HTMLButtonElement).disabled).toBe(true);

    // Simulate broken/missing photo -> renders safe placeholder
    const firstImg = screen.getByAltText(photos[0].alt);
    fireEvent.error(firstImg);
    expect(screen.getByText(/Khung ảnh đang chờ kỷ niệm thật/i)).toBeTruthy();

    // Open Lightbox, navigate with ArrowRight, close with Escape
    fireEvent.click(screen.getByRole('button', { name: new RegExp(photos[0].caption) }));
    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeTruthy();
    });
    expect(screen.getByText(new RegExp(`1 / ${photos.length}`))).toBeTruthy();

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(screen.getByText(new RegExp(`2 / ${photos.length}`))).toBeTruthy();

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    // Advance system clock past 2027-01-01 00:00:00+07:00 -> automatic transition to Happy New Year
    vi.setSystemTime(new Date('2027-01-01T00:00:01+07:00'));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Chúc mừng năm mới/i })).toBeTruthy();
    });
  });

  it('skips countdown cleanly when opened after 2027-01-01 00:00:00 Asia/Ho_Chi_Minh', async () => {
    vi.setSystemTime(new Date('2027-01-01T02:15:00+07:00'));

    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu hành trình/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Chúc mừng năm mới/i })).toBeTruthy();
    });
    expect(screen.queryByRole('timer')).toBeNull();
  });

  it('respects user music mute and never auto-resumes when reading or closing letter', async () => {
    vi.setSystemTime(new Date('2027-01-01T01:00:00+07:00'));
    render(<App />);

    // Start journey (plays once)
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu hành trình/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Chúc mừng năm mới/i })).toBeTruthy();
    });
    expect(MockAudio.instances[0].playMock).toHaveBeenCalledTimes(1);

    // User mutes music manually
    fireEvent.click(screen.getByRole('button', { name: /Tắt nhạc nền/i }));
    await waitFor(() => {
      expect(MockAudio.instances[0].pauseMock).toHaveBeenCalledTimes(1);
    });
    expect(MockAudio.instances[0].paused).toBe(true);

    // Open Letter scene, open envelope, close envelope -> audio remains paused
    fireEvent.click(screen.getByRole('button', { name: /Mở bức thư anh gửi em/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Mở phong thư/i })).toBeTruthy();
    });

    fireEvent.click(screen.getByRole('button', { name: /Mở phong thư/i }));
    await waitFor(
      () => {
        expect(screen.getByText(letterConfig.closing)).toBeTruthy();
      },
      { timeout: 2000 },
    );

    fireEvent.click(screen.getByRole('button', { name: /Gấp lại phong thư/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Mở phong thư/i })).toBeTruthy();
    });
    expect(MockAudio.instances[0].playMock).toHaveBeenCalledTimes(1);
    expect(MockAudio.instances[0].paused).toBe(true);
  });

  it('supports Demo mode (?demo=true) 10s countdown auto-transition, interactive fireworks, and real-time restore', async () => {
    vi.setSystemTime(new Date('2026-12-28T10:00:00+07:00'));
    window.history.replaceState({}, '', '/?demo=true');

    render(<App />);

    // Expand Demo Toolbar
    fireEvent.click(screen.getByRole('button', { name: /Mở bảng điều khiển demo/i }));

    // Start 10s demo countdown
    fireEvent.click(screen.getByRole('button', { name: /Thử đếm 10s/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Đếm ngược tới năm mới 2027/i })).toBeTruthy();
    });

    // Advance system Date by 11 seconds -> auto transitions to Happy New Year on next 250ms tick
    vi.setSystemTime(Date.now() + 11_000);
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Chúc mừng năm mới/i })).toBeTruthy();
    });

    // Pointerdown on sky works without errors; specialLink hidden when url is empty
    const skySection = screen.getByRole('heading', { name: /Chúc mừng năm mới/i }).closest('section')!;
    fireEvent.pointerDown(skySection, { clientX: 240, clientY: 160, button: 0, pointerType: 'touch' });
    expect(screen.queryByRole('link', { name: /Một điều đặc biệt dành cho em/i })).toBeNull();

    // Switching back to real clock restores real 2027 countdown cleanly
    fireEvent.click(screen.getByRole('button', { name: /Giờ thật 2027/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Đếm ngược tới năm mới 2027/i })).toBeTruthy();
    });
  });

  it('respects prefers-reduced-motion cleanly across scenes', async () => {
    setupMatchMedia(true);
    vi.setSystemTime(new Date('2027-01-01T00:05:00+07:00'));

    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu hành trình/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Chúc mừng năm mới/i })).toBeTruthy();
    });
  });
});

export interface AudioConfig {
  /** Nguồn nhạc nền duy nhất theo yêu cầu: đặt file MP3 tại public/assets/audio/music.mp3 */
  src: string;
  /** Tên hiển thị nhẹ nhàng trên trình điều khiển nhạc */
  trackTitle: string;
  /** Âm lượng mặc định (0.20 - 0.30) */
  defaultVolume: number;
  /** Âm lượng dịu xuống khi người nhận đang đọc thư */
  letterDuckVolume: number;
  /** Thời gian fade-in khi bắt đầu phát (ms) */
  fadeInDurationMs: number;
  /** Thời gian chuyển mức âm lượng êm dịu (ms) */
  fadeTransitionMs: number;
  labels: {
    play: string;
    pause: string;
    ready: string;
    unavailable: string;
    unavailableHint: string;
    volume: string;
  };
}

export const audioConfig: AudioConfig = {
  src: '/assets/audio/music.mp3',
  trackTitle: 'Nhạc nền đêm giao thừa',
  defaultVolume: 0.25,
  letterDuckVolume: 0.14,
  fadeInDurationMs: 1600,
  fadeTransitionMs: 550,
  labels: {
    play: 'Bật nhạc nền',
    pause: 'Tắt nhạc nền',
    ready: 'Sẵn sàng phát khi bắt đầu',
    unavailable: 'Chưa có nhạc nền',
    unavailableHint:
      'Chưa tìm thấy hoặc không phát được file /assets/audio/music.mp3. Các cảnh khác vẫn hoạt động bình thường.',
    volume: 'Âm lượng nhạc nền',
  },
};

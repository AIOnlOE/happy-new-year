/**
 * Mốc giao thừa 2027 chuẩn theo múi giờ Việt Nam (Asia/Ho_Chi_Minh, UTC+7).
 * Giá trị Date.parse('2027-01-01T00:00:00+07:00') luôn cố định theo UTC epoch,
 * đảm bảo người xem ở bất kỳ múi giờ nào cũng đếm ngược đúng tới 00:00 giờ Việt Nam.
 */
export const NEW_YEAR_2027_VN_ISO = '2027-01-01T00:00:00+07:00';
export const NEW_YEAR_2027_VN_MS = Date.parse(NEW_YEAR_2027_VN_ISO);

export interface CountdownBreakdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalRemainingMs: number;
  isReached: boolean;
}

/**
 * Tính phần thời gian còn lại từ `nowMs` đến `targetMs`.
 * Không bao giờ trả về số âm.
 */
export function calculateCountdown(
  nowMs: number,
  targetMs: number = NEW_YEAR_2027_VN_MS,
): CountdownBreakdown {
  const remainingMs = Math.max(0, targetMs - nowMs);

  if (remainingMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalRemainingMs: 0,
      isReached: true,
    };
  }

  // Dùng Math.ceil cho tổng giây còn lại để không hiển thị 00:00:00 sớm 1 giây trước thời điểm thật.
  const totalSeconds = Math.ceil(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalRemainingMs: remainingMs,
    isReached: false,
  };
}

export function padTwoDigits(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}

export function formatVietnamTarget(targetMs: number = NEW_YEAR_2027_VN_MS): string {
  return new Intl.DateTimeFormat('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date(targetMs));
}

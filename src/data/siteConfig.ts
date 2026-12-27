export interface SpecialLinkConfig {
  label: string;
  /** Để trống ('') nếu chưa dùng. Chỉ hiển thị nút khi có URL http/https hoặc đường dẫn nội bộ hợp lệ. */
  url: string;
  description?: string;
}

export interface SiteConfig {
  /** Tên hoặc biệt danh người nhận (hiển thị xuyên suốt website và bức thư) */
  recipientName: string;
  /** Tên hoặc cách xưng hô của người gửi */
  senderName: string;
  /** Tiêu đề tab trình duyệt */
  websiteTitle: string;
  countdown: {
    /** Mốc 00:00:00 ngày 01/01/2027 theo múi giờ Việt Nam (Asia/Ho_Chi_Minh, UTC+7) — KHÔNG đổi sang giờ local */
    targetIso: string;
    timezone: string;
    timezoneLabel: string;
    targetDisplayText: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    waitingMemoryButton: string;
    lockedHint: string;
    postMidnightBanner: string;
    postMidnightButton: string;
  };
  intro: {
    eyebrow: string;
    title: string;
    lead: string;
    message: string;
    startButton: string;
    audioHint: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    continueToFireworksButton: string;
    backToCountdownButton: string;
    missingPhotoLabel: string;
    missingPhotoHint: string;
  };
  newYear: {
    eyebrow: string;
    year: string;
    headlinePrefix: string;
    wish: string;
    tapHint: string;
    openLetterButton: string;
    viewGalleryButton: string;
  };
  specialLink: SpecialLinkConfig;
  navLabels: {
    intro: string;
    countdown: string;
    gallery: string;
    newyear: string;
    letter: string;
  };
  footer: {
    note: string;
    signatureLine: string;
  };
}

export const siteConfig: SiteConfig = {
  recipientName: 'Em yêu',
  senderName: 'Anh',
  websiteTitle: 'Đêm giao thừa dành cho em · 2027',
  countdown: {
    targetIso: '2027-01-01T00:00:00+07:00',
    timezone: 'Asia/Ho_Chi_Minh',
    timezoneLabel: 'Giờ Việt Nam (Asia/Ho_Chi_Minh)',
    targetDisplayText: '00:00:00 · 01/01/2027',
    eyebrow: 'Khoảnh khắc chuyển giao',
    title: 'Đếm ngược tới năm mới 2027',
    subtitle:
      'Dù năm cũ đã đi qua thật nhanh, anh vẫn muốn cùng em giữ trọn từng giây phút trước thềm năm mới.',
    waitingMemoryButton: 'Ngắm lại kỷ niệm trong lúc chờ',
    lockedHint:
      'Bầu trời pháo hoa và bức thư cuối sẽ mở ra đúng khoảnh khắc 00:00 · 01/01/2027.',
    postMidnightBanner:
      'Khoảnh khắc giao thừa 2027 đã đến — chúc mừng năm mới!',
    postMidnightButton: 'Ngắm pháo hoa năm mới',
  },
  intro: {
    eyebrow: 'Đêm 31 tháng 12',
    title: 'Đêm giao thừa dành cho em',
    lead: 'Có một đêm đặc biệt, anh muốn dành riêng cho em…',
    message:
      'Giữa những ánh đèn cuối năm, anh gom lại một vài khung hình đáng nhớ, một bầu trời pháo hoa nhỏ và đôi lời anh muốn gửi đến em trước khi năm 2027 bắt đầu.',
    startButton: 'Bắt đầu hành trình',
    audioHint: 'Nhạc nền sẽ nhẹ nhàng vang lên khi em bắt đầu hành trình.',
  },
  gallery: {
    eyebrow: 'Những mảnh ghép ký ức',
    title: 'Kỷ niệm của chúng ta',
    subtitle:
      'Mỗi tấm ảnh nhỏ là một khoảnh khắc bình dị nhưng trở nên ấm áp hơn rất nhiều vì có em ở đó.',
    continueToFireworksButton: 'Đến bầu trời pháo hoa 2027',
    backToCountdownButton: 'Quay lại đồng hồ đếm ngược',
    missingPhotoLabel: 'Khung ảnh đang chờ kỷ niệm thật',
    missingPhotoHint:
      'Thêm file ảnh vào public/assets/photos/ để hiển thị kỷ niệm của hai bạn.',
  },
  newYear: {
    eyebrow: 'Happy New Year',
    year: '2027',
    headlinePrefix: 'Chúc mừng năm mới,',
    wish:
      'Cảm ơn em đã đồng hành cùng anh qua mọi ngày nắng đẹp lẫn những buổi chiều nhiều gió. Chúc em một năm 2027 thật bình yên, luôn rạng rỡ theo cách riêng của mình, và mong rằng trong những chương mới phía trước vẫn luôn có hai đứa mình.',
    tapHint: 'Chạm hoặc click bất kỳ khoảng trời nào để bắn pháo hoa',
    openLetterButton: 'Mở bức thư anh gửi em',
    viewGalleryButton: 'Ngắm lại kỷ niệm',
  },
  specialLink: {
    label: 'Một điều đặc biệt dành cho em',
    url: '',
    description: '',
  },
  navLabels: {
    intro: 'Mở đầu',
    countdown: 'Đếm ngược',
    gallery: 'Kỷ niệm',
    newyear: 'Pháo hoa',
    letter: 'Bức thư',
  },
  footer: {
    note: 'Đêm giao thừa dành cho em · 2027',
    signatureLine: 'Viết và gửi riêng cho em.',
  },
};

/**
 * Kiểm tra đường dẫn cá nhân hoá có hợp lệ để hiển thị nút hay không.
 * Chỉ chấp nhận đường dẫn nội bộ ('/') hoặc http(s):// — từ chối javascript:, data:, khoảng trắng rỗng.
 */
export function isValidSpecialLinkUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

// Nội dung tĩnh của trang Tết dành cho Thu Phương.

/** 00:00 ngày 01/01/2027 giờ Việt Nam (UTC+7). */
export const NEW_YEAR_AT = Date.UTC(2026, 11, 31, 17, 0, 0);

export type Scene = 'home' | 'count' | 'photos' | 'fire' | 'letter';

export const NAV_ITEMS: { scene: Scene; label: string; icon: string }[] = [
  { scene: 'home', label: 'Trang chủ', icon: 'home' },
  { scene: 'count', label: 'Đếm ngược', icon: 'clock' },
  { scene: 'photos', label: 'Ảnh xinh', icon: 'image' },
  { scene: 'fire', label: 'Pháo hoa', icon: 'sparkle' },
  { scene: 'letter', label: 'Thư nè', icon: 'mail' },
];

export interface Photo {
  src: string;
  alt: string;
  caption: string;
  note: string;
  tilt: number;
}

export const PHOTOS: Photo[] = [
  {
    src: '/assets/photos/1792333692754_2079411400958404155_6695953289154564364_e561c35f0bed62ab6f34401ea654bba8.jpg',
    alt: 'Thu Phương đeo kính ngồi ghế ô tô, sticker đùi gà pixel',
    caption: 'Đeo kính, thắt dây an toàn, kèm đùi gà',
    note: 'Có cả dấu giận đỏ trên đầu. Ai chọc Phương vậy, khai mau để tớ xử lý.',
    tilt: -2.4,
  },
  {
    src: '/assets/photos/1792333718099_2079411400958404155_6695953289154564364_b7545302a311cd7ba721aec6dd876ca4.jpg',
    alt: 'Thu Phương với filter lấp lánh và mũi chó',
    caption: 'Filter lấp lánh, mũi chó, điểm 10 dễ thương',
    note: 'Tấm này đăng story là reach tăng vọt, tớ làm marketing nên tớ biết.',
    tilt: 1.9,
  },
  {
    src: '/assets/photos/1792333745172_2079411400958404155_6695953289154564364_7ddb9679374faf4f337979d2e405d1dd.jpg',
    alt: 'Ảnh ghép 3 khung Thu Phương với thỏ bông',
    caption: 'Ghép 3 khung, thêm thỏ bông, xinh gấp ba',
    note: 'Ba khung ba biểu cảm, khung nào cũng hợp avatar. Kế toán tương lai mà photogenic vậy đó.',
    tilt: -1.4,
  },
  {
    src: '/assets/photos/1792333769088_2079411400958404155_6695953289154564364_0642a9efb10a2ac5eed7b1fe5f4eb95c.jpg',
    alt: 'Thu Phương đội mũ lưỡi trai sáng màu, chu môi',
    caption: 'Đội mũ, chu môi, chuẩn bị đi chơi Tết',
    note: 'Biểu cảm này mà không được lì xì thêm là hơi vô lý nha.',
    tilt: 2.3,
  },
];

export const WISHES: string[] = [
  'Năm mới tiền vào như nước, deadline tự né Phương ra',
  'Sổ cái 2027 của Phương: toàn ghi có niềm vui, không ghi nợ buồn',
  'Chúc Phương ăn bánh chưng không ngán, nhận lì xì mỏi tay',
  'Reach niềm vui 100%, CTR nụ cười cực cao, conversion hạnh phúc tuyệt đối',
  'Năm mới học kế toán nhẹ nhàng, cân đối mọi thứ trừ cân nặng sau Tết',
  'Chúc Phương luôn có người nhớ sinh nhật 24/04 của mình',
  'Pháo hoa nổ giòn, vận may nổ theo, Phương chỉ việc cười',
  'Một năm mới xinh hơn filter, vui hơn story, giàu hơn ví sau Tết',
];

export const CHIBI_LINES: string[] = [
  'Tết tới rồi Phương ơi!',
  'Lì xì đi nào, chibi chờ nè!',
  'Ăn bánh chưng chưa đó?',
  'Sổ cái hôm nay cân chưa?',
  'Bấm nữa đi, chibi thích lắm!',
  'Năm mới xinh xỉu luôn á',
  'Đi hái lộc đầu năm thôi',
  'Ôm cái nào',
];

export const TERMINAL_LINES: string[] = [
  '$ npm run chuc-tet --for="Thu Phuong"',
  'ok - build pháo hoa thành công',
  'ok - deploy lì xì lên production',
  '> console.log("Chúc mừng năm mới, Phương!")',
  'ok - campaign "Tết này có Phương" đang chạy...',
];

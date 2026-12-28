// ============================================================
// FILE: src/data/content.ts — NỘI DUNG CHỮ/ẢNH/QUẺ (sửa chữ vào đây)
// - Caption ảnh: PHOTOS. Quẻ lì xì: FORTUNES. Thoại chibi: CHIBI_LINES.
// - Mốc giao thừa: NEW_YEAR_AT. Menu đáy: NAV_ITEMS.
// ============================================================
// Nội dung tĩnh của trang Tết dành cho Thu Phương.

/** 00:00 ngày 01/01/2027 giờ Việt Nam (UTC+7). */
export const NEW_YEAR_AT = Date.UTC(2026, 11, 31, 17, 0, 0);

// 5 cảnh của trang: trang chủ / đếm ngược / ảnh / pháo hoa / thư.
export type Scene = 'home' | 'count' | 'photos' | 'fire' | 'letter';

// Thanh điều hướng đáy màn hình: tên cảnh + chữ hiện + icon.
export const NAV_ITEMS: { scene: Scene; label: string; icon: string }[] = [
  { scene: 'home', label: 'Trang chủ', icon: 'home' },
  { scene: 'count', label: 'Đếm ngược', icon: 'clock' },
  { scene: 'photos', label: 'Ảnh xinh', icon: 'image' },
  { scene: 'fire', label: 'Pháo hoa', icon: 'sparkle' },
  { scene: 'letter', label: 'Thư nè', icon: 'mail' },
];

// Một tấm ảnh: đường dẫn, mô tả, caption, ghi chú khi xem lớn, độ nghiêng.
export interface Photo {
  src: string;
  alt: string;
  caption: string;
  note: string;
  tilt: number;
}

// 4 ảnh thật của Phương (file ở public/assets/photos). Sửa caption/note tại đây.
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

// Lời chúc dự phòng của bao lì xì (quẻ chính nằm ở FORTUNES dưới).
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

// Một quẻ: tên quẻ, lời chúc, điểm may mắn, dòng ghi sổ, sticker.
export interface Fortune {
  title: string;
  wish: string;
  points: number;
  ledger: string;
  sticker: string;
}

/** Quẻ rút lì xì đầu năm: lời chúc Tết, điểm may mắn và một dòng ghi sổ nhẹ. */
export const FORTUNES: Fortune[] = [
  {
    title: 'Quẻ Hoa Đào',
    wish: 'Năm mới của Phương nở rộ như hoa đào, đi đâu cũng có người thương và chuyện vui tìm tới.',
    points: 88,
    ledger: 'Ghi có: 88 điểm may mắn, kết chuyển thẳng vào tim',
    sticker: 'dao',
  },
  {
    title: 'Quẻ Bánh Chưng',
    wish: 'Chúc Phương ăn Tết thật ngon, ngủ thật sâu, nhận lì xì mỏi tay mà vẫn xinh tươi.',
    points: 79,
    ledger: 'Ghi có: bánh ngon và giấc ngủ đủ, ghi nợ: deadline tự né ra',
    sticker: 'banh',
  },
  {
    title: 'Quẻ Cam Ngọt',
    wish: 'Một năm ngọt lành đang chờ Phương: học nhẹ đầu, thi nhẹ vía, cười nhiều hơn năm cũ.',
    points: 92,
    ledger: 'Ghi có: 92 điểm ngọt ngào, cân đối không cần điều chỉnh',
    sticker: 'cam',
  },
  {
    title: 'Quẻ Lộc Thơm',
    wish: 'Lộc đầu năm gõ cửa nhà Phương, mang theo tiền vào như nước và tin vui nối tiếp nhau.',
    points: 86,
    ledger: 'Ghi có: lộc thơm nguyên năm, tồn quỹ niềm vui tăng đều',
    sticker: 'dua',
  },
  {
    title: 'Quẻ Lân May',
    wish: 'Tiếng trống lân mở đường cho Phương: việc khó tự nhẹ đi, người tốt tự tìm tới.',
    points: 96,
    ledger: 'Ghi có: 96 điểm may mắn, sổ cái hôm nay dư niềm vui',
    sticker: 'lan',
  },
  {
    title: 'Quẻ Pháo Hoa',
    wish: 'Năm mới của Phương sáng như pháo hoa giao thừa, chụp tấm nào cũng xinh, đăng story nào cũng cháy.',
    points: 90,
    ledger: 'Ghi có: reach niềm vui 100%, CTR nụ cười cực cao',
    sticker: 'phaohoa',
  },
  {
    title: 'Quẻ Pháo Hồng',
    wish: 'Chúc Phương xua hết buồn vu vơ, giữ lại toàn điều đỏ thắm và những cái ôm thật ấm.',
    points: 84,
    ledger: 'Ghi nợ: buồn vu vơ, kết chuyển sang thùng rác không thương tiếc',
    sticker: 'phao',
  },
  {
    title: 'Quẻ Lì Xì Đỏ',
    wish: 'Quẻ đẹp nhất thuộc về Phương: tiền vào đầy ví, điểm số đầy sổ, hạnh phúc đầy tim.',
    points: 99,
    ledger: 'Ghi có: 99 điểm may mắn, chốt sổ năm mới bằng hai chữ DƯ VUI',
    sticker: 'lixi',
  },
];

// Câu thoại chibi nói khi bấm vào; thêm câu thì thêm dòng vào đây.
export const CHIBI_LINES: string[] = [
  'Tết tới rồi Phương ơi!',
  'Lì xì đi nào, chibi chờ nè!',
  'Ăn bánh chưng chưa đó?',
  'Sổ cái hôm nay cân chưa?',
  'Bấm nữa đi, chibi thích lắm!',
  'Năm mới xinh xỉu luôn á',
  'Đi hái lộc đầu năm thôi',
  'Ôm cái nào',
  'Chọn một bao lì xì đi Phương!',
  'Quẻ này ghi sổ luôn nè!',
];

// Dòng chữ terminal tự gõ ở trang chủ.
export const TERMINAL_LINES: string[] = [
  '$ npm run chuc-tet --for="Thu Phuong"',
  'ok - build pháo hoa thành công',
  'ok - deploy lì xì lên production',
  '> console.log("Chúc mừng năm mới, Phương!")',
  'ok - campaign "Tết này có Phương" đang chạy...',
];

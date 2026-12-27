export type PhotoOrientation = 'portrait' | 'landscape' | 'square';

export interface PhotoItem {
  id: string;
  /** Đường dẫn ảnh trong public/assets/photos/, ví dụ: '/assets/photos/photo-01.jpg' */
  src: string;
  /** Mô tả ngắn cho trình đọc màn hình (accessibility) */
  alt: string;
  /** Dòng chú thích in dưới khung ảnh Polaroid */
  caption: string;
  /** Ngày tháng hoặc mốc thời gian (tuỳ chọn) */
  date?: string;
  /** Ghi chú kỷ niệm hiển thị thêm khi mở lớn trong Lightbox (tuỳ chọn) */
  note?: string;
  /** Tỉ lệ gợi ý để khung Polaroid bố cục tự nhiên: portrait (dọc), landscape (ngang), square (vuông) */
  orientation: PhotoOrientation;
  /** Độ nghiêng nhẹ của tấm Polaroid (từ -4 đến 4 độ) */
  tiltDeg?: number;
}

/**
 * Danh sách ảnh kỷ niệm thật của hai bạn.
 * Hãy đặt file ảnh thật vào thư mục `public/assets/photos/` với tên tương ứng
 * (hoặc cập nhật `src`, `caption`, `date`, `orientation` tại đây).
 */
export const photos: PhotoItem[] = [
  {
    id: 'memory-01',
    src: '/assets/photos/photo-01.jpg',
    alt: 'Khoảnh khắc đầu tiên của hai đứa bên nhau',
    caption: 'Buổi chiều đầu tiên mình ngồi cạnh nhau thật lâu',
    date: 'Mùa xuân · Kỷ niệm 01',
    note: 'Lúc đó trời hơi se lạnh, nhưng câu chuyện của mình thì cứ nối dài mãi.',
    orientation: 'portrait',
    tiltDeg: -2.4,
  },
  {
    id: 'memory-02',
    src: '/assets/photos/photo-02.jpg',
    alt: 'Chuyến đi chung ngập tràn nắng vàng',
    caption: 'Một ngày nắng đẹp và nụ cười anh nhớ mãi',
    date: 'Mùa hạ · Kỷ niệm 02',
    note: 'Bức ảnh không cần căn chỉnh cầu kỳ, vì chỉ cần có em là khung hình đã đủ rực rỡ.',
    orientation: 'landscape',
    tiltDeg: 1.9,
  },
  {
    id: 'memory-03',
    src: '/assets/photos/photo-03.jpg',
    alt: 'Khoảnh khắc bình yên bên tách cà phê cuối tuần',
    caption: 'Cuối tuần bình yên không vội vã',
    date: 'Mùa thu · Kỷ niệm 03',
    note: 'Có những ngày không cần đi đâu xa, chỉ ngồi cùng em thôi cũng thấy nhẹ lòng.',
    orientation: 'square',
    tiltDeg: -1.4,
  },
  {
    id: 'memory-04',
    src: '/assets/photos/photo-04.jpg',
    alt: 'Buổi tối dạo phố dưới ánh đèn vàng',
    caption: 'Phố lên đèn và bước chân chung một nhịp',
    date: 'Tháng 10 · Kỷ niệm 04',
    note: 'Ánh đèn đường hôm ấy phản chiếu trong mắt em đẹp hơn bất kỳ khung cảnh nào.',
    orientation: 'portrait',
    tiltDeg: 2.3,
  },
  {
    id: 'memory-05',
    src: '/assets/photos/photo-05.jpg',
    alt: 'Bữa tối ấm áp những ngày cuối năm',
    caption: 'Góc nhỏ ấm áp những ngày gió về',
    date: 'Tháng 11 · Kỷ niệm 05',
    note: 'Cảm ơn em vì luôn kiên nhẫn lắng nghe những câu chuyện vụn vặt mỗi ngày.',
    orientation: 'landscape',
    tiltDeg: -2.1,
  },
  {
    id: 'memory-06',
    src: '/assets/photos/photo-06.jpg',
    alt: 'Tấm ảnh gần nhất trước thềm năm mới 2027',
    caption: 'Khép lại năm cũ để mở ra 2027 cùng em',
    date: 'Tháng 12 · Kỷ niệm 06',
    note: 'Và còn thật nhiều trang ảnh trống phía trước chờ hai đứa mình viết tiếp trong năm mới.',
    orientation: 'square',
    tiltDeg: 1.6,
  },
];

import { siteConfig } from './siteConfig';

export interface LetterConfig {
  eyebrow: string;
  envelopeHint: string;
  openEnvelopeLabel: string;
  closeLetterLabel: string;
  recipientName: string;
  senderName: string;
  opening: string;
  paragraphs: string[];
  closing: string;
  signature: string;
  postscript?: string;
}

export const letterConfig: LetterConfig = {
  eyebrow: 'Phong thư cuối đêm giao thừa',
  envelopeHint: 'Anh còn một điều muốn nói với em…',
  openEnvelopeLabel: 'Mở phong thư',
  closeLetterLabel: 'Gấp lại phong thư',
  recipientName: siteConfig.recipientName,
  senderName: siteConfig.senderName,
  opening: `${siteConfig.recipientName} thương mến,`,
  paragraphs: [
    'Vậy là thêm một năm nữa khép lại. Khi kim đồng hồ bước qua khoảnh khắc giao thừa, điều anh muốn làm đầu tiên không phải là ước cho mình thật nhiều điều lớn lao, mà là cảm ơn em vì đã xuất hiện và ở lại thật dịu dàng trong cuộc sống của anh.',
    'Có những ngày bận rộn đến mức cả hai chỉ kịp hỏi thăm nhau vài dòng ngắn ngủi, cũng có những lúc giận hờn vu vơ rồi lại tự mỉm cười làm hòa. Nhưng sau tất cả, sự hiện diện của em luôn là nơi khiến anh thấy bình yên nhất khi nghĩ về.',
    'Bước sang năm 2027, anh chúc em luôn giữ được đôi mắt sáng, sức khỏe dồi dào và những ngày thức dậy với thật nhiều niềm vui nhỏ bé. Nếu có lúc nào ngoài kia hơi mệt mỏi, hãy nhớ rằng bên cạnh em vẫn luôn có anh sẵn sàng lắng nghe.',
    'Hy vọng rằng không chỉ giao thừa năm nay, mà nhiều mùa pháo hoa nữa về sau, anh vẫn được gọi tên em và cùng em đi qua từng ngày bình dị như thế.',
  ],
  closing: 'Chúc mừng năm mới 2027, cô gái anh thương.',
  signature: `Thương em rất nhiều,\n${siteConfig.senderName}`,
  postscript: 'P.S. Nhấn quay lại bất cứ lúc nào nếu em muốn xem lại ảnh kỷ niệm hoặc bắn thêm pháo hoa nhé.',
};

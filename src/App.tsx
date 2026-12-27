import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
const TARGET = Date.UTC(2026, 11, 31, 17, 0, 0);
const DEMO = new URLSearchParams(location.search).get('demo') === 'true';
const PHOTOS = [
 { src: '/assets/photos/1792333692754_2079411400958404155_6695953289154564364_e561c35f0bed62ab6f34401ea654bba8.jpg', alt: 'Thu Phương đeo kính ngồi ghế ô tô, sticker đùi gà pixel', cap: 'Đeo kính, thắt dây an toàn, kèm đùi gà', note: 'Có cả dấu giận đỏ trên đầu. Ai chọc Phương vậy, khai mau để tớ xử lý.', tilt: -2.4 },
 { src: '/assets/photos/1792333718099_2079411400958404155_6695953289154564364_b7545302a311cd7ba721aec6dd876ca4.jpg', alt: 'Thu Phương với filter lấp lánh và mũi chó', cap: 'Filter lấp lánh, mũi chó, điểm 10 dễ thương', note: 'Tấm này đăng story là reach tăng vọt, tớ làm marketing nên tớ biết.', tilt: 1.9 },
 { src: '/assets/photos/1792333745172_2079411400958404155_6695953289154564364_7ddb9679374faf4f337979d2e405d1dd.jpg', alt: 'Ảnh ghép 3 khung Thu Phương với thỏ bông', cap: 'Ghép 3 khung, thêm thỏ bông, xinh gấp ba', note: 'Ba khung ba biểu cảm, khung nào cũng hợp avatar. Kế toán tương lai mà photogenic vậy đó.', tilt: -1.4 },
 { src: '/assets/photos/1792333769088_2079411400958404155_6695953289154564364_0642a9efb10a2ac5eed7b1fe5f4eb95c.jpg', alt: 'Thu Phương đội mũ lưỡi trai sáng màu, chu môi', cap: 'Đội mũ, chu môi, chuẩn bị đi chơi Tết', note: 'Biểu cảm này mà không được lì xì thêm là hơi vô lý nha.', tilt: 2.3 },
];
const WISHES = ['Năm mới tiền vào như nước, deadline tự né Phương ra','Sổ cái 2027 của Phương: toàn ghi có niềm vui, không ghi nợ buồn','Chúc Phương ăn bánh chưng không ngán, nhận lì xì mỏi tay','Reach niềm vui 100%, CTR nụ cười cực cao, conversion hạnh phúc tuyệt đối','Năm mới học kế toán nhẹ nhàng, cân đối mọi thứ trừ cân nặng sau Tết','Chúc Phương luôn có người nhớ sinh nhật 24/04 của mình','Pháo hoa nổ giòn, vận may nổ theo, Phương chỉ việc cười','Một năm mới xinh hơn filter, vui hơn story, giàu hơn ví sau Tết'];
const CHIBI_LINES = ['Tết tới rồi Phương ơi!','Lì xì đi nào, chibi chờ nè!','Ăn bánh chưng chưa đó?','Sổ cái hôm nay cân chưa?','Bấm nữa đi, chibi thích lắm!','Năm mới xinh xỉu luôn á','Đi hái lộc đầu năm thôi','Ôm cái nào'];
const TERM_LINES = ['$ npm run chuc-tet --for="Thu Phuong"','ok - build pháo hoa thành công','ok - deploy lì xì lên production','> console.log("Chúc mừng năm mới, Phương!")','ok - campaign "Tết này có Phương" đang chạy...'];
type Scene = 'home' | 'count' | 'photos' | 'fire' | 'letter';
const NAV: [Scene, string, string][] = [['home','Trang chủ','home'],['count','Đếm ngược','clock'],['photos','Ảnh xinh','image'],['fire','Pháo hoa','sparkle'],['letter','Thư nè','mail']];
const ICON_PATHS: Record<string, string[]> = {
 home: ['M3 10.5 12 3l9 7.5','M5 9.5V21h14V9.5','M9.5 21v-6h5v6'],
 clock: ['M12 7v5l3 2'],
 image: ['M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z','M3 16l5-5 4 4 3-3 6 6'],
 sparkle: ['M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1'],
 mail: ['M3 6h18v12H3z','M3 7l9 6 9-6'],
 music: ['M9 18V6l10-2v11'],
 pause: ['M8.5 5v14M15.5 5v14'],
 heart: ['M12 20.3S4 15.5 4 9.9A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.9c0 5.6-8 10.4-8 10.4z'],
 cake: ['M4 21h16','M5 21v-5h14v5','M5 16c2.3 1.6 4.7-1.6 7 0s4.7-1.6 7 0','M12 12V9'],
 book: ['M6 3h13v18H6z','M6 3v18','M10 8h5M10 12h5'],
 check: ['M4.5 12.5l5 5L19.5 7'],
};
function Icon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
 return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`${className} shrink-0`} aria-hidden>
 {name === 'clock' && <circle cx="12" cy="12" r="8.5" />}
 {name === 'image' && <circle cx="8.5" cy="10" r="1.6" />}
 {name === 'sparkle' && <circle cx="12" cy="12" r="2.2" />}
 {name === 'music' && <><circle cx="6.5" cy="18" r="2.5" /><circle cx="16.5" cy="15" r="2.5" /></>}
 {name === 'cake' && <circle cx="12" cy="6.5" r="1.6" />}
 {(ICON_PATHS[name] || []).map(d => <path key={d} d={d} />)}
 </svg>);
}
const HeartIcon = ({ className = 'h-6 w-6' }: { className?: string }) => (<svg viewBox="0 0 24 24" className={className} aria-hidden><path d="M12 20.3S4 15.5 4 9.9A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.9c0 5.6-8 10.4-8 10.4z" fill="#fb7185" stroke="#e11d48" strokeWidth="1.4" strokeLinejoin="round" /></svg>);
function Flower({ petal, edge, className = 'h-10 w-10' }: { petal: string; edge: string; className?: string }) {
 return (<svg viewBox="0 0 48 48" className={className} aria-hidden>
 {[0,72,144,216,288].map(a => <ellipse key={a} cx="24" cy="14.5" rx="6.5" ry="9.5" fill={petal} stroke={edge} strokeWidth="1.6" transform={`rotate(${a} 24 24)`} />)}
 <circle cx="24" cy="24" r="4" fill="#f59e0b" stroke="#b45309" strokeWidth="1.4" /></svg>);
}
function TetIcon({ k, className = 'h-10 w-10' }: { k: string; className?: string }) {
 if (k === 'mai') return <Flower petal="#fde047" edge="#f59e0b" className={className} />;
 if (k === 'dao') return <Flower petal="#fbcfe8" edge="#ec4899" className={className} />;
 return (<svg viewBox="0 0 48 48" className={className} aria-hidden strokeLinecap="round" strokeLinejoin="round">
 {k === 'lantern' && <><path d="M24 3v5" stroke="#f59e0b" strokeWidth="2" /><rect x="17" y="8" width="14" height="4" rx="1.5" fill="#f59e0b" /><ellipse cx="24" cy="24" rx="13" ry="12" fill="#dc2626" stroke="#f59e0b" strokeWidth="1.8" /><path d="M17 13c-3 7-3 15 0 22M31 13c3 7 3 15 0 22M24 12v24" fill="none" stroke="#fbbf24" strokeWidth="1.4" /><rect x="17" y="36" width="14" height="4" rx="1.5" fill="#f59e0b" /><path d="M20 40v5M24 40v6M28 40v5" stroke="#f59e0b" strokeWidth="1.8" /></>}
 {k === 'banh' && <><rect x="9" y="11" width="30" height="30" rx="3" fill="#16a34a" stroke="#14532d" strokeWidth="1.8" /><path d="M9 20h30M9 32h30M18 11v30M30 11v30" stroke="#fef3c7" strokeWidth="2" /><rect x="19.5" y="21.5" width="9" height="9" fill="#22c55e" stroke="#fef3c7" strokeWidth="1.4" /></>}
 {k === 'lixi' && <><rect x="14" y="5" width="20" height="38" rx="3" fill="#dc2626" stroke="#f59e0b" strokeWidth="1.8" /><path d="M14 12l10 7 10-7" fill="none" stroke="#fbbf24" strokeWidth="1.8" /><circle cx="24" cy="27" r="7" fill="#fbbf24" stroke="#b45309" strokeWidth="1.4" /><text x="24" y="31.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991b1b">福</text></>}
 {k === 'phao' && <><path d="M24 6c1-3 4-4 6-3" fill="none" stroke="#a16207" strokeWidth="1.8" /><path d="M33 2v4M37 4l-3 2M30 1l1 4" stroke="#f59e0b" strokeWidth="1.8" /><rect x="17" y="9" width="14" height="32" rx="2.5" fill="#dc2626" stroke="#991b1b" strokeWidth="1.8" /><path d="M17 17h14M17 33h14" stroke="#fbbf24" strokeWidth="3" /><circle cx="24" cy="25" r="3.4" fill="#fbbf24" /></>}
 {k === 'lan' && <><circle cx="13" cy="14" r="6" fill="#dc2626" stroke="#f59e0b" strokeWidth="1.6" /><circle cx="35" cy="14" r="6" fill="#dc2626" stroke="#f59e0b" strokeWidth="1.6" /><circle cx="24" cy="25" r="15" fill="#f59e0b" stroke="#dc2626" strokeWidth="1.8" /><circle cx="18" cy="22" r="3.6" fill="#fff" /><circle cx="30" cy="22" r="3.6" fill="#fff" /><circle cx="18" cy="22" r="1.7" fill="#1c1917" /><circle cx="30" cy="22" r="1.7" fill="#1c1917" /><ellipse cx="24" cy="29" rx="4" ry="3" fill="#dc2626" /><path d="M16 35c3 3 13 3 16 0" fill="none" stroke="#fff7ed" strokeWidth="2.4" /><path d="M24 10v-3" stroke="#dc2626" strokeWidth="2.4" /></>}
 {k === 'cam' && <><path d="M24 13c0-4 2-7 5-8" fill="none" stroke="#65a30d" strokeWidth="2" /><ellipse cx="31" cy="9" rx="7" ry="3.6" fill="#22c55e" stroke="#15803d" strokeWidth="1.4" transform="rotate(-24 31 9)" /><circle cx="24" cy="29" r="15" fill="#f97316" stroke="#c2410c" strokeWidth="1.8" /><circle cx="18" cy="24" r="1.3" fill="#fdba74" /><circle cx="27" cy="33" r="1.3" fill="#fdba74" /><circle cx="31" cy="25" r="1.3" fill="#fdba74" /></>}
 {k === 'dua' && <><path d="M5 15a19 19 0 0 0 38 0z" fill="#ef4444" stroke="#16a34a" strokeWidth="4" /><path d="M10 17a15 15 0 0 0 28 0" fill="none" stroke="#fef3c7" strokeWidth="2" /><circle cx="17" cy="24" r="1.4" fill="#1c1917" /><circle cx="24" cy="28" r="1.4" fill="#1c1917" /><circle cx="31" cy="24" r="1.4" fill="#1c1917" /></>}
 {k === 'phaohoa' && <><g stroke="#f59e0b" strokeWidth="2.2"><path d="M24 5v9M24 34v9M5 24h9M34 24h9M11 11l6 6M31 31l6 6M37 11l-6 6M17 31l-6 6" /></g><circle cx="24" cy="24" r="4.5" fill="#f472b6" stroke="#db2777" strokeWidth="1.6" /><circle cx="24" cy="5" r="2.2" fill="#fde047" /><circle cx="43" cy="24" r="2.2" fill="#fde047" /><circle cx="5" cy="24" r="2.2" fill="#fde047" /><circle cx="24" cy="43" r="2.2" fill="#fde047" /></>}
 </svg>);
}
const Petal = ({ size, color }: { size: number; color: string }) => (<svg viewBox="0 0 24 24" width={size} height={size} aria-hidden><path d="M12 2.5C7.5 7 5.5 12 12 21.5 18.5 12 16.5 7 12 2.5z" fill={color} opacity=".9" /><path d="M12 5v14" stroke="#fff" strokeOpacity=".45" strokeWidth="1.2" strokeLinecap="round" /></svg>);
const DragonCloud = () => (<svg viewBox="0 0 150 62" className="w-28 sm:w-36" aria-hidden fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M6 48a10 8 0 0 1 18-4 12 9 0 0 1 20 4" stroke="#fde68a" strokeWidth="2.4" /><path d="M18 34c14-16 26 8 42-4s30-10 42 2" stroke="#f59e0b" strokeWidth="7" /><path d="M18 34c14-16 26 8 42-4s30-10 42 2" stroke="#dc2626" strokeWidth="2.2" strokeDasharray="1 9" /><circle cx="112" cy="29" r="12" fill="#dc2626" stroke="#f59e0b" strokeWidth="2" /><path d="M106 19l-5-9M114 18l2-10" stroke="#fbbf24" strokeWidth="2.6" /><circle cx="116" cy="26" r="3.4" fill="#fff" /><circle cx="117" cy="26" r="1.6" fill="#1c1917" /><path d="M122 33c5 1 9-1 12-4M122 36c4 3 9 3 13 0" stroke="#fde68a" strokeWidth="2" /><circle cx="126" cy="31" r="1.6" fill="#fbbf24" /><path d="M96 44a9 7 0 0 1 16-3 11 8 0 0 1 18 3" stroke="#fde68a" strokeWidth="2.4" /></svg>);
function useNow(step = 1000) { const [now, setNow] = useState(Date.now()); useEffect(() => { const id = setInterval(() => setNow(Date.now()), step); return () => clearInterval(id); }, [step]); return now; }
const pad = (n: number) => String(Math.max(0, n)).padStart(2, '0');
function parts(ms: number) { const s = Math.max(0, Math.floor(ms / 1000)); return { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 }; }
const TARGET = Date.UTC(2026, 11, 31, 17, 0, 0);
const DEMO = new URLSearchParams(location.search).get('demo') === 'true';
const PHOTOS = [
 { src: '/assets/photos/1792333692754_2079411400958404155_6695953289154564364_e561c35f0bed62ab6f34401ea654bba8.jpg', alt: 'Thu Phương đeo kính ngồi ghế ô tô, sticker đùi gà pixel', cap: 'Đeo kính, thắt dây an toàn, kèm đùi gà', note: 'Có cả dấu giận đỏ trên đầu. Ai chọc Phương vậy, khai mau để tớ xử lý.', tilt: -2.4 },
 { src: '/assets/photos/1792333718099_2079411400958404155_6695953289154564364_b7545302a311cd7ba721aec6dd876ca4.jpg', alt: 'Thu Phương với filter lấp lánh và mũi chó', cap: 'Filter lấp lánh, mũi chó, điểm 10 dễ thương', note: 'Tấm này đăng story là reach tăng vọt, tớ làm marketing nên tớ biết.', tilt: 1.9 },
 { src: '/assets/photos/1792333745172_2079411400958404155_6695953289154564364_7ddb9679374faf4f337979d2e405d1dd.jpg', alt: 'Ảnh ghép 3 khung Thu Phương với thỏ bông', cap: 'Ghép 3 khung, thêm thỏ bông, xinh gấp ba', note: 'Ba khung ba biểu cảm, khung nào cũng hợp avatar. Kế toán tương lai mà photogenic vậy đó.', tilt: -1.4 },
 { src: '/assets/photos/1792333769088_2079411400958404155_6695953289154564364_0642a9efb10a2ac5eed7b1fe5f4eb95c.jpg', alt: 'Thu Phương đội mũ lưỡi trai sáng màu, chu môi', cap: 'Đội mũ, chu môi, chuẩn bị đi chơi Tết', note: 'Biểu cảm này mà không được lì xì thêm là hơi vô lý nha.', tilt: 2.3 },
];
const WISHES = ['Năm mới tiền vào như nước, deadline tự né Phương ra','Sổ cái 2027 của Phương: toàn ghi có niềm vui, không ghi nợ buồn','Chúc Phương ăn bánh chưng không ngán, nhận lì xì mỏi tay','Reach niềm vui 100%, CTR nụ cười cực cao, conversion hạnh phúc tuyệt đối','Năm mới học kế toán nhẹ nhàng, cân đối mọi thứ trừ cân nặng sau Tết','Chúc Phương luôn có người nhớ sinh nhật 24/04 của mình','Pháo hoa nổ giòn, vận may nổ theo, Phương chỉ việc cười','Một năm mới xinh hơn filter, vui hơn story, giàu hơn ví sau Tết'];
const CHIBI_LINES = ['Tết tới rồi Phương ơi!','Lì xì đi nào, chibi chờ nè!','Ăn bánh chưng chưa đó?','Sổ cái hôm nay cân chưa?','Bấm nữa đi, chibi thích lắm!','Năm mới xinh xỉu luôn á','Đi hái lộc đầu năm thôi','Ôm cái nào'];
const TERM_LINES = ['$ npm run chuc-tet --for="Thu Phuong"','ok - build pháo hoa thành công','ok - deploy lì xì lên production','> console.log("Chúc mừng năm mới, Phương!")','ok - campaign "Tết này có Phương" đang chạy...'];
type Scene = 'home' | 'count' | 'photos' | 'fire' | 'letter';
const NAV: [Scene, string, string][] = [['home','Trang chủ','home'],['count','Đếm ngược','clock'],['photos','Ảnh xinh','image'],['fire','Pháo hoa','sparkle'],['letter','Thư nè','mail']];
const ICON_PATHS: Record<string, string[]> = {
 home: ['M3 10.5 12 3l9 7.5','M5 9.5V21h14V9.5','M9.5 21v-6h5v6'],
 clock: ['M12 7v5l3 2'],
 image: ['M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z','M3 16l5-5 4 4 3-3 6 6'],
 sparkle: ['M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1'],
 mail: ['M3 6h18v12H3z','M3 7l9 6 9-6'],
 music: ['M9 18V6l10-2v11'],
 pause: ['M8.5 5v14M15.5 5v14'],
const TARGET = Date.UTC(2026, 11, 31, 17, 0, 0);
const DEMO = new URLSearchParams(location.search).get('demo') === 'true';
const PHOTOS = [
 { src: '/assets/photos/1792333692754_2079411400958404155_6695953289154564364_e561c35f0bed62ab6f34401ea654bba8.jpg', alt: 'Thu Phương đeo kính ngồi ghế ô tô, sticker đùi gà pixel', cap: 'Đeo kính, thắt dây an toàn, kèm đùi gà', note: 'Có cả dấu giận đỏ trên đầu. Ai chọc Phương vậy, khai mau để tớ xử lý.', tilt: -2.4 },
 { src: '/assets/photos/1792333718099_2079411400958404155_6695953289154564364_b7545302a311cd7ba721aec6dd876ca4.jpg', alt: 'Thu Phương với filter lấp lánh và mũi chó', cap: 'Filter lấp lánh, mũi chó, điểm 10 dễ thương', note: 'Tấm này đăng story là reach tăng vọt, tớ làm marketing nên tớ biết.', tilt: 1.9 },
 { src: '/assets/photos/1792333745172_2079411400958404155_6695953289154564364_7ddb9679374faf4f337979d2e405d1dd.jpg', alt: 'Ảnh ghép 3 khung Thu Phương với thỏ bông', cap: 'Ghép 3 khung, thêm thỏ bông, xinh gấp ba', note: 'Ba khung ba biểu cảm, khung nào cũng hợp avatar. Kế toán tương lai mà photogenic vậy đó.', tilt: -1.4 },
 { src: '/assets/photos/1792333769088_2079411400958404155_6695953289154564364_0642a9efb10a2ac5eed7b1fe5f4eb95c.jpg', alt: 'Thu Phương đội mũ lưỡi trai sáng màu, chu môi', cap: 'Đội mũ, chu môi, chuẩn bị đi chơi Tết', note: 'Biểu cảm này mà không được lì xì thêm là hơi vô lý nha.', tilt: 2.3 },
];
const WISHES = ['Năm mới tiền vào như nước, deadline tự né Phương ra','Sổ cái 2027 của Phương: toàn ghi có niềm vui, không ghi nợ buồn','Chúc Phương ăn bánh chưng không ngán, nhận lì xì mỏi tay','Reach niềm vui 100%, CTR nụ cười cực cao, conversion hạnh phúc tuyệt đối','Năm mới học kế toán nhẹ nhàng, cân đối mọi thứ trừ cân nặng sau Tết','Chúc Phương luôn có người nhớ sinh nhật 24/04 của mình','Pháo hoa nổ giòn, vận may nổ theo, Phương chỉ việc cười','Một năm mới xinh hơn filter, vui hơn story, giàu hơn ví sau Tết'];
const CHIBI_LINES = ['Tết tới rồi Phương ơi!','Lì xì đi nào, chibi chờ nè!','Ăn bánh chưng chưa đó?','Sổ cái hôm nay cân chưa?','Bấm nữa đi, chibi thích lắm!','Năm mới xinh xỉu luôn á','Đi hái lộc đầu năm thôi','Ôm cái nào'];
const TERM_LINES = ['$ npm run chuc-tet --for="Thu Phuong"','ok - build pháo hoa thành công','ok - deploy lì xì lên production','> console.log("Chúc mừng năm mới, Phương!")','ok - campaign "Tết này có Phương" đang chạy...'];
type Scene = 'home' | 'count' | 'photos' | 'fire' | 'letter';
const NAV: [Scene, string, string][] = [['home','Trang chủ','home'],['count','Đếm ngược','clock'],['photos','Ảnh xinh','image'],['fire','Pháo hoa','sparkle'],['letter','Thư nè','mail']];
const ICON_PATHS: Record<string, string[]> = {
 home: ['M3 10.5 12 3l9 7.5','M5 9.5V21h14V9.5','M9.5 21v-6h5v6'],
 clock: ['M12 7v5l3 2'],
 image: ['M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z','M3 16l5-5 4 4 3-3 6 6'],
 sparkle: ['M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1'],
 mail: ['M3 6h18v12H3z','M3 7l9 6 9-6'],
 music: ['M9 18V6l10-2v11'],
 pause: ['M8.5 5v14M15.5 5v14'],
 heart: ['M12 20.3S4 15.5 4 9.9A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.9c0 5.6-8 10.4-8 10.4z'],
 cake: ['M4 21h16','M5 21v-5h14v5','M5 16c2.3 1.6 4.7-1.6 7 0s4.7-1.6 7 0','M12 12V9'],
 book: ['M6 3h13v18H6z','M6 3v18','M10 8h5M10 12h5'],
 check: ['M4.5 12.5l5 5L19.5 7'],
};
function Icon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
 return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`${className} shrink-0`} aria-hidden>
 {name === 'clock' && <circle cx="12" cy="12" r="8.5" />}
 {name === 'image' && <circle cx="8.5" cy="10" r="1.6" />}
 {name === 'sparkle' && <circle cx="12" cy="12" r="2.2" />}
 {name === 'music' && <><circle cx="6.5" cy="18" r="2.5" /><circle cx="16.5" cy="15" r="2.5" /></>}
 {name === 'cake' && <circle cx="12" cy="6.5" r="1.6" />}
 {(ICON_PATHS[name] || []).map(d => <path key={d} d={d} />)}
 </svg>);
}
const HeartIcon = ({ className = 'h-6 w-6' }: { className?: string }) => (<svg viewBox="0 0 24 24" className={className} aria-hidden><path d="M12 20.3S4 15.5 4 9.9A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.9c0 5.6-8 10.4-8 10.4z" fill="#fb7185" stroke="#e11d48" strokeWidth="1.4" strokeLinejoin="round" /></svg>);
function TetIcon({ k, className = 'h-10 w-10' }: { k: string; className?: string }) {
 const key = k === 'mai' ? 'dao' : k === 'lantern' ? 'lixi' : k;
 return <img src={`/assets/stickers/${key}.webp`} alt="" aria-hidden draggable={false} className={`${className} object-contain`} />;
}
const Petal = ({ size, color }: { size: number; color: string }) => (<svg viewBox="0 0 24 24" width={size} height={size} aria-hidden><path d="M12 2.5C7.5 7 5.5 12 12 21.5 18.5 12 16.5 7 12 2.5z" fill={color} opacity=".9" /><path d="M12 5v14" stroke="#fff" strokeOpacity=".45" strokeWidth="1.2" strokeLinecap="round" /></svg>);
const DragonCloud = () => <img src="/assets/stickers/lan.webp" alt="" aria-hidden draggable={false} className="w-24 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,.45)] sm:w-32" />;
function useNow(step = 1000) { const [now, setNow] = useState(Date.now()); useEffect(() => { const id = setInterval(() => setNow(Date.now()), step); return () => clearInterval(id); }, [step]); return now; }
const pad = (n: number) => String(Math.max(0, n)).padStart(2, '0');
function parts(ms: number) { const s = Math.max(0, Math.floor(ms / 1000)); return { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 }; }
function nextBirthday(now: number) { const y = new Date(now + 7 * 3600e3).getUTCFullYear(); let t = Date.UTC(y, 3, 23, 17, 0, 0); if (t <= now) t = Date.UTC(y + 1, 3, 23, 17, 0, 0); return t; }
function Lantern({ label, delay = '0s' }: { label: string; delay?: string }) {
 return (<div className="tet-lantern flex flex-col items-center" style={{ animationDelay: delay }}><span className="block h-8 w-px bg-amber-300/70 sm:h-12" /><span className="flex h-11 w-10 items-center justify-center rounded-[45%] border-2 border-amber-300 bg-gradient-to-b from-red-500 via-red-600 to-red-800 text-sm font-bold text-amber-200 shadow-[0_0_24px_rgba(220,38,38,.65)] sm:h-14 sm:w-12">{label}</span><span className="mt-0.5 block h-4 w-1 rounded bg-amber-400/90" /></div>);
}
function Decor({ still }: { still: boolean }) {
 const petals = useMemo(() => Array.from({ length: 16 }, (_, i) => ({ left: `${(i * 61) % 100}%`, size: 13 + ((i * 7) % 12), delay: `${(i % 8) * 1.7}s`, dur: `${11 + ((i * 13) % 9)}s`, c: ['#f9a8d4','#fde047','#fbcfe8','#fda4af','#fef08a'][i % 5] })), []);
 return (<div aria-hidden className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
 <div className="absolute left-2 top-0 sm:left-8"><Lantern label="福" /></div>
 <div className="absolute left-[16%] top-0 hidden sm:block"><Lantern label="禄" delay=".7s" /></div>
 <div className="absolute right-2 top-0 sm:right-8"><Lantern label="寿" delay=".4s" /></div>
 <div className="absolute right-[16%] top-0 hidden sm:block"><Lantern label="喜" delay="1.1s" /></div>
 <div className="tet-couplet absolute left-3 top-1/3 hidden rounded-md border border-amber-300/70 bg-red-700/85 px-1.5 py-4 text-sm font-bold text-amber-200 lg:block">Phúc đầy nhà · Lộc đầy tay</div>
 <div className="tet-couplet absolute right-3 top-1/3 hidden rounded-md border border-amber-300/70 bg-red-700/85 px-1.5 py-4 text-sm font-bold text-amber-200 lg:block">Xuân sang rực rỡ · Tết đến an vui</div>
 {!still && <div className="tet-dragon absolute left-0 top-[9%]"><DragonCloud /></div>}
 {!still && petals.map((p, i) => <span key={i} className="tet-petal absolute top-0 select-none" style={{ left: p.left, animationDelay: p.delay, animationDuration: p.dur }}><Petal size={p.size} color={p.c} /></span>)}
 </div>);
}
const IconRow = () => (<div aria-hidden className="flex flex-wrap items-end justify-center gap-2 sm:gap-3">{['lixi','banh','cam','phao','lan','dao','dua','phaohoa'].map((k, i) => <span key={k} className="tet-bob inline-block" style={{ animationDelay: `${i * .28}s` }}><TetIcon k={k} className="h-12 w-12 drop-shadow-[0_6px_12px_rgba(0,0,0,.4)] sm:h-16 sm:w-16" /></span>)}</div>);
function Fireworks({ auto, still }: { auto: boolean; still: boolean }) {
 const ref = useRef<HTMLCanvasElement>(null);
 const burst = useRef<(x: number, y: number) => void>(() => {});
 useEffect(() => {
  const cv = ref.current!; const ctx = cv.getContext('2d')!;
  let w = 0, h = 0, raf = 0; const ps: any[] = [];
  const resize = () => { w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight; };
  resize(); addEventListener('resize', resize);
  burst.current = (x, y) => { const hue = [0,45,330,120,200][Math.floor(Math.random() * 5)]; for (let i = 0; i < 70; i++) { const a = (i / 70) * Math.PI * 2, v = 1.6 + Math.random() * 3.4; ps.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, hue: hue + Math.random() * 40 }); } };
  const tick = () => { ctx.clearRect(0, 0, w, h); for (let i = ps.length - 1; i >= 0; i--) { const p = ps[i]; p.x += p.vx; p.y += p.vy; p.vy += .035; p.vx *= .985; p.life -= .012; if (p.life <= 0) { ps.splice(i, 1); continue; } ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, 7); ctx.fillStyle = `hsla(${p.hue},95%,65%,${p.life})`; ctx.fill(); } raf = requestAnimationFrame(tick); };
  tick();
  const iv = auto && !still ? setInterval(() => burst.current(w * (.15 + Math.random() * .7), h * (.15 + Math.random() * .45)), 1100) : 0;
  return () => { cancelAnimationFrame(raf); clearInterval(iv); removeEventListener('resize', resize); };
 }, [auto, still]);
 return <canvas ref={ref} aria-label="Chạm vào bầu trời để bắn pháo hoa" className="absolute inset-0 h-full w-full cursor-pointer touch-manipulation" onPointerDown={e => { const r = e.currentTarget.getBoundingClientRect(); burst.current(e.clientX - r.left, e.clientY - r.top); }} />;
}
function Lixi() {
 const [wish, setWish] = useState('');
 return (<div className="glass-panel rounded-3xl p-5 text-center">
 <button onClick={() => setWish(WISHES[Math.floor(Math.random() * WISHES.length)])} className="tet-wiggle-hover inline-block" aria-label="Mở bao lì xì nhận lời chúc"><TetIcon k="lixi" className="h-28 w-28 drop-shadow-[0_10px_20px_rgba(0,0,0,.4)]" /></button>
 <p className="mt-2 font-semibold text-amber-200">Bấm bao lì xì nhận lời chúc nè</p>
 {wish && <p className="mx-auto mt-3 flex max-w-md items-center justify-center gap-2 rounded-2xl bg-amber-100 px-4 py-3 font-medium text-red-800"><TetIcon k="mai" className="h-8 w-8" />{wish}</p>}
 </div>);
}
const Ledger = () => (<div className="glass-panel rounded-3xl p-5 text-left">
 <h3 className="flex items-center gap-2 text-lg font-bold text-amber-200"><Icon name="book" className="h-6 w-6 text-amber-300" />Sổ cái năm mới của Phương</h3>
 <table className="mt-3 w-full text-sm sm:text-base"><tbody>
 {[['Ghi có: niềm vui','+ vô hạn','text-green-300'],['Ghi có: lì xì nhận được','+ mỏi tay','text-green-300'],['Ghi nợ: deadline','xoá sổ','text-rose-300'],['Ghi nợ: buồn vu vơ','kết chuyển sang thùng rác','text-rose-300']].map(([a,b,c]) => <tr key={a} className="border-b border-amber-200/15"><td className="py-2 pr-2">{a}</td><td className={`py-2 text-right font-semibold ${c}`}>{b}</td></tr>)}
 </tbody></table>
 <p className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-green-500/20 px-3 py-2 text-center font-bold text-green-200"><Icon name="check" className="h-5 w-5" />Cân đối: DƯ NIỀM VUI</p>
</div>);
function Terminal({ still }: { still: boolean }) {
 const [n, setN] = useState(still ? TERM_LINES.length : 0);
 useEffect(() => { if (still) return; const id = setInterval(() => setN(v => (v >= TERM_LINES.length ? 0 : v + 1)), 1100); return () => clearInterval(id); }, [still]);
 return (<div className="overflow-hidden rounded-3xl border border-green-400/30 bg-black/70 text-left shadow-xl">
 <div className="flex gap-1.5 bg-white/10 px-4 py-2.5">{['bg-red-400','bg-amber-400','bg-green-400'].map(c => <span key={c} className={`h-3 w-3 rounded-full ${c}`} />)}</div>
 <div className="min-h-[150px] p-4 font-mono text-[13px] leading-6 text-green-300 sm:text-sm">{TERM_LINES.slice(0, n).map((l, i) => <p key={i}>{l}</p>)}<span className="terminal-caret">|</span></div>
 <div className="grid grid-cols-3 gap-2 border-t border-white/10 p-4 text-center text-xs sm:text-sm">{[['Reach niềm vui','100%'],['CTR nụ cười','cực cao'],['Hashtag','#TetNayCoPhuong']].map(([a,b]) => <div key={a}><p className="text-white/60">{a}</p><p className="font-bold text-amber-300">{b}</p></div>)}</div>
 </div>);
}
function Chibi() {
 const [line, setLine] = useState(''); const [err, setErr] = useState(false); const timer = useRef(0);
 const poke = () => { setLine(CHIBI_LINES[Math.floor(Math.random() * CHIBI_LINES.length)]); clearTimeout(timer.current); timer.current = window.setTimeout(() => setLine(''), 3200); };
 return (<div className="fixed bottom-20 right-3 z-30 flex flex-col items-end sm:bottom-24 sm:right-6">
 {line && <p className="mb-2 flex max-w-[220px] items-center gap-1.5 rounded-2xl rounded-br-sm bg-amber-100 px-3 py-2 text-sm font-semibold text-red-800 shadow-lg"><TetIcon k="dao" className="h-6 w-6" />{line}</p>}
 <button onClick={poke} aria-label="Chạm vào chibi Tết" className="chibi-dance block">
 {err ? <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-amber-300 bg-red-700 shadow-xl"><TetIcon k="lixi" className="h-14 w-14" /></span> : <img src="/assets/stickers/chibi-tet.png" alt="Chibi áo dài đỏ cầm lì xì" onError={() => setErr(true)} className="h-28 w-auto drop-shadow-[0_10px_20px_rgba(0,0,0,.45)] sm:h-36" draggable={false} />}
 </button></div>);
}
function Login({ onDone }: { onDone: () => void }) {
 const [user, setUser] = useState('Thu Phương');
 const [pass, setPass] = useState('');
 const [err, setErr] = useState('');
 const submit = (e: React.FormEvent) => {
  e.preventDefault();
  const u = user.trim().toLowerCase();
  if (!u.includes('phương') && !u.includes('phuong')) { setErr('Tài khoản này chỉ dành cho Thu Phương thôi nha'); return; }
  if (!['2404', '24/04', '24042006'].includes(pass.trim())) { setErr('Sai mật khẩu rồi. Gợi ý: ngày sinh của Phương, viết liền 4 số'); return; }
  onDone();
 };
 return (<div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#2a0a12]/80 p-4 backdrop-blur-md">
 <form onSubmit={submit} className="glass-panel w-full max-w-sm rounded-[2rem] p-6 text-center shadow-2xl sm:p-8">
 <img src="/assets/stickers/chibi-tet.png" alt="Chibi áo dài đỏ cầm lì xì" className="chibi-dance mx-auto h-32 w-auto drop-shadow-[0_10px_20px_rgba(0,0,0,.45)]" draggable={false} />
 <h1 className="font-display text-glow-gold mt-3 text-3xl font-bold">Đăng nhập Tết</h1>
 <p className="mt-2 text-sm text-amber-100/85">Khu vực riêng dành cho Thu Phương. Đăng nhập xong là vào chơi Tết luôn.</p>
 <label className="mt-5 block text-left text-sm font-semibold text-amber-200">Tên đăng nhập
 <input value={user} onChange={e => setUser(e.target.value)} className="mt-1.5 w-full rounded-2xl border border-amber-300/40 bg-black/40 px-4 py-3 text-base text-amber-50 outline-none focus:border-amber-300" placeholder="Thu Phương" autoComplete="username" /></label>
 <label className="mt-4 block text-left text-sm font-semibold text-amber-200">Mật khẩu
 <input value={pass} onChange={e => setPass(e.target.value)} type="password" inputMode="numeric" className="mt-1.5 w-full rounded-2xl border border-amber-300/40 bg-black/40 px-4 py-3 text-base text-amber-50 outline-none focus:border-amber-300" placeholder="••••" autoComplete="current-password" /></label>
 <p className="mt-2 text-left text-xs text-amber-100/60">Gợi ý: ngày sinh của Phương, viết liền 4 số (ddmm)</p>
 {err && <p className="mt-3 rounded-xl bg-rose-500/25 px-3 py-2 text-sm font-semibold text-rose-100">{err}</p>}
 <button type="submit" className="mt-5 w-full rounded-full bg-gradient-to-r from-red-600 to-amber-500 px-6 py-3.5 text-lg font-bold text-white shadow-lg">Vào chơi Tết</button>
 <div className="mt-5"><IconRow /></div>
 </form></div>);
}
export default function App() {
 const now = useNow();
 const [scene, setScene] = useState<Scene>('home');
 const [demoNY, setDemoNY] = useState(false);
 const [loggedIn, setLoggedIn] = useState(() => sessionStorage.getItem('tet-login') === '1');
 const [lightbox, setLightbox] = useState(-1);
 const [opened, setOpened] = useState(false);
 const [hugs, setHugs] = useState(0); const [hearts, setHearts] = useState<number[]>([]);
 const [playing, setPlaying] = useState(false); const [noMusic, setNoMusic] = useState(false);
 const audio = useRef<HTMLAudioElement>(null);
 const still = useMemo(() => matchMedia('(prefers-reduced-motion: reduce)').matches, []);
 const isNY = now >= TARGET || demoNY;
 const cd = parts(TARGET - now); const bd = parts(nextBirthday(now) - now);
 const wasNY = useRef(isNY);
 useEffect(() => { if (isNY && !wasNY.current) setScene('fire'); wasNY.current = isNY; }, [isNY]);
 const toggleMusic = useCallback(async () => { const a = audio.current; if (!a) return; if (playing) { a.pause(); setPlaying(false); return; } try { await a.play(); setPlaying(true); } catch { setNoMusic(true); } }, [playing]);
 const hug = () => { setHugs(h => h + 1); const id = Date.now() + Math.random(); setHearts(h => [...h.slice(-7), id]); setTimeout(() => setHearts(h => h.filter(x => x !== id)), 1200); };
 return (<div className="relative min-h-dvh text-amber-50">
 <Decor still={still} />
 {!loggedIn && <Login onDone={() => { sessionStorage.setItem('tet-login', '1'); setLoggedIn(true); audio.current?.play().then(() => setPlaying(true)).catch(() => {}); }} />}
 <audio ref={audio} src="/assets/audio/music.mp3" loop preload="none" onError={() => setNoMusic(true)} onPause={() => setPlaying(false)} />
 <header className="relative z-20 flex items-center justify-between px-4 pt-4 sm:px-8">
 <p className="flex items-center gap-2 font-bold text-amber-200"><TetIcon k="lantern" className="h-10 w-10" />Tết này có Thu Phương</p>
 <button onClick={toggleMusic} className="flex items-center gap-2 rounded-full border border-amber-300/50 bg-red-800/70 px-4 py-2 text-sm font-semibold"><Icon name={playing ? 'pause' : 'music'} className="h-5 w-5" />{playing ? 'Tắt nhạc' : 'Bật nhạc nền'}</button>
 </header>
 {noMusic && <p className="relative z-20 px-4 text-right text-xs text-amber-200/70">Nhạc đang được chuẩn bị, xem Tết chay trước nha</p>}
 {DEMO && <div className="relative z-20 mx-4 mt-3 flex flex-wrap items-center gap-2 rounded-2xl bg-black/50 p-3 text-sm sm:mx-8"><b>Demo:</b><button className="rounded-full bg-red-700 px-3 py-1" onClick={() => setDemoNY(v => !v)}>{demoNY ? 'Về trước giao thừa' : 'Bật trạng thái giao thừa'}</button>{NAV.map(([s,label,ic]) => <button key={s} className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1" onClick={() => setScene(s)}><Icon name={ic} className="h-4 w-4" />{label}</button>)}</div>}
 <main className="relative z-20 mx-auto w-full max-w-4xl px-4 pb-32 pt-8 sm:px-8">
 {scene === 'home' && <section className="text-center"><IconRow />
 <h1 className="font-display text-glow-gold mt-6 text-4xl font-bold leading-tight sm:text-6xl">Gửi Thu Phương<br /><span className="text-amber-300">người bạn có một chút đặc biệt</span></h1>
 <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-amber-100/90 sm:text-lg">Tết này tớ gói ghém một góc nhỏ online: có bánh chưng, đèn lồng, pháo hoa, sổ cái năm mới và một bao lì xì lời chúc. Không cần đáp lại gì đâu, Phương cứ bấm chơi cho vui là được rồi.</p>
 <div className="mt-8 flex flex-wrap justify-center gap-3"><button onClick={() => setScene('count')} className="flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-amber-500 px-7 py-3.5 font-bold text-white shadow-lg"><Icon name="clock" />Xem đếm ngược</button><button onClick={() => setScene('fire')} className="flex items-center gap-2 rounded-full border border-amber-300/60 bg-red-900/60 px-7 py-3.5 font-bold"><Icon name="sparkle" />Bắn pháo hoa luôn</button></div>
 <div className="mt-10 grid gap-5 sm:grid-cols-2"><Ledger /><Terminal still={still} /></div>
 <div className="mt-5"><Lixi /></div></section>}
 {scene === 'count' && <section className="text-center"><IconRow />
 <h2 className="font-display mt-6 text-3xl font-bold sm:text-5xl">{isNY ? 'Chúc mừng năm mới 2027!' : 'Đếm ngược tới giao thừa'}</h2>
 <p className="mt-3 text-amber-100/85">00:00 · 01/01/2027 · giờ Việt Nam</p>
 {!isNY && <div className="mx-auto mt-8 grid max-w-lg grid-cols-4 gap-2 sm:gap-3">{[[cd.d,'ngày'],[cd.h,'giờ'],[cd.m,'phút'],[cd.s,'giây']].map(([v,l]) => <div key={l} className="glass-panel rounded-2xl py-4"><p className="text-3xl font-extrabold tabular-nums text-amber-300 sm:text-4xl">{pad(v as number)}</p><p className="mt-1 text-xs uppercase tracking-wider text-amber-100/70">{l}</p></div>)}</div>}
 <div className="glass-panel mx-auto mt-8 max-w-lg rounded-3xl p-5"><p className="flex flex-wrap items-center justify-center gap-2 text-lg font-bold text-rose-200"><Icon name="cake" className="h-6 w-6 text-rose-300" />Còn {bd.d} ngày {pad(bd.h)}:{pad(bd.m)}:{pad(bd.s)} nữa là sinh nhật Phương (24/04)</p><p className="mt-1 text-sm text-amber-100/80">Tớ nhớ ngày này kỹ lắm, yên tâm.</p></div>
 <div className="mx-auto mt-5 max-w-lg"><Lixi /></div></section>}
 {scene === 'photos' && <section className="text-center">
 <h2 className="font-display flex items-center justify-center gap-3 text-3xl font-bold sm:text-5xl"><Icon name="image" className="h-9 w-9 text-amber-300" />Ảnh xinh của Phương</h2>
 <p className="mt-3 text-amber-100/85">Bốn tấm tớ thích nhất. Bấm vào ảnh để xem lớn nè.</p>
 <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6">{PHOTOS.map((p,i) => <button key={p.src} onClick={() => setLightbox(i)} className="polaroid-paper rounded-lg p-2.5 pb-3 text-left shadow-2xl transition hover:scale-[1.03]" style={{ transform: `rotate(${p.tilt}deg)` }}><img src={p.src} alt={p.alt} loading="lazy" className="aspect-[3/4] w-full rounded object-cover" /><span className="mt-2 flex items-center justify-center gap-1.5 text-center text-[13px] font-medium leading-snug sm:text-sm"><TetIcon k="dao" className="h-7 w-7" />{p.cap}</span></button>)}</div></section>}
 {scene === 'fire' && <section className="relative -mx-4 overflow-hidden text-center sm:mx-0 sm:rounded-[2rem]">
 <div className="relative min-h-[70dvh] bg-gradient-to-b from-[#1a0510] via-red-950 to-[#2a0a12]"><Fireworks auto={isNY} still={still} />
 <div className="pointer-events-none relative z-10 px-4 pt-14"><IconRow />
 <h2 className="font-display text-glow-gold mt-5 text-4xl font-bold sm:text-6xl">{isNY ? 'Chúc mừng năm mới, Thu Phương!' : 'Bầu trời pháo hoa'}</h2>
 <p className="mx-auto mt-4 max-w-md text-amber-100/90">Chạm vào bầu trời để bắn pháo hoa. {isNY ? 'Năm mới rồi, chúc Phương một năm thật rực rỡ!' : 'Giao thừa pháo sẽ tự nổ, giờ tập bắn trước nè.'}</p></div></div>
 <div className="mx-auto mt-5 max-w-lg px-4 sm:px-0"><Lixi /></div></section>}
 {scene === 'letter' && <section className="text-center">
 <h2 className="font-display flex items-center justify-center gap-3 text-3xl font-bold sm:text-5xl"><Icon name="mail" className="h-9 w-9 text-amber-300" />Một phong thư nhỏ</h2>
 {!opened ? <button onClick={() => setOpened(true)} className="group mx-auto mt-10 block" aria-label="Mở phong thư"><span className="relative flex h-52 w-80 max-w-[85vw] items-center justify-center rounded-2xl border-2 border-amber-300/70 bg-gradient-to-br from-red-700 to-red-900 shadow-2xl transition group-hover:scale-[1.03]"><span className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-400 text-4xl font-bold text-red-800 shadow-lg">福</span></span><span className="mt-4 block font-semibold text-amber-200">Bấm để mở thư nè Phương</span></button>
 : <article className="polaroid-paper mx-auto mt-8 max-w-xl rounded-2xl p-6 text-left leading-relaxed shadow-2xl sm:p-8"><p className="font-bold">Gửi Phương,</p><p className="mt-3">Năm mới tới rồi. Tớ không giỏi nói mấy câu sến súa, nên tớ code hẳn một cái web Tết này thay lời chúc — dân marketing kiêm lập trình nó vậy đó.</p><p className="mt-3">Chúc Phương năm 2027 học kế toán thật nhẹ nhàng, sổ cái cuộc đời lúc nào cũng dư niềm vui, nhận lì xì mỏi tay và cười nhiều hơn chu môi. Cảm ơn Phương vì đã là một người bạn rất đặc biệt trong năm qua.</p><p className="mt-3">Không cần đáp lại gì đâu. Phương vui là tớ vui rồi. Chúc mừng năm mới!</p><p className="mt-4 text-right font-semibold">— người bạn hay trêu Phương</p></article>}
 <div className="relative mt-10 inline-block">{hearts.map((id,i) => <span key={id} className="tet-heart-pop pointer-events-none absolute -top-2" style={{ left: `${18 + i * 9}%` }}><HeartIcon /></span>)}
 <button onClick={hug} className="flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-500 to-red-600 px-8 py-4 text-lg font-bold text-white shadow-xl"><Icon name="heart" className="h-6 w-6" />Ôm cái nào</button>
 {hugs > 0 && <p className="mt-3 font-semibold text-rose-200">Đã ôm online {hugs} lần. Ôm thật thì để dành dịp khác nha</p>}</div></section>}
 </main>
 <Chibi />
 <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-amber-300/25 backdrop-blur" style={{ backgroundColor: 'rgba(42,10,18,.92)' }}><div className="mx-auto flex max-w-2xl justify-between px-2 py-2">
 {NAV.map(([s,label,ic]) => <button key={s} onClick={() => setScene(s)} aria-current={scene === s} className={`flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[12px] font-semibold sm:px-4 sm:text-sm ${scene === s ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white' : 'text-amber-100/80'}`}><Icon name={ic} className="h-4 w-4 sm:h-5 sm:w-5" />{label}</button>)}
 </div></nav>
 {lightbox >= 0 && <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/85 p-4" role="dialog" aria-modal onClick={() => setLightbox(-1)}>
 <figure className="polaroid-paper max-h-full w-full max-w-md overflow-auto rounded-xl p-3 pb-4" onClick={e => e.stopPropagation()}>
 <img src={PHOTOS[lightbox].src} alt={PHOTOS[lightbox].alt} className="max-h-[68dvh] w-full rounded bg-black/5 object-contain" />
 <figcaption className="mt-3 text-center"><p className="font-semibold">{PHOTOS[lightbox].cap}</p><p className="mt-1 text-sm text-stone-600">{PHOTOS[lightbox].note}</p></figcaption>
 <div className="mt-3 flex justify-between"><button className="rounded-full bg-red-700 px-4 py-2 text-sm font-bold text-white" onClick={() => setLightbox((lightbox + PHOTOS.length - 1) % PHOTOS.length)}>← Trước</button><button className="rounded-full bg-stone-700 px-4 py-2 text-sm font-bold text-white" onClick={() => setLightbox(-1)}>Đóng</button><button className="rounded-full bg-red-700 px-4 py-2 text-sm font-bold text-white" onClick={() => setLightbox((lightbox + 1) % PHOTOS.length)}>Sau →</button></div>
 </figure></div>}
 </div>);
}

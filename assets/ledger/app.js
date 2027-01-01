
const ICONS={"house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />", "shopping-bag": "<path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z\" /> <path d=\"M3 6h18\" /> <path d=\"M16 10a4 4 0 0 1-8 0\" />", "package": "<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\" /> <path d=\"M12 22V12\" /> <path d=\"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7\" /> <path d=\"m7.5 4.27 9 5.15\" />", "calendar-clock": "<path d=\"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5\" /> <path d=\"M16 2v4\" /> <path d=\"M8 2v4\" /> <path d=\"M3 10h5\" /> <path d=\"M17.5 17.5 16 16.3V14\" /> <circle cx=\"16\" cy=\"16\" r=\"6\" />", "shirt": "<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z\" />", "badge-check": "<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\" /> <path d=\"m9 12 2 2 4-4\" />", "circle-ellipsis": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M17 12h.01\" /> <path d=\"M12 12h.01\" /> <path d=\"M7 12h.01\" />", "chart-column": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />", "heart": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" />", "pin": "<path d=\"M12 17v5\" /><path d=\"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1z\" />", "clipboard-list": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"M12 11h4\" /> <path d=\"M12 16h4\" /> <path d=\"M8 11h.01\" /> <path d=\"M8 16h.01\" />", "chevron-left": "<path d=\"m15 18-6-6 6-6\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "chevron-down": "<path d=\"m6 9 6 6 6-6\" />", "chevron-up": "<path d=\"m18 15-6-6-6 6\" />", "plus": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />", "minus": "<path d=\"M5 12h14\" />", "circle-plus": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M8 12h8\" /> <path d=\"M12 8v8\" />", "circle-minus": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M8 12h8\" />", "check": "<path d=\"M20 6 9 17l-5-5\" />", "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />", "calendar": "<path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /> <path d=\"M3 10h18\" />", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />", "building-2": "<path d=\"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z\" /> <path d=\"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2\" /> <path d=\"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2\" /> <path d=\"M10 6h4\" /> <path d=\"M10 10h4\" /> <path d=\"M10 14h4\" /> <path d=\"M10 18h4\" />", "circle-user-round": "<path d=\"M18 20a6 6 0 0 0-12 0\" /> <circle cx=\"12\" cy=\"10\" r=\"4\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />", "phone": "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\" />", "ruler": "<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\" /> <path d=\"m14.5 12.5 2-2\" /> <path d=\"m11.5 9.5 2-2\" /> <path d=\"m8.5 6.5 2-2\" /> <path d=\"m17.5 15.5 2-2\" />", "archive": "<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\" /> <path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\" /> <path d=\"M10 12h4\" />", "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" />", "palette": "<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /> <path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\" />", "book": "<path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\" />", "sparkles": "<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\" /> <path d=\"M20 3v4\" /> <path d=\"M22 5h-4\" /> <path d=\"M4 17v2\" /> <path d=\"M5 18H3\" />", "banknote": "<rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" /> <path d=\"M6 12h.01M18 12h.01\" />", "arrow-left-right": "<path d=\"M8 3 4 7l4 4\" /> <path d=\"M4 7h16\" /> <path d=\"m16 21 4-4-4-4\" /> <path d=\"M20 17H4\" />", "qr-code": "<rect width=\"5\" height=\"5\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"5\" height=\"5\" x=\"16\" y=\"3\" rx=\"1\" /> <rect width=\"5\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" /> <path d=\"M21 16h-3a2 2 0 0 0-2 2v3\" /> <path d=\"M21 21v.01\" /> <path d=\"M12 7v3a2 2 0 0 1-2 2H7\" /> <path d=\"M3 12h.01\" /> <path d=\"M12 3h.01\" /> <path d=\"M12 16v.01\" /> <path d=\"M16 12h1\" /> <path d=\"M21 12v.01\" /> <path d=\"M12 21v-1\" />", "file-text": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" /> <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />", "clipboard": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" />", "aperture": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m14.31 8 5.74 9.94\" /> <path d=\"M9.69 8h11.48\" /> <path d=\"m7.38 12 5.74-9.94\" /> <path d=\"M9.69 16 3.95 6.06\" /> <path d=\"M14.31 16H2.83\" /> <path d=\"m16.62 12-5.74 9.94\" />", "sofa": "<path d=\"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3\" /> <path d=\"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z\" /> <path d=\"M4 18v2\" /> <path d=\"M20 18v2\" /> <path d=\"M12 4v9\" />", "trash-2": "<path d=\"M3 6h18\" /> <path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\" /> <path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\" /> <line x1=\"10\" x2=\"10\" y1=\"11\" y2=\"17\" /> <line x1=\"14\" x2=\"14\" y1=\"11\" y2=\"17\" />", "circle-pause": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <line x1=\"10\" x2=\"10\" y1=\"15\" y2=\"9\" /> <line x1=\"14\" x2=\"14\" y1=\"15\" y2=\"9\" />", "circle-play": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <polygon points=\"10 8 16 12 10 16 10 8\" />", "rotate-ccw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" />", "triangle-alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />", "volume-2": "<path d=\"M11 5 6 9H2v6h4l5 4V5Z\" /> <path d=\"M15.54 8.46a5 5 0 0 1 0 7.07\" /> <path d=\"M19.07 4.93a10 10 0 0 1 0 14.14\" />", "bell": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\" /> <path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\" />", "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m9 12 2 2 4-4\" />", "circle-x": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m15 9-6 6\" /> <path d=\"m9 9 6 6\" />", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />", "search": "<circle cx=\"11\" cy=\"11\" r=\"8\" /> <path d=\"m21 21-4.3-4.3\" />", "log-out": "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" /> <polyline points=\"16 17 21 12 16 7\" /> <line x1=\"21\" x2=\"9\" y1=\"12\" y2=\"12\" />", "message-square-text": "<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\" /> <path d=\"M13 8H7\" /> <path d=\"M17 12H7\" />", "credit-card": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\" /> <line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\" />", "inbox": "<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\" /> <path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\" />", "heart-off": "<line x1=\"2\" y1=\"2\" x2=\"22\" y2=\"22\" /> <path d=\"M16.5 16.5 12 21l-7-7c-1.5-1.45-3-3.2-3-5.5a5.5 5.5 0 0 1 2.14-4.35\" /> <path d=\"M8.76 3.1c1.15.22 2.13.78 3.24 1.9 1.5-1.5 2.74-2 4.5-2A5.5 5.5 0 0 1 22 8.5c0 2.12-1.3 3.78-2.67 5.17\" />", "bandage": "<path d=\"M10 10.01h.01\" /> <path d=\"M10 14.01h.01\" /> <path d=\"M14 10.01h.01\" /> <path d=\"M14 14.01h.01\" /> <path d=\"M18 6v11.5\" /> <path d=\"M6 6v12\" /> <rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\" />", "puzzle": "<path d=\"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z\" />", "square": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />", "square-check": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"m9 12 2 2 4-4\" />", "arrow-right": "<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />", "history": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" /> <path d=\"M12 7v5l4 2\" />", "user-round": "<circle cx=\"12\" cy=\"8\" r=\"5\" /> <path d=\"M20 21a8 8 0 0 0-16 0\" />", "arrow-up-right": "<path d=\"M7 7h10v10\" /> <path d=\"M7 17 17 7\" />", "panel-right": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M15 3v18\" />", "panel-right-close": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M15 3v18\" /> <path d=\"m8 9 3 3-3 3\" />", "panel-right-open": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M15 3v18\" /> <path d=\"m10 15-3-3 3-3\" />", "panel-left-close": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M9 3v18\" /> <path d=\"m16 15-3-3 3-3\" />", "panel-left-open": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M9 3v18\" /> <path d=\"m14 9 3 3-3 3\" />"};
// 現場電腦版由獨立站點發佈，沿用共用記帳 API。
const IN_APP = !!window.Capacitor;
const DEVICE = 'full'; // 現場入口直接開啟記帳畫面。
const HOST_MODE = !DEVICE;

// ================= 共用小工具 =================
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeMediaUrl = u => {
  const s = String(u ?? '').trim();
  if (!s) return '';
  try {
    const url = new URL(s, location.href);
    if (url.protocol === 'https:' || url.protocol === 'blob:' || url.protocol === 'data:') return url.href;
    if (url.origin === location.origin && (url.protocol === 'http:' || url.protocol === 'https:')) return url.href;
  } catch {}
  return '';
};
const pad = n => String(n).padStart(2, '0');
const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dayDate = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (k, n) => { const d = dayDate(k); d.setDate(d.getDate() + n); return dayKey(d); };
const diffDays = (a, b) => { const p = a.split('-').map(Number), q = b.split('-').map(Number); return Math.round((Date.UTC(q[0], q[1] - 1, q[2]) - Date.UTC(p[0], p[1] - 1, p[2])) / 864e5); };
const WEEK = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];
const dayText = k => { const d = dayDate(k); return `${d.getMonth() + 1}月${d.getDate()}日（${WEEK[d.getDay()]}）`; };
// 逐日業績列版面（2026-12-14 Yume 修法規格）：日期拆「M月d日」與「（週X）」兩行完整詞，讓日期欄固定寬、不逐字折行
const dayDateText = k => { const d = dayDate(k); return `${d.getMonth() + 1}月${d.getDate()}日`; };
const dayWeekText = k => `（${WEEK[dayDate(k).getDay()]}）`;
const timeText = ms => { const d = new Date(ms); return `${d.getMonth() + 1}/${d.getDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const clockText = ms => { const d = new Date(ms); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const clock = h => `${pad(h)}:00`;
const nowMs = () => Date.now();
const today = () => dayKey(new Date());
const maxS = (a, b) => (a > b ? a : b);
const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
// 幣別（2026-10-27 起支援台幣／港幣／日幣／美元，取代原本「只用台幣」）
const CURRENCIES = ['TWD', 'HKD', 'JPY', 'USD'];
const CUR = { TWD: { symbol: 'NT$', label: '台幣' }, HKD: { symbol: 'HK$', label: '港幣' }, JPY: { symbol: 'JP¥', label: '日幣' }, USD: { symbol: 'US$', label: '美元' } };
const money = (amount, cur = 'TWD') => amount == null ? '未定價' : `${CUR[cur].symbol} ${Number(amount).toLocaleString('en-US')}`;
// 商品某幣別的售價；null／undefined＝未定價（不是 0 元）
const priceIn = (p, cur) => p?.['price' + cur] ?? null;
const pricedCurrencies = p => CURRENCIES.filter(c => priceIn(p, c) != null);
// 庫存：null＝未盤點（不是 0，也不是有庫存）
const stockLabel = p => p.digital ? '電子檔' : p.stock == null ? '未盤點' : p.stock <= 0 ? '售完' : `${p.stock} 件`;
const trimOrNull = s => { const t = (s ?? '').trim(); return t ? t : null; };
const rid = () => Math.random().toString(16).slice(2, 5).toUpperCase();
class AppError extends Error {}
const fail = m => { throw new AppError(m); };
function readableInk(hex) {
  const v = parseInt(hex, 16); const r = (v >> 16) & 255, g = (v >> 8) & 255, b = v & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62 ? '#3B322C' : '#FFFFFF';
}
function atDay(k, hour) { const d = dayDate(k); d.setHours(hour); return d.getTime(); }
function unique(list) { return [...new Set(list)]; }

// ================= Notion「App 資料（正式）」欄位表（2026-10-27，照 NotionSchema.swift） =================
// 網頁版的測試資料一律照正式資料庫的格式寫成「一列一列」（欄位名稱、選項照 Notion），再轉成畫面用的資料；
// 畫面上的操作也能轉回正式資料庫的格式（toNotion），測試會逐欄檢查。還沒連 Notion。
// 欄位：[名稱, 型別, 選項, 存取]；存取 rw＝App 讀寫（預設）、r＝App 只讀、n＝App 不讀不寫
const CUR_OPTS = ['TWD', 'HKD', 'JPY', 'USD'];
// 舊交易可以讀回及匯出的付款原文，不加入手動收款選項。
const HISTORICAL_SALE_PAYMENTS = ['儲值餘額', 'Apple Pay', 'Google Pay'];
const NOTION_SCHEMA = {
  'Coser 名冊': { id: '82667053-3dda-402e-aebf-d5cc59a5167b', props: [['Cos名', 'title'], ['CoserID', 'text'], ['短名', 'text'], ['頭像字', 'text'], ['頭像色', 'text'], ['登入帳號', 'email'], ['狀態', 'select', ['合作中', '暫停', '已解約']], ['本名', 'text'], ['方案', 'select', ['10%方案', '40%方案', '女僕方案', '特殊方案']], ['方案說明', 'text'], ['簽約日期', 'date'], ['合約到期日', 'date'], ['IG帳號', 'text'], ['簽約時IG粉絲', 'number'], ['其他社群帳號', 'text'], ['其他社群粉絲', 'text'], ['合約照片', 'files'], ['會員卡', 'checkbox'], ['建立時間', 'createdTime', null, 'r']] },
  'Coser 社群帳號': { id: 'd9ee7320-1696-4d5d-b04c-3151ce643bc1', props: [['帳號', 'title'], ['平台', 'select', ['Threads', 'Facebook', 'TikTok', 'X', 'YouTube', '小紅書', '其他']], ['平台名稱（其他）', 'text'], ['粉絲數', 'number'], ['記錄日期', 'date'], ['CoserID', 'text'], ['Coser', 'relation']] },
  '作品・角色': { id: 'f0dfd4d8-0e2a-41b1-a1cf-f1442c79a094', props: [['名稱', 'title'], ['系列ID', 'text'], ['作品', 'text'], ['角色', 'text'], ['CoserID', 'text'], ['底色', 'text'], ['商品', 'relation', null, 'r']] },
  '商品': { id: '0345d0d6-18a3-4033-b28f-8ce3750588e8', props: [['名稱', 'title'], ['商品ID', 'text'], ['作品・角色', 'relation'], ['類型', 'select', ['寫真集', '周邊']], ['台幣售價', 'number'], ['港幣售價', 'number'], ['日幣售價', 'number'], ['美元售價', 'number'], ['庫存', 'number'], ['電子檔', 'checkbox'], ['停售', 'checkbox'], ['CoserID', 'text'], ['價格說明', 'text'], ['大項目', 'text']] },
  '交易紀錄': { id: '9823b95e-6503-4539-b250-3e1802a2d9f8', props: [['交易編號', 'title'], ['記帳日期', 'date'], ['交易時間', 'date'], ['CoserID', 'text'], ['幣別', 'select', CUR_OPTS], ['匯率', 'number'], ['折扣', 'number'], ['收款方式', 'select', ['現金', '轉帳', 'LINE Pay', '街口支付', '賒帳', ...HISTORICAL_SALE_PAYMENTS]], ['狀態', 'select', ['已收', '待收']], ['歸屬', 'select', ['公司', '個人']], ['賒帳客人', 'text'], ['粉絲ID', 'text'], ['經手帳號', 'text'], ['收款登記時間', 'date'], ['備註', 'text'], ['明細', 'relation', null, 'r'], ['品項合計', 'rollup', null, 'r'], ['應收金額', 'formula', null, 'r'], ['台幣金額', 'formula', null, 'r']] },
  '交易明細': { id: 'b3cd0cbe-37aa-4c78-8b39-9d31e98a33d9', props: [['品名', 'title'], ['交易', 'relation'], ['商品', 'relation'], ['商品ID', 'text'], ['成交單價', 'number'], ['數量', 'number'], ['小計', 'formula', null, 'r']] },
  '每日錢箱': { id: '4f939a2a-bba7-49fd-9cef-b379723ebc7f', props: [['日期文字', 'title'], ['日期', 'date'], ['CoserID', 'text'], ['活動名稱', 'text'], ['今日幣別', 'select', CUR_OPTS], ['今日匯率', 'number'], ['起始現金', 'number'], ['收攤實點', 'number'], ['備註', 'text']] },
  '會員': { id: 'a80f35f9-a683-4015-b2e9-4d0d0d183f26', props: [['粉絲ID', 'title'], ['CoserID', 'text'], ['暱稱', 'text'], ['等級', 'select', ['尚未分級']], ['折扣', 'number'], ['累積消費', 'number'], ['備註', 'text']] },
  '庫存異動': { id: '3e119de1-296b-462c-b5fb-0e6e46704f6a', props: [['異動ID', 'title'], ['時間', 'date'], ['商品ID', 'text'], ['商品名稱', 'text'], ['類型', 'select', ['盤點', '補貨', '銷售']], ['數量', 'number'], ['原因', 'text'], ['CoserID', 'text'], ['操作帳號', 'text']] },
  '場地預約': { id: 'abb6395a-c925-457b-8a9f-ad81b01899e8', props: [['預約編號', 'title'], ['場地', 'select', ['攝影棚A', '攝影棚B', '工作室']], ['日期', 'date'], ['開始', 'number'], ['結束', 'number'], ['CoserID', 'text'], ['預約帳號', 'text'], ['狀態', 'select', ['已預約', '已取消']], ['備註', 'text'], ['取消時間', 'date']] },
  '服裝借用': { id: '07c8b086-54c9-499a-85bc-53458b6e9d20', props: [['借用單號', 'title'], ['服裝', 'relation'], ['服裝編號', 'text'], ['服裝名稱', 'text'], ['借用CoserID', 'text'], ['借用人姓名', 'text'], ['聯絡方式', 'text'], ['借用日期', 'date'], ['約定歸還日期', 'date'], ['實際歸還日期', 'date'], ['狀態', 'select', ['已登記', '借出中', '已歸還', '已取消']], ['借用用途', 'select', ['拍攝', '場次活動', '其他']], ['活動名稱', 'text'], ['經手人', 'text'], ['歸還狀況', 'select', ['正常', '有損壞', '缺件']], ['狀況說明', 'text'], ['借出時狀況', 'text', null, 'n'], ['同意注意事項', 'checkbox', null, 'n'], ['配件已確認', 'checkbox', null, 'n'], ['備註', 'text', null, 'n']] },
  // 服裝基本資料在 Notion 維護，App 只讀；App 只改借用狀態、暫停借用、暫停原因（COS服編號用來找到那一列）
  'Y-5 COS服拍賣': { id: 'ea662a59-d19d-49e9-8650-55b3dd05ccb7', props: [['COS服編號', 'title', null, 'r'], ['作品名稱', 'text', null, 'r'], ['角色名稱', 'text', null, 'r'], ['廠家尺寸', 'text', null, 'r'], ['細項', 'text', null, 'r'], ['保存位置', 'select', ['A', 'B', 'C', 'D', 'E', 'F', 'G', '巧巧', '待確認'], 'r'], ['借用狀態', 'select', ['可借用', '借出中', '已售出（不可借）']], ['暫停借用', 'checkbox'], ['暫停原因', 'text'], ['圖片', 'files', null, 'r'], ['備註', 'text', null, 'r'], ['販賣狀態', 'select', ['未賣出', '已賣出'], 'n'], ['購入金額', 'text', null, 'n'], ['售出金額', 'text', null, 'n'], ['淘寶圖片', 'text', null, 'n'], ['借用紀錄', 'relation', null, 'n']] },
  // 店鋪・女僕（2026-11-05 在「App 資料（正式）」新建；照 NotionSchema.swift 的 shop）
  '女僕名冊': { id: '19f8d004-680b-4869-8c65-9fa70184ed2a', props: [['名字', 'title'], ['女僕ID', 'text'], ['CoserID', 'text'], ['狀態', 'select', ['在店裡', '停用']], ['顏色', 'text'], ['表演價格', 'number'], ['拍立得價格', 'number'], ['豪華照片組價格', 'number'], ['階級', 'select', ['實習女僕', '正式女僕', '客廳女僕', '女僕長', '貼身女僕']], ['備註', 'text', null, 'n'], ['加購明細', 'relation', null, 'n']] },
  '店鋪每日錢箱': { id: '649b77a8-bb35-4fb0-a9b4-1efafcf7a392', props: [['日期文字', 'title'], ['日期', 'date'], ['起始現金', 'number'], ['收攤實點現金', 'number'], ['起始現金登記人', 'text'], ['清點登記人', 'text'], ['備註', 'text', null, 'n']] },
  '座位紀錄': { id: 'c7587ac4-70bf-41d5-b014-881a1ea8e079', props: [['座位紀錄編號', 'title'], ['座位', 'select', ['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'B4', 'C1', 'C2', 'C3', 'C4']], ['狀態', 'select', ['使用中', '已結帳']], ['入座時間', 'date'], ['到期時間', 'date'], ['續座紀錄', 'text'], ['結帳時間', 'date'], ['離店時間', 'date'], ['營業日', 'date'], ['座位費', 'number'], ['合計', 'number'], ['收款方式', 'select', ['現金', '轉帳', 'LINE Pay', '街口支付', '賒帳', '儲值餘額', 'Apple Pay', 'Google Pay']], ['賒帳客人', 'text'], ['已收時間', 'date'], ['收回方式', 'select', ['現金', '轉帳', 'LINE Pay']], ['超時秒數', 'number'], ['入座帳號', 'text'], ['結帳帳號', 'text'], ['登記已收帳號', 'text'], ['備註', 'text', null, 'n'], ['加購明細', 'relation', null, 'n'], ['加購小計加總', 'rollup'], ['會員編號', 'text'], ['載具', 'text']] },
  '座位加購明細': { id: '8299663c-a1fa-469e-8c62-8d6085830815', props: [['明細', 'title'], ['座位紀錄', 'relation'], ['女僕', 'relation'], ['明細ID', 'text'], ['女僕ID', 'text'], ['女僕名字', 'text'], ['品項', 'select', ['拍立得（一般）・獨照', '拍立得（一般）・合照', '拍立得（數位）・獨照', '拍立得（數位）・合照', '畫盤', '施魔法', '拍立得（一般）', '拍立得（數位）', '表演', '拍立得', '豪華照片組', '送餐儀式', '拍IG動動', '收藏小影片']], ['單價', 'number'], ['數量', 'number'], ['小計', 'formula', null, 'r'], ['加購時間', 'date']] },
  // 女僕店排班、信用分（2026-11-06 新建；照 NotionSchema.swift 的 schedule）
  '排班申請': { id: '7d13abb3-488b-44c1-8c39-952f5328d962', props: [['申請ID', 'title'], ['女僕ID', 'text'], ['CoserID', 'text'], ['日期', 'date'], ['班別', 'select', ['早班', '中班', '晚班']], ['偏好', 'select', ['可上班', '優先希望']], ['提交時間', 'date'], ['提交帳號', 'text']] },
  '女僕班表': { id: '9a246fc8-019e-47e4-b191-79e98eb6eb0e', props: [['班次ID', 'title'], ['女僕ID', 'text'], ['CoserID', 'text'], ['女僕名字', 'text'], ['日期', 'date'], ['班別', 'select', ['早班', '中班', '晚班']], ['狀態', 'select', ['草稿', '已排班', '已確認出勤', '已報到', '已下班', '請假', '未到', '已取消']], ['確認時間', 'date'], ['報到時間', 'date'], ['下班時間', 'date'], ['請假時間', 'date'], ['請假原因', 'text'], ['補班對象', 'text'], ['排班原因', 'text'], ['排班帳號', 'text'], ['更新帳號', 'text']] },
  '信用分紀錄': { id: 'b35b8db5-7132-420d-bf6c-c901c3f007fb', props: [['事件ID', 'title'], ['CoserID', 'text'], ['女僕ID', 'text'], ['時間', 'date'], ['事件', 'select', ['臨時請假（24 小時內）', '臨時請假（4 小時內）', '未到', '預約放鳥', '更正']], ['分數', 'number'], ['班次ID', 'text'], ['說明', 'text'], ['登記帳號', 'text'], ['規則版本', 'text']] },
  // 店鋪會員（2026-11-10 新建；照 NotionSchema.swift 的 shopMembers）：店鋪現場登記，會員編號＝生日月日 4 碼＋電話末 3 碼＋流水號 1 碼
  '店鋪會員': { id: 'dd3028bb-da62-49f3-bcc8-c1310c124ce2', props: [['會員編號', 'title'], ['稱呼', 'text'], ['生日', 'text'], ['電話', 'text'], ['登記時間', 'date'], ['登記帳號', 'text'], ['備註', 'text']] },
};
const nprop = (db, name) => NOTION_SCHEMA[db].props.find(p => p[0] === name) || null;
const nAccess = p => p[3] || (['formula', 'rollup', 'createdTime'].includes(p[1]) ? 'r' : 'rw');
/** 含時區的時間文字，例如 2026-10-27T14:03:00+08:00（Notion 日期欄有時間時用） */
function isoTime(ms) {
  if (ms == null) return null;
  const d = new Date(ms), off = -d.getTimezoneOffset(), sign = off >= 0 ? '+' : '-', a = Math.abs(off);
  return `${dayKey(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}${sign}${pad(Math.floor(a / 60))}:${pad(a % 60)}`;
}
const parseTime = s => s == null ? null : (s.length === 10 ? atDay(s, 12) : Date.parse(s));
/** 檢查一列是否符合正式資料庫：欄位都在表上、型別對、選項在 Notion 裡（測試用） */
function checkNotionRow(db, row) {
  const errs = [];
  for (const [k, v] of Object.entries(row)) {
    const p = nprop(db, k);
    if (!p) { errs.push(`${db} 沒有欄位「${k}」`); continue; }
    if (nAccess(p) !== 'rw' && p[1] !== 'title') errs.push(`${db}「${k}」App 不寫`);
    if (v == null) continue;
    const t = p[1];
    if (['title', 'text', 'email', 'date', 'select'].includes(t) && typeof v !== 'string') errs.push(`${db}「${k}」要是文字`);
    if (['number', 'files'].includes(t) && typeof v !== 'number') errs.push(`${db}「${k}」要是數字`);
    if (t === 'checkbox' && typeof v !== 'boolean') errs.push(`${db}「${k}」要是勾選`);
    if (t === 'relation' && !Array.isArray(v)) errs.push(`${db}「${k}」要是關聯`);
    if (t === 'select' && !p[2].includes(v)) errs.push(`${db}「${k}」選項「${v}」不在 Notion 裡`);
    if (t === 'date' && !/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2})?$/.test(v)) errs.push(`${db}「${k}」日期格式 ${v}`);
    if (t === 'title' && !v.trim()) errs.push(`${db} 標題空白`);
  }
  for (const p of NOTION_SCHEMA[db].props) if (nAccess(p) === 'rw' && !(p[0] in row)) errs.push(`${db} 少了「${p[0]}」`);
  return errs;
}

// ================= 測試資料（照正式資料庫的格式） =================
// 帳號密碼不在 Notion（正式版由後端處理）；email＝Notion「Coser 名冊 › 登入帳號」，登入時用帳號代號或 email 都可以
const ACCOUNTS = [
  // Coser 管理帳號：原「公司管理員」，2026-11-02 改名（帳號代號仍是 company，功能不變）
  { id: 'company', displayName: 'Coser 管理帳號', role: 'company', coserID: null, email: null, password: '', hint: '依日期看帳、名冊，查看服裝狀態與預約紀錄' },
  // 2026-11-02 新增：女僕管理帳號（功能待補充）、店鋪管理帳號（先只有座位圖）
  { id: 'maid', displayName: '女僕管理帳號', role: 'maidManager', coserID: null, email: null, password: '', hint: '店裡營業額、收銀對帳、女僕名冊' },
  { id: 'shop', displayName: '店鋪管理帳號', role: 'shopManager', coserID: null, email: null, password: '', hint: '店鋪座位圖：入座計時、加購、續座、結帳' },
];
const NOTION_SEED = {
  // 本機模式假資料已清除（2026-12-07，Yume 指示）：只留結構（空陣列），打開本機模式顯示空狀態；真資料走 LIVE 連線（?api=）從後端來，這裡不再寫死任何示範內容。
  'Coser 名冊': [],
  'Y-5 COS服拍賣': [],
  '作品・角色': [],
  '商品': [],
  '服裝借用': [],
  '交易紀錄': [], '交易明細': [], '每日錢箱': [], '會員': [], '庫存異動': [], '場地預約': [], 'Coser 社群帳號': [],
  '店鋪會員': []
}
/** 完整測試情境：依今天產生逾期、今天到期、暫停借用、未來預約（服裝借用列，格式照正式資料庫） */
function scenarioLoanRows() {
  // 本機假資料已清除（2026-12-07）：不再產生測試借用紀錄。
  return [];
}
/** 場地預約測試資料（場地預約列） */
function venueRows() {
  // 本機假資料已清除（2026-12-07）：不再產生測試場地預約。
  return [];
}

// ================= 服裝（照 Y-5） =================
const LOCATION_ORDER = ['A', 'B', 'C', 'D', 'E', 'F', 'G', '巧巧', '待確認'];
const LOCATION_TINT = { A: 'F9C8DB', B: '79B0DC', C: 'C3D88E', D: 'F3A23F', E: 'F7E7A9', F: 'E8477F', G: '7FA03F', '巧巧': 'FDEDF3' };
/** 把 Y-5「細項」拆成可以勾選的配件：用 + 或換行分開；括號裡「無／缺／不含」開頭的是本來就沒有的 */
function parseItems(raw) {
  raw = (raw || '').trim();
  if (!raw) return { items: [], remarks: [] };
  const parts = []; let cur = '', depth = 0;
  for (const ch of raw) {
    if (ch === '(' || ch === '（') depth++;
    if ((ch === ')' || ch === '）') && depth > 0) depth--;
    if ((ch === '+' || ch === '＋' || ch === '\n') && depth === 0) { parts.push(cur); cur = ''; } else cur += ch;
  }
  parts.push(cur);
  const items = [], remarks = [];
  for (const part of parts) {
    let text = '', group = '', opener = '(', level = 0;
    for (const ch of part) {
      if (ch === '(' || ch === '（') { if (level === 0) { group = ''; opener = ch; } else group += ch; level++; }
      else if ((ch === ')' || ch === '）') && level > 0) {
        level--;
        if (level === 0) {
          const c = group.trim();
          if (/^(無|缺|不含)/.test(c)) { remarks.push(c); text += ' '; }
          else text += opener === '（' ? `（${c}）` : `(${c})`;
        } else group += ch;
      } else if (level > 0) group += ch; else text += ch;
    }
    if (level > 0) text += opener + group;
    const item = text.split(' ').filter(Boolean).join(' ').replace(/^[\s\-－、,，]+|[\s\-－、,，]+$/g, '');
    if (item) items.push(item);
  }
  return { items, remarks };
}
const costumeDisplay = c => `${c.code} ${c.name}`;
const locationText = c => c.location ? (c.location.length === 1 ? `位置 ${c.location}` : c.location) : null;
// Y-5「廠家尺寸」原文（尺寸和備註寫在同一欄），換行改成「／」
const sizeText = c => c.makerSize ? c.makerSize.split('\n').map(x => x.trim()).filter(Boolean).join('／') || null : null;
const infoLine = c => [c.series, sizeText(c), locationText(c)].filter(Boolean).join('・');

// 系列底色（24 色）：前 12 色是原本的，順序不變（新系列預設挑還沒用過的第一個）；2026-10-27 加後 12 色
const PALETTE = ['E8477F', 'F3A23F', '7FA03F', '79B0DC', 'C65353', '9B7BD4', 'F9C8DB', 'C3D88E', 'F7E7A9', '5BB5A8', 'A0785A', '3B6FB6',
  'FF8A65', 'F4C542', 'B4A7E6', '9ED9CC', '3E8E63', '1F3A5F', '8E2C48', 'D9A066', 'E6B8A2', '6C7A89', 'BFD7EA', '2F2F38'];
const themeName = t => !t.character ? t.work : (!t.work ? t.character : `${t.work}・${t.character}`);

// ================= 正式資料庫的列 → 畫面用的資料 =================
const CONDITION = {
  normal: { label: '正常', icon: 'circle-check', fg: 'var(--green-deep)' },
  damaged: { label: '有損壞', icon: 'bandage', fg: 'var(--danger)' },
  missingParts: { label: '缺件', icon: 'puzzle', fg: 'var(--orange-deep)' }
};
const conditionKey = label => Object.keys(CONDITION).find(k => CONDITION[k].label === label) || null;
const PURPOSES = ['拍攝', '場次活動', '其他'];
const LOAN_STATUS = { borrowed: '已登記', returned: '已歸還', cancelled: '已取消' };
const EVENT_LABEL = { lent: '登記借用', returnConfirmed: '登記歸還', cancelled: '取消預約' };
const VENUES = {
  studioA: { label: '攝影棚A', icon: 'aperture', qr: false },
  studioB: { label: '攝影棚B', icon: 'aperture', qr: false },
  workroom: { label: '工作室', icon: 'sofa', qr: true }
};
const VENUE_KEYS = ['studioA', 'studioB', 'workroom'];
const venueKey = label => VENUE_KEYS.find(k => VENUES[k].label === label);
const OPEN_HOUR = 10, CLOSE_HOUR = 22;
const vTime = b => `${clock(b.startHour)}–${clock(b.endHour)}`;
const vActive = b => b.status === 'booked';
const vPayload = b => `YUMEVERSE|${b.id}|${VENUES[b.venue].label}|${b.day} ${vTime(b)}`;
// Coser 手動販售可選四種實收及賒帳。待收款項限以下三種收回方式。
const SALE_SETTLE_METHODS = ['cash', 'transfer', 'linePay'];
const PAY = {
  cash: { label: '現金', icon: 'banknote', fg: 'var(--green-deep)' },
  transfer: { label: '轉帳', icon: 'arrow-left-right', fg: 'var(--blue-deep)' },
  linePay: { label: 'LINE Pay', icon: 'qr-code', badge: 'LINE', fg: 'var(--line-pay)' },
  jkoPay: { label: '街口支付', icon: 'credit-card', badge: '街口', fg: '#F04E23' },
  credit: { label: '賒帳', icon: 'file-text', fg: 'var(--orange-deep)' }
};
const UNRECORDED = { label: '收款方式未記', icon: 'clipboard', fg: 'var(--ink-soft)' };
const historicalSaleLabel = label => HISTORICAL_SALE_PAYMENTS.includes(label) ? label : null;
const recordedSalePayment = s => PAY[s.payment]?.label ?? historicalSaleLabel(s.historicalPayment);
const payOf = s => {
  if (PAY[s.payment]) return PAY[s.payment];
  const label = historicalSaleLabel(s.historicalPayment);
  return label ? { ...UNRECORDED, label } : UNRECORDED;
};
// 收款方式圖示（全站共用這一個）：品牌錢包顯示文字徽章，其餘顯示線條圖示；顏色吃外層 currentColor（選取時轉白）
const payIcon = (pm, size = 22, sw) => pm.badge ? `<span class="paybadge">${pm.badge}</span>` : icon(pm.icon, size, sw);
const payKey = label => Object.keys(PAY).find(k => PAY[k].label === label) || null;
const KIND = { photobook: { label: '寫真集', icon: 'book' }, goods: { label: '周邊', icon: 'sparkles' } };
const kindKey = label => label === '寫真集' ? 'photobook' : 'goods';
const CUR_PRICE_COL = { TWD: '台幣售價', HKD: '港幣售價', JPY: '日幣售價', USD: '美元售價' };
const normalizeFan = s => (s || '').trim().toUpperCase();
const saleTotal = s => s.lines.reduce((n, l) => n + l.unitPrice * l.quantity, 0) - (s.discount || 0);
const saleItems = s => s.lines.reduce((n, l) => n + (l.productID ? l.quantity : 0), 0);

const fromNotion = {
  coser: r => ({ id: r['CoserID'], name: r['Cos名'], shortName: r['短名'] || r['Cos名'], initial: r['頭像字'] || [...r['Cos名']][0] || 'C', colorHex: r['頭像色'] || PALETTE[0] }),
  costume(r) {
    const items = trimOrNull(r['細項']), p = parseItems(items), loc = trimOrNull(r['保存位置']);
    return { id: r['COS服編號'], code: r['COS服編號'], name: r['角色名稱'] || '', series: r['作品名稱'] || '', makerSize: trimOrNull(r['廠家尺寸']),
      location: loc, accessories: p.items, itemsText: items, itemRemarks: p.remarks, lendState: r['借用狀態'] || '可借用', photoCount: r['圖片'] || 0,
      tintHex: LOCATION_TINT[loc] || 'E8DCCB', suspended: !!r['暫停借用'], suspendReason: trimOrNull(r['暫停原因']), note: trimOrNull(r['備註']) };
  },
  loan(r) {
    const order = r['借用單號'], code = r['服裝編號'] || r['服裝'][0], id = `${order}-${code}`, by = r['經手人'] || 'company';
    const st = r['狀態'], status = st === '已歸還' ? 'returned' : st === '已取消' ? 'cancelled' : 'borrowed';
    const returnedAt = parseTime(r['實際歸還日期']), condition = conditionKey(r['歸還狀況']);
    const events = [{ id: id + '-1', kind: 'lent', at: parseTime(r['借用日期']), by, note: null }];
    if (status === 'returned' && returnedAt != null) events.push({ id: id + '-2', kind: 'returnConfirmed', at: returnedAt, by, note: [condition && CONDITION[condition].label, r['狀況說明']].filter(Boolean).join('：') || null });
    return { id, orderID: order, costumeID: code, renter: { name: r['借用人姓名'] || '', phone: trimOrNull(r['聯絡方式']) }, lentDay: r['借用日期'].slice(0, 10),
      dueDay: (r['約定歸還日期'] || r['借用日期']).slice(0, 10), status, returnedAt, condition, conditionNote: trimOrNull(r['狀況說明']), events,
      details: { purpose: r['借用用途'] || null, event: trimOrNull(r['活動名稱']) }, coserID: r['借用CoserID'] || null };
  },
  venue: r => ({ id: r['預約編號'], venue: venueKey(r['場地']), day: r['日期'].slice(0, 10), startHour: r['開始'], endHour: r['結束'], coserID: r['CoserID'],
    byAccount: r['預約帳號'], createdAt: nowMs(), note: trimOrNull(r['備註']), status: r['狀態'] === '已取消' ? 'cancelled' : 'booked', cancelledAt: parseTime(r['取消時間']) }),
  series: r => ({ id: r['系列ID'], coserID: r['CoserID'], work: r['作品'] || '', character: r['角色'] || '', tintHex: r['底色'] || PALETTE[0] }),
  product(r) {
    const digital = !!r['電子檔'];
    const p = { id: r['商品ID'], themeID: r['作品・角色'][0], kind: kindKey(r['類型']), name: r['名稱'], note: r['價格說明'] || '', stock: digital ? null : (r['庫存'] ?? null), digital, discontinued: !!r['停售'], category: trimOrNull(r['大項目'] || '') };
    if (r._pricePending === true) p._pricePending = true;
    if (typeof r._productVersion === 'string' && r._productVersion) p._productVersion = r._productVersion;
    if (typeof r._stockVersion === 'string' && r._stockVersion) p._stockVersion = r._stockVersion;
    for (const c of CURRENCIES) p['price' + c] = r[CUR_PRICE_COL[c]] ?? null;
    return p;
  },
  sale(r, lineRows) {
    const label = typeof r['收款方式'] === 'string' ? r['收款方式'].trim() : null;
    const s = { id: r['交易編號'], day: r['記帳日期'].slice(0, 10), coserID: r['CoserID'], at: parseTime(r['交易時間']),
      lines: lineRows.map(l => ({ productID: l['商品ID'] || l['商品'][0] || null, name: l['品名'], unitPrice: l['成交單價'] ?? 0, quantity: l['數量'] ?? 0 })),
      discount: r['折扣'] || 0, currency: r['幣別'] || 'TWD', rate: r['匯率'] ?? null, payment: payKey(label), status: r['狀態'] === '待收' ? 'outstanding' : 'paid',
      memberID: trimOrNull(r['粉絲ID']), debtor: trimOrNull(r['賒帳客人']), summary: r['備註'] || '', scope: r['歸屬'] === '個人' ? 'personal' : 'company',
      byAccount: r['經手帳號'] || '', settledAt: parseTime(r['收款登記時間']) };
    if (historicalSaleLabel(label)) s.historicalPayment = label;
    s.total = saleTotal(s);
    if (r['結清待核'] || !lineRows.length || lineRows.some(l => !Number.isSafeInteger(l['成交單價']) || l['成交單價'] < 0 ||
        !Number.isSafeInteger(l['數量']) || l['數量'] <= 0) ||
        r['應收金額'] !== s.total ||
        (s.total === 0 && (!Number.isSafeInteger(r['折扣']) || r['品項合計'] !== r['折扣'] ||
          lineRows.some(l => l['小計'] !== l['成交單價'] * l['數量'])))) s.collectionReview = true;
    else if (s.total === 0) s.verifiedZero = true;
    // 已收額僅暫列，不能用殘缺的明細湊出零元或負數。待收仍走原確認規則。
    if (s.status === 'paid' && s.collectionReview && Number.isSafeInteger(r['應收金額']) && r['應收金額'] >= 0) s.total = r['應收金額'];
    return s;
  },
  cashBox: r => ({ day: (r['日期'] || r['日期文字']).slice(0, 10), coserID: r['CoserID'], eventName: trimOrNull(r['活動名稱']), currency: r['今日幣別'] || 'TWD',
    rate: r['今日幣別'] === 'TWD' ? 1 : (r['今日匯率'] ?? null), openingCash: r['起始現金'] ?? null, actualCash: r['收攤實點'] ?? null, note: trimOrNull(r['備註']) }),
  member: r => ({ id: `${r['CoserID']}|${normalizeFan(r['粉絲ID'])}`, coserID: r['CoserID'], fanID: normalizeFan(r['粉絲ID']), nickname: r['暱稱'] || '', note: trimOrNull(r['備註']),
    level: r['等級'] || '尚未分級', discountRate: r['折扣'] ?? null, createdAt: nowMs() }),
  movement: r => ({ id: r['異動ID'], at: parseTime(r['時間']), productID: r['商品ID'], productName: r['商品名稱'] || '', kind: r['類型'], quantity: r['數量'] ?? 0,
    reason: r['原因'] || '', coserID: r['CoserID'] || '', byAccount: r['操作帳號'] || '' })
};
// 店鋪會員（2026-11-10）：Coser 帳號從後端只拿到會員編號，其他欄位是空的
fromNotion.shopMember = r => ({ id: memberCodeFromDb(r['會員編號']), name: r['稱呼'] || '', birthday: r['生日'] || null, phone: r['電話'] || null,
  registeredAt: parseTime(r['登記時間'] ?? null), registeredBy: r['登記帳號'] || null, note: trimOrNull(r['備註']) });
/** 店鋪會員 → Notion「店鋪會員」（照 ShopMembers.swift 的 exportShopMembers） */
const shopMembersToNotion = () => shopMembers().slice().sort((a, b) => (a.registeredAt ?? 0) - (b.registeredAt ?? 0) || cmp(a.id, b.id))
  .map(m => ({ '會員編號': m.id, '稱呼': trimOrNull(m.name), '生日': m.birthday, '電話': m.phone, '登記時間': isoTime(m.registeredAt ?? null), '登記帳號': m.registeredBy, '備註': m.note || null }));

// ================= 畫面用的資料 → 正式資料庫的列（之後接 Notion 用；測試逐欄檢查） =================
/** 店鋪・女僕 → Notion 4 個資料庫（照 NotionMapping.exportShop；2026-11-06 接資料庫時用來比對改了什麼） */
function shopToNotion(b = seatBoard()) {
  const out = {};
  const pay = k => k ? PAY[k].label : null;
  const ext = list => list.length ? list.map(e => `${e.minutes} 分鐘${e.price ? ` NT$${e.price}` : ''}（${clockText(e.at)}）`).join('、') : null;
  const kindLabel = k => (SHOP_KINDS.find(x => x[0] === k) || RETIRED_SHOP_KINDS.find(x => x[0] === k) || LEGACY_SHOP_KINDS.find(x => x[0] === k) || GUEST_ADDON_KINDS.find(x => x[0] === k) || [k, k])[1];
  out['女僕名冊'] = b.maids.map(m => { const pr = maidPrices(m.id); return { '名字': m.name, '女僕ID': m.id, 'CoserID': m.coserID || null, '狀態': m.active === false ? '停用' : '在店裡', '顏色': m.colorHex, '表演價格': pr.performance ?? null, '拍立得價格': pr.polaroid ?? null, '豪華照片組價格': pr.deluxePhotoSet ?? null, '學號': m.studentNo || null, '公式照': m.photo || null, '到職日': m.joinedAt || null, '階級': m.rank || null }; });
  out['店鋪每日錢箱'] = Object.values(b.cashBoxes || {}).sort((x, y) => cmp(x.day, y.day)).map(c => ({ '日期文字': c.day, '日期': c.day, '起始現金': c.opening ?? null, '收攤實點現金': c.actual ?? null, '起始現金登記人': c.openingRegistrar ?? null, '清點登記人': c.actualRegistrar ?? null }));
  const sessions = Object.values(b.sessions).sort((x, y) => x.startedAt - y.startedAt);
  out['座位紀錄'] = sessions.map(ss => ({ '座位紀錄編號': ss.id, '座位': ss.seatID, '狀態': '使用中', '入座時間': isoTime(ss.startedAt), '到期時間': isoTime(ss.endsAt), '續座紀錄': ext(ss.extensions),
    '結帳時間': null, '離店時間': null, '營業日': null, '座位費': seatFee(ss), '合計': seatTotal(ss), '收款方式': null, '賒帳客人': null, '已收時間': null, '收回方式': null, '超時秒數': null, '入座帳號': ss.openedBy, '結帳帳號': null, '登記已收帳號': null, '會員編號': ss.memberID || null, '載具': null }))
    .concat(b.history.map(r => ({ '座位紀錄編號': r.id, '座位': r.seatID, '狀態': '已結帳', '入座時間': isoTime(r.startedAt), '到期時間': isoTime(r.endsAt), '續座紀錄': ext(r.extensions),
      '結帳時間': isoTime(r.closedAt), '離店時間': isoTime(r.departedAt ?? null), '營業日': scDay(r), '座位費': r.seatFee ?? 0, '合計': r.total, '收款方式': r.paidVia || pay(r.payment), '賒帳客人': r.debtor || null, '已收時間': isoTime(r.settledAt ?? null), '收回方式': pay(r.settledPayment),
      '超時秒數': r.overtimeSeconds, '入座帳號': r.openedBy ?? null, '結帳帳號': r.closedBy, '登記已收帳號': r.settledBy || null, '會員編號': r.memberID || null, '載具': r.carrier || null })));
  const line = (a, recordID) => ({ '明細': `${a.maidName}・${a.name}`, '座位紀錄': [recordID], '女僕': [a.maidID], '明細ID': a.id, '女僕ID': a.maidID, '女僕名字': a.maidName,
    '品項': kindLabel(a.kind), '單價': a.unitPrice, '數量': a.quantity, '加購時間': isoTime(a.addedAt) });
  const writableLines = seat => seat.addOns.filter(a => a.kind !== 'meal' && !seatShopDetail(a)).map(a => line(a, seat.id));
  out['座位加購明細'] = sessions.flatMap(writableLines).concat(b.history.flatMap(writableLines));
  return out;
}
/** Notion 4 個資料庫 → 店鋪・女僕（接資料庫用；照 NotionMapping.shopBoard） */
// 後端快照旁附的「店內加購已完成件數」（addonDone）。null＝讀不到，照手動核對流程。
let ADDON_DONE = null;
function shopFromNotion(T) {
  const kindOf = label => (SHOP_KINDS.find(x => x[1] === label) || RETIRED_SHOP_KINDS.find(x => x[1] === label) || LEGACY_SHOP_KINDS.find(x => x[1] === label) || GUEST_ADDON_KINDS.find(x => x[1] === label) || [null])[0] || (label === '拍立得' ? 'polaroid' : null);
  // 點餐編號優先，舊單才從標題或品名辨識。菜名就算和服務同名也只列餐費。
  const mealLineOf = title => {
    if (typeof title !== 'string' || !title.startsWith('線上點餐・')) return null;
    const dish = title.slice('線上點餐・'.length).split('（杉盒')[0].split('・')[0].trim();
    return { dish };
  };
  const PRICE_COL = { performance: '表演價格', polaroid: '拍立得價格', deluxePhotoSet: '豪華照片組價格' };
  const maids = [], items = [];
  for (const r of T('女僕名冊')) {
    const id = trimOrNull(r['女僕ID']); if (!id || !r['名字']) continue;
    maids.push({ id, name: r['名字'], colorHex: r['顏色'] || PALETTE[maids.length % PALETTE.length], active: r['狀態'] !== '停用', coserID: trimOrNull(r['CoserID'])?.toLowerCase() ?? null,
      studentNo: trimOrNull(r['學號']), photo: trimOrNull(r['公式照']), joinedAt: trimOrNull(r['到職日'])?.slice(0, 10) ?? null, rank: trimOrNull(r['階級']) });
    // 目錄六項（2026-12-05 定案）一律固定價，不讀名冊價格欄；舊品項只供舊紀錄解析，名冊有價格才建
    for (const [k, label] of liveShopKinds()) items.push({ id: `${id}-${k}`, maidID: id, kind: k, name: label, price: shopKindPrice(k), active: true });
    for (const [k, label] of LEGACY_SHOP_KINDS) if (r[PRICE_COL[k]] != null) items.push({ id: `${id}-${k}`, maidID: id, kind: k, name: label, price: r[PRICE_COL[k]], active: true });
  }
  const cashBoxes = {};
  for (const r of T('店鋪每日錢箱')) {
    const day = (r['日期'] || r['日期文字'] || '').slice(0, 10); if (!day) continue;
    // 2026-12-10（審查 N-01 的鏡像對應）：同一天讀到兩列時合併成一列，每一欄取先讀到的有值的那個——跟原生版修好之後的
    // ShopCashBox.merged 同一個規則。原本是後面那一列整列蓋掉前面的（早上那列有起始現金、晚上那列只有清點時，起始現金會不見）。
    const cur = cashBoxes[day] || {};
    cashBoxes[day] = { day, opening: cur.opening ?? r['起始現金'] ?? null, actual: cur.actual ?? r['收攤實點現金'] ?? null,
      openingRegistrar: cur.openingRegistrar ?? trimOrNull(r['起始現金登記人']), actualRegistrar: cur.actualRegistrar ?? trimOrNull(r['清點登記人']) };
  }
  const lines = new Map(), special = new Map(), uncertain = new Set();
  for (const r of T('座位加購明細')) {
    const refs = r['座位紀錄'], rec = Array.isArray(refs) ? refs[0] : null;
    const id = r['明細ID'] || r._id, meal = mealLineOf(r['明細']), name = typeof r['品項'] === 'string' ? trimOrNull(r['品項']) : null;
    const shop = seatShopDetail({id}), food = !shop && (/^ADD-DLV[1-9]\d*-[1-9]\d*$/.test(id) || !!meal || name === '餐費');
    const kind = shop ? (r['加購類別'] === 'interact' ? 'shopInteract' : 'shopItem') : food ? 'meal' : kindOf(name);
    if (food || shop || String(id).startsWith('SHOP-')) {
      const price = r['單價'], qty = r['數量'];
      // 同一編號重複時只列一次，所有涉及的桌次都必須重讀後才能收款。
      const seen = special.has(id);
      if (!seen) special.set(id, rec);
      if (typeof rec !== 'string' || !rec.trim() || refs.length !== 1 || typeof r['明細ID'] !== 'string' || !id.trim() || seen ||
          !Number.isSafeInteger(price) || price < 0 || !Number.isSafeInteger(qty) || qty < 1 ||
          !Number.isSafeInteger(price * qty) || (!shop && !food) ||
          (shop && (!['item', 'interact'].includes(r['加購類別']) || !name || !r['女僕ID'] || qty !== 1 || !price))) {
        if (seen) uncertain.add(special.get(id));
        for (const key of Array.isArray(refs) ? refs : [refs]) if (key) uncertain.add(key);
        continue;
      }
    }
    if (!rec || !kind) { if (rec) uncertain.add(rec); continue; }
    const a = { id, itemID: food || shop ? id : `${r['女僕ID']}-${kind}`, kind, maidID: food ? null : r['女僕ID'],
      maidName: food ? '餐費' : r['女僕名字'] || '', name: food ? (meal?.dish || name || r['明細'] || '餐費') : name,
      unitPrice: r['單價'] ?? 0, quantity: r['數量'] ?? 0, addedAt: parseTime(r['加購時間']) ?? 0 };
    if (shop) a.shopCancelable = r['可取消'] === true;
    // 只讀取座位回傳的完成數，不寫回計費資料。null 表示舊式整筆完成。
    if (ADDON_DONE && Object.prototype.hasOwnProperty.call(ADDON_DONE, a.id)) a.completedQty = ADDON_DONE[a.id];
    else if ('已完成數量' in r) a.completedQty = r['已完成數量'];
    else if ('completedQty' in r) a.completedQty = r.completedQty;
    else if ('doneQty' in r) a.completedQty = r.doneQty;
    if (!lines.has(rec)) lines.set(rec, []); lines.get(rec).push(a);
  }
  // 續座紀錄「30 分鐘 NT$100（14:55）、60 分鐘 NT$200（15:25）」：時間只有時分，接在入座那天（跨午夜就加一天）
  const exts = (text, startedAt) => (text || '').split('、').flatMap(t => {
    const m = t.match(/^(\d+) 分鐘(?: NT\$(\d+))?（(\d\d):(\d\d)）$/); if (!m) return [];
    const d = new Date(startedAt); d.setHours(+m[3], +m[4], 0, 0); let at = d.getTime(); if (at < startedAt - SEAT_MIN) at += 24 * 60 * SEAT_MIN;
    return [{ minutes: +m[1], at, price: m[2] ? +m[2] : 0 }];
  });
  const sessions = {}, history = [];
  for (const r of T('座位紀錄')) {
    const id = r['座位紀錄編號'], seatID = r['座位'], startedAt = parseTime(r['入座時間']);
    // 整桌作廢（已取消）不進使用中、結帳歷史、對帳或待離店；其他狀態（含舊資料沒填狀態）照舊處理，不能讓原本看得到的帳消失。
    if (!id || !seatID || startedAt == null || r['狀態'] === '已取消') continue;
    const extensions = exts(r['續座紀錄'], startedAt), addOns = (lines.get(id) || []).sort((a, b) => a.addedAt - b.addedAt);
    const fee = r['座位費'] ?? 0, openFee = Math.max(0, fee - extensions.reduce((n, e) => n + e.price, 0));
    const base = { id, seatID, startedAt, endsAt: parseTime(r['到期時間']) ?? startedAt + SEAT_LEN, openFee, plan: seatPlanID(fee), extensions, addOns, openedBy: r['入座帳號'] || null, memberID: memberCodeFromDb(r['會員編號']) || null };
    if (uncertain.has(id) || (r['狀態'] === '使用中' && (r['結帳時間'] || r['離店時間']))) base.billUncertain = true;
    if (r['狀態'] === '使用中') {
      // 模擬綁定只顯示在審查桌，不能當成正式會員編號。
      if (seatID === 'A1' && base.openedBy === 'review:staff' && r._reviewMemberBound === true) base.reviewMemberBound = true;
      if (!sessions[seatID] || sessions[seatID].startedAt < startedAt) sessions[seatID] = base;
      continue;
    }
    const addTotal = addOns.reduce((n, a) => n + a.unitPrice * a.quantity, 0);
    history.push({ ...base, closedAt: parseTime(r['結帳時間']) ?? base.endsAt, seatFee: fee, total: r['合計'] ?? fee + addTotal, payment: payKey(r['收款方式']),
      // 自助買單（2b）的收款方式（儲值餘額／Apple Pay／Google Pay）對不到 PAY：原文留 paidVia，寫回不洗掉（2026-12-04）
      paidVia: payKey(r['收款方式']) ? null : trimOrNull(r['收款方式']), debtor: trimOrNull(r['賒帳客人']),
      overtimeSeconds: r['超時秒數'] ?? 0, closedBy: r['結帳帳號'] || null, departedAt: parseTime(r['離店時間']), settledAt: parseTime(r['已收時間']), settledPayment: payKey(r['收回方式']), settledBy: r['登記已收帳號'] || null,
      memberID: memberCodeFromDb(r['會員編號']) || null, carrier: trimOrNull(r['載具']) });
  }
  history.sort((a, b) => a.closedAt - b.closedAt);
  // 待離店磚重建（2026-12-04，2b 銜接修復）：客人 App 自助買單後店員端 reload，照今天的結帳紀錄補回磚（規則同原生 SeatBoard.rebuildLeaving）
  return { sessions, history, leaving: rebuildLeavingFromHistory(sessions, history), cashBoxes, maids, items, serial: 0 };
}
/** 已拖到門口離店的紀錄編號（存在這台瀏覽器，照日期分）：重建待離店磚時排除，才不會清掉又跳回來 */
const DEPARTED_KEY = 'mirror-departed';
function departedRecordIDs() {
  try { const v = JSON.parse(localStorage.getItem(DEPARTED_KEY) || 'null'); return v && v.day === new Date().toDateString() ? new Set(v.ids) : new Set(); } catch { return new Set(); }
}
function markDeparted(recordID) {
  if (!recordID) return;
  try {
    const ids = [...departedRecordIDs()]; if (ids.includes(recordID)) return; ids.push(recordID);
    localStorage.setItem(DEPARTED_KEY, JSON.stringify({ day: new Date().toDateString(), ids: ids.slice(-50) }));
  } catch {}
}
/** 待離店磚重建規則：今天結帳、還在「到期或結帳較晚者＋30 分鐘」內、座位沒有入座中、沒被清掉；同座取結帳最新 */
function rebuildLeavingFromHistory(sessions, history, now = Date.now()) {
  const departed = departedRecordIDs(), leaving = {};
  for (const rec of history) {
    if (new Date(rec.closedAt).toDateString() !== new Date(now).toDateString()) continue;
    if (now > Math.max(rec.endsAt, rec.closedAt) + 30 * 60 * 1000) continue;
    if (sessions[rec.seatID]) continue;
    if (rec.departedAt) continue; // 後端已標離店（別台清的座）——跨裝置以這欄為準（2026-12-06，缺口 G7）
    if (departed.has(rec.id)) continue;
    if (leaving[rec.seatID] && leaving[rec.seatID].closedAt >= rec.closedAt) continue;
    leaving[rec.seatID] = rec;
  }
  return leaving;
}
/** 女僕店排班 → Notion 3 個資料庫（照 ScheduleMapping.swift） */
function scheduleToNotion() {
  const sc = schedule(), t = ms => isoTime(ms ?? null);
  return {
    '排班申請': sc.availability.map(a => ({ '申請ID': availID(a), '女僕ID': a.maidID, 'CoserID': a.coserID || null, '日期': a.day, '班別': a.period, '偏好': a.preferred ? '優先希望' : '可上班', '提交時間': t(a.submittedAt), '提交帳號': a.submittedBy })),
    '女僕班表': sc.shifts.map(x => ({ '班次ID': x.id, '女僕ID': x.maidID, 'CoserID': x.coserID || null, '女僕名字': x.maidName, '日期': x.day, '班別': x.period, '狀態': x.status, '確認時間': t(x.confirmedAt), '報到時間': t(x.checkInAt),
      '下班時間': t(x.checkOutAt), '請假時間': t(x.leaveAt), '請假原因': x.leaveReason || null, '補班對象': x.substituteFor || null, '排班原因': x.reason || null, '排班帳號': x.createdBy, '更新帳號': x.updatedBy || null })),
    '信用分紀錄': sc.credits.map(e => ({ '事件ID': e.id, 'CoserID': e.coserID, '女僕ID': e.maidID || null, '時間': t(e.at), '事件': e.kind, '分數': e.points, '班次ID': e.shiftID || null, '說明': e.note || null, '登記帳號': e.by, '規則版本': e.ruleVersion || null }))
  };
}
function scheduleFromNotion(T) {
  const day = v => (v || '').slice(0, 10), lc = v => trimOrNull(v)?.toLowerCase() ?? null;
  return {
    availability: T('排班申請').filter(r => r['女僕ID'] && r['日期'] && PERIODS.includes(r['班別'])).map(r => ({ maidID: r['女僕ID'], coserID: lc(r['CoserID']), day: day(r['日期']), period: r['班別'], preferred: r['偏好'] === '優先希望', submittedAt: parseTime(r['提交時間']) ?? 0, submittedBy: r['提交帳號'] || '' })),
    shifts: T('女僕班表').filter(r => r['班次ID'] && r['女僕ID'] && r['日期'] && PERIODS.includes(r['班別'])).map(r => ({ id: r['班次ID'], maidID: r['女僕ID'], coserID: lc(r['CoserID']), maidName: r['女僕名字'] || '', day: day(r['日期']), period: r['班別'],
      status: SHIFT_STATUS.includes(r['狀態']) ? r['狀態'] : '已排班', confirmedAt: parseTime(r['確認時間']), checkInAt: parseTime(r['報到時間']), checkOutAt: parseTime(r['下班時間']), leaveAt: parseTime(r['請假時間']),
      leaveReason: trimOrNull(r['請假原因']), substituteFor: trimOrNull(r['補班對象']), reason: trimOrNull(r['排班原因']), createdBy: r['排班帳號'] || '', updatedBy: trimOrNull(r['更新帳號']) })),
    credits: T('信用分紀錄').filter(r => r['事件ID'] && r['CoserID'] && CREDIT_KINDS.includes(r['事件'])).map(r => ({ id: r['事件ID'], coserID: lc(r['CoserID']), maidID: trimOrNull(r['女僕ID']), at: parseTime(r['時間']) ?? 0, kind: r['事件'], points: r['分數'] ?? 0,
      shiftID: trimOrNull(r['班次ID']), note: trimOrNull(r['說明']), by: r['登記帳號'] || '', ruleVersion: trimOrNull(r['規則版本']) }))
  };
}
function toNotion() {
  const out = {};
  const coserNotion = c => {
    const r = rosterProfile(c.id), so = r?.socials || [];
    return { 'Cos名': r?.cosName || c.name, 'CoserID': c.id, '短名': c.shortName, '頭像字': c.initial, '頭像色': c.colorHex, '登入帳號': r?.loginEmail || null,
      '狀態': r?.status || '合作中', '本名': r?.realName || null, '方案': r?.plan || null, '方案說明': r?.planNote || null, '簽約日期': r?.contractDate || null,
      '合約到期日': r?.contractEndDate || null, 'IG帳號': r?.igAccount || null, '簽約時IG粉絲': r?.igFollowers ?? null,
      '其他社群帳號': trimOrNull(so.map(x => `${socialName(x)} ${x.handle}`).join('、')),
      '其他社群粉絲': trimOrNull(so.filter(x => x.followers != null).map(x => `${socialName(x)} ${x.followers}`).join('、')),
      '合約照片': r ? r.photos.length : 0, '會員卡': isMemberCardOn(c.id) };
  };
  out['Coser 名冊'] = COSERS.map(coserNotion);
  out['Coser 社群帳號'] = SB().roster.flatMap(r => r.socials.map(x => ({ '帳號': x.handle, '平台': x.platform, '平台名稱（其他）': x.platform === '其他' ? x.custom || null : null,
    '粉絲數': x.followers ?? null, '記錄日期': dayKey(new Date(r.createdAt)), 'CoserID': r.id, 'Coser': [r.id] })));
  out['作品・角色'] = SB().themes.map(t => ({ '名稱': themeName(t), '系列ID': t.id, '作品': trimOrNull(t.work), '角色': trimOrNull(t.character), 'CoserID': t.coserID, '底色': t.tintHex }));
  out['商品'] = SB().products.map(p => {
    const row = { '名稱': p.name, '商品ID': p.id, '作品・角色': [p.themeID], '類型': KIND[p.kind].label };
    for (const c of CURRENCIES) row[CUR_PRICE_COL[c]] = priceIn(p, c);
    return Object.assign(row, { '庫存': p.digital ? null : p.stock, '電子檔': !!p.digital, '停售': !!p.discontinued, 'CoserID': coserOfProduct(p), '價格說明': trimOrNull(p.note), '大項目': trimOrNull(p.category || '') });
  });
  out['交易紀錄'] = SB().sales.map(s => ({ '交易編號': s.id, '記帳日期': s.day, '交易時間': isoTime(s.at), 'CoserID': s.coserID, '幣別': s.currency, '匯率': s.rate,
    '折扣': s.discount || 0, '收款方式': recordedSalePayment(s), '狀態': s.status === 'paid' ? '已收' : '待收', '歸屬': s.scope === 'personal' ? '個人' : '公司',
    '賒帳客人': s.debtor, '粉絲ID': s.memberID, '經手帳號': s.byAccount, '收款登記時間': isoTime(s.settledAt), '備註': trimOrNull(s.summary) }));
  out['交易明細'] = SB().sales.flatMap(s => s.lines.map(l => ({ '品名': l.name, '交易': [s.id], '商品': l.productID ? [l.productID] : [], '商品ID': l.productID, '成交單價': l.unitPrice, '數量': l.quantity })));
  out['每日錢箱'] = SB().cashBoxes.map(b => ({ '日期文字': b.day, '日期': b.day, 'CoserID': b.coserID, '活動名稱': b.eventName, '今日幣別': b.currency, '今日匯率': b.rate,
    '起始現金': b.openingCash, '收攤實點': b.actualCash, '備註': b.note }));
  out['會員'] = SB().members.map(m => ({ '粉絲ID': m.fanID, 'CoserID': m.coserID, '暱稱': trimOrNull(m.nickname), '等級': m.level || '尚未分級', '折扣': m.discountRate ?? null,
    '累積消費': memberSpendTWD(m), '備註': m.note }));
  out['庫存異動'] = SB().movements.map(m => ({ '異動ID': m.id, '時間': isoTime(m.at), '商品ID': m.productID, '商品名稱': m.productName, '類型': m.kind, '數量': m.quantity,
    '原因': trimOrNull(m.reason), 'CoserID': m.coserID, '操作帳號': m.byAccount }));
  out['場地預約'] = S.venues.map(b => ({ '預約編號': b.id, '場地': VENUES[b.venue].label, '日期': b.day, '開始': b.startHour, '結束': b.endHour, 'CoserID': b.coserID,
    '預約帳號': b.byAccount, '狀態': b.status === 'booked' ? '已預約' : '已取消', '備註': b.note, '取消時間': isoTime(b.cancelledAt) }));
  out['服裝借用'] = S.loans.map(l => {
    const c = S.costumes.find(x => x.id === l.costumeID), started = l.lentDay <= today();
    return { '借用單號': l.orderID, '服裝': [l.costumeID], '服裝編號': c?.code || l.costumeID, '服裝名稱': c ? (c.series ? `${c.series} - ${c.name}` : c.name) : null,
      '借用CoserID': l.coserID, '借用人姓名': l.renter.name, '聯絡方式': l.renter.phone, '借用日期': l.lentDay, '約定歸還日期': l.dueDay, '實際歸還日期': isoTime(l.returnedAt),
      '狀態': l.status === 'returned' ? '已歸還' : l.status === 'cancelled' ? '已取消' : (started ? '借出中' : '已登記'), '借用用途': l.details.purpose || null,
      '活動名稱': l.details.event || null, '經手人': l.events[0]?.by || null, '歸還狀況': l.condition ? CONDITION[l.condition].label : null, '狀況說明': l.conditionNote };
  });
  // Y-5：只寫借用狀態、暫停借用、暫停原因
  out['Y-5 COS服拍賣'] = S.costumes.map(c => ({ 'COS服編號': c.code, '借用狀態': activeLoan(c.id) ? '借出中' : '可借用', '暫停借用': !!c.suspended, '暫停原因': c.suspendReason }));
  return out;
}

// ================= Coser（照 Notion「Coser 名冊」） =================
const COSERS = NOTION_SEED['Coser 名冊'].map(fromNotion.coser);
const BASE_ACCOUNT_COUNT = ACCOUNTS.length, BASE_COSER_COUNT = COSERS.length;
// 公司登記的新 Coser 與登入帳號存在測試資料裡（重設測試資料就清掉），這裡同步回帳號與 Coser 清單
function syncPeople() {
  ACCOUNTS.splice(BASE_ACCOUNT_COUNT, Infinity, ...(S.sales?.newAccounts || []));
  COSERS.splice(BASE_COSER_COUNT, Infinity, ...(S.sales?.newCosers || []));
}
const coser = id => COSERS.find(c => c.id === id) || null;
const accountName = id => ACCOUNTS.find(a => a.id === id)?.displayName ?? id;

// ================= 資料（全部只在這個瀏覽器分頁的記憶體裡） =================
const S = {};
function salesFromSeed() {
  const seed = NOTION_SEED;
  const lines = id => seed['交易明細'].filter(l => l['交易'].includes(id));
  return {
    themes: seed['作品・角色'].map(fromNotion.series),
    products: seed['商品'].map(fromNotion.product),
    sales: seed['交易紀錄'].map(r => fromNotion.sale(r, lines(r['交易編號']))),
    cashBoxes: seed['每日錢箱'].map(fromNotion.cashBox),
    members: seed['會員'].map(fromNotion.member),
    movements: seed['庫存異動'].map(fromNotion.movement),
    memberCard: new Set(seed['Coser 名冊'].filter(r => r['會員卡']).map(r => r['CoserID'])),
    lowStock: 5, roster: [], newCosers: [], newAccounts: []
  };
}
function resetData(dataset) {
  // 服裝照 Y-5；已售出（不可借）的不出現在 App 裡
  S.costumes = NOTION_SEED['Y-5 COS服拍賣'].map(fromNotion.costume).filter(c => c.lendState !== '已售出（不可借）');
  S.loans = (dataset === 'scenario' ? scenarioLoanRows() : NOTION_SEED['服裝借用']).map(fromNotion.loan);
  if (dataset === 'scenario') { const c7 = S.costumes.find(c => c.id === 'C-7'); if (c7) { c7.suspended = true; c7.suspendReason = '缺件：外套左邊口袋扣子掉了'; } }
  S.venues = venueRows().map(fromNotion.venue);
  S.sales = salesFromSeed();
  S.seats = freshSeats();
  S.schedule = demoSchedule();
  S.shopMembers = NOTION_SEED['店鋪會員'].map(fromNotion.shopMember);
  syncPeople();
}

// ================= 服裝借用規則（照 LoanBook.swift） =================
const handler = l => l.events.find(e => e.kind === 'lent')?.by ?? null;
const loanActive = l => l.status === 'borrowed';
const costumeByID = id => S.costumes.find(c => c.id === id);
const loanByID = id => S.loans.find(l => l.id === id);
function activeLoan(cid) { const t = today(); let r = null; for (const l of S.loans) if (l.costumeID === cid && loanActive(l) && l.lentDay <= t) r = l; return r; }
function upcomingLoans(cid) { const t = today(); return S.loans.filter(l => l.costumeID === cid && loanActive(l) && l.lentDay > t).sort((a, b) => cmp(a.lentDay, b.lentDay)); }
function occupied(l) { if (!loanActive(l)) return null; const t = today(); const s = l.lentDay; const end = maxS(l.dueDay, s <= t ? t : l.dueDay); return [s, maxS(s, end)]; }
function conflicting(cid, from, to) { const w = [from, maxS(from, to)]; return S.loans.find(l => { if (l.costumeID !== cid) return false; const r = occupied(l); return r && r[0] <= w[1] && w[0] <= r[1]; }); }
function dueState(l) {
  if (l.status === 'returned') return { k: 'returned' };
  if (l.status === 'cancelled') return { k: 'cancelled' };
  const t = today(); const u = diffDays(t, l.lentDay);
  if (u > 0) return { k: 'notStarted', n: u };
  const d = diffDays(t, l.dueDay);
  if (d > 0) return { k: 'upcoming', n: d };
  if (d === 0) return { k: 'dueToday' };
  return { k: 'overdue', n: -d };
}
function dueText(s) {
  switch (s.k) {
    case 'notStarted': return s.n === 1 ? '明天開始借' : `${s.n} 天後開始借`;
    case 'upcoming': return s.n === 1 ? '明天到期' : `還有 ${s.n} 天`;
    case 'dueToday': return '今天到期';
    case 'overdue': return `逾期 ${s.n} 天`;
    case 'returned': return '已歸還';
    default: return '已取消';
  }
}
const isOverdue = s => s.k === 'overdue';
const isDueSoon = s => s.k === 'dueToday' || (s.k === 'upcoming' && s.n <= 1);
function costumeStatus(c) {
  const l = activeLoan(c.id);
  if (l) return isOverdue(dueState(l)) ? 'overdue' : 'onLoan';
  if (c.suspended) return 'suspended';
  return upcomingLoans(c.id).length ? 'reserved' : 'available';
}
const availableCostumes = (from, to) => S.costumes.filter(c => !c.suspended && !conflicting(c.id, from, to));
const visibleLoans = u => u.role === 'company' ? S.loans : S.loans.filter(l => handler(l) === u.id);
const activeLoans = u => visibleLoans(u).filter(loanActive).sort((a, b) => cmp(a.dueDay, b.dueDay));
const overdueLoans = u => activeLoans(u).filter(l => isOverdue(dueState(l)));
const dueSoonLoans = u => activeLoans(u).filter(l => isDueSoon(dueState(l)));
const finishedKey = l => l.returnedAt ?? dayDate(l.lentDay).getTime();
const finishedLoans = u => visibleLoans(u).filter(l => !loanActive(l)).sort((a, b) => finishedKey(b) - finishedKey(a));
const costumeHistory = (cid, u) => visibleLoans(u).filter(l => l.costumeID === cid).sort((a, b) => cmp(b.lentDay, a.lentDay));
function recentRenters(u, limit = 6) {
  const seen = new Set(), out = [];
  for (const l of [...visibleLoans(u)].sort((a, b) => cmp(b.lentDay, a.lentDay))) {
    const key = l.renter.name + '|' + (l.renter.phone || '');
    if (seen.has(key)) continue; seen.add(key); out.push(l.renter); if (out.length === limit) break;
  }
  return out;
}
function newOrderID() { const d = new Date(); return `L${String(d.getFullYear()).slice(2)}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}-${rid()}`; }
function lend(ids, renter, start, due, details, user) {
  if (user.role !== 'coser') fail('這個帳號不能做這個操作。');
  if (!ids.length) fail('請至少選一套服裝。');
  if (new Set(ids).size !== ids.length) fail('同一套服裝選了兩次，請重新選擇。');
  const name = (renter.name || '').trim();
  if (!name) fail('請填寫借用人姓名。');
  if (start < today()) fail('借用日期不能早於今天。');
  if (due < start) fail('歸還日期不能早於借用日期。');
  if (start > latestBookable()) fail(`只能預約 ${BOOKING_WINDOW_MONTHS} 個月內的日期。`);
  for (const id of ids) {
    const c = costumeByID(id); if (!c) fail('找不到這套服裝，請重新整理後再試。');
    if (c.suspended) fail(`${costumeDisplay(c)} 暫停借用，請先確認整理完成並恢復可借用。`);
    const clash = conflicting(id, start, due);
    if (clash) fail(`${costumeDisplay(c)} 這段時間已經借給 ${clash.renter.name}，請換日期或換一套。`);
  }
  const order = newOrderID(); const at = nowMs();
  const clean = { purpose: trimOrNull(details.purpose), event: trimOrNull(details.event) };
  ids.forEach((id, i) => {
    const lid = `${order}-${i + 1}`;
    S.loans.push({ id: lid, orderID: LIVE ? lid : order, costumeID: id, renter: { name, phone: trimOrNull(renter.phone) }, lentDay: start, dueDay: due, status: 'borrowed',
      returnedAt: null, condition: null, conditionNote: null, events: [{ id: lid + '-1', kind: 'lent', at, by: user.id, note: null }], details: clean, coserID: user.coserID });
  });
}
function ownedLoan(loanID, user) {
  if (user.role !== 'coser') fail('這個帳號不能做這個操作。');
  const l = loanByID(loanID); if (!l) fail('找不到這筆借用紀錄，請重新整理後再試。');
  if (handler(l) !== user.id) fail('這個帳號不能做這個操作。');
  if (!loanActive(l)) fail('這套服裝已經登記歸還或取消了。');
  return l;
}
function confirmReturn(loanID, condition, note, user) {
  const l = ownedLoan(loanID, user);
  if (diffDays(today(), l.lentDay) > 0) fail('還沒到借用日。如果不借了，請按「取消預約」。');
  const cleanNote = trimOrNull(note);
  if (condition !== 'normal' && !cleanNote) fail('請簡單寫下損壞或缺少的部分。');
  l.status = 'returned'; l.returnedAt = nowMs(); l.condition = condition; l.conditionNote = cleanNote;
  const evNote = [CONDITION[condition].label, cleanNote].filter(Boolean).join('：');
  l.events.push({ id: `${l.id}-${l.events.length + 1}`, kind: 'returnConfirmed', at: nowMs(), by: user.id, note: evNote });
  if (condition !== 'normal') { const c = costumeByID(l.costumeID); c.suspended = true; c.suspendReason = evNote; }
}
function cancelLoan(loanID, user) {
  const l = ownedLoan(loanID, user);
  if (diffDays(today(), l.lentDay) <= 0) fail('已經開始借用，不能取消，請改成登記歸還。');
  l.status = 'cancelled';
  l.events.push({ id: `${l.id}-${l.events.length + 1}`, kind: 'cancelled', at: nowMs(), by: user.id, note: null });
}
function resumeLending(cid, user) {
  if (user.role !== 'coser') fail('這個帳號不能做這個操作。');
  const c = costumeByID(cid); if (!c) fail('找不到這套服裝，請重新整理後再試。');
  c.suspended = false; c.suspendReason = null;
}

// 可以預約多久以後：服裝、場地都只能預約今天起 3 個月內（2026-10-22）
const BOOKING_WINDOW_MONTHS = 3;
function latestBookable() { const d = dayDate(today()); d.setMonth(d.getMonth() + BOOKING_WINDOW_MONTHS); return dayKey(d); }
/** 這幾套服裝已經被借走或預約的日子（任何一套沒空就算沒空），日曆用來反灰 */
function occupiedDayKeys(ids) {
  const out = new Set();
  for (const l of S.loans) {
    if (!ids.includes(l.costumeID)) continue;
    const r = occupied(l); if (!r) continue;
    for (let d = r[0]; d <= r[1]; d = addDays(d, 1)) out.add(d);
  }
  return out;
}

// ================= 場地規則（照 Venues.swift） =================
const venueBooking = id => S.venues.find(b => b.id === id);
const dayBookings = (day, venue) => S.venues.filter(b => vActive(b) && b.day === day && (!venue || b.venue === venue)).sort((a, b) => cmp(a.venue, b.venue) || a.startHour - b.startHour);
const overlaps = (b, s, e) => b.startHour < e && s < b.endHour;
const bookingAt = (hour, day, venue) => dayBookings(day, venue).find(b => overlaps(b, hour, hour + 1));
function slotPast(hour, day) { const t = today(); if (day < t) return true; if (day > t) return false; return hour <= new Date().getHours(); }
const bookedVenueDays = venue => new Set(S.venues.filter(b => vActive(b) && b.venue === venue).map(b => b.day));
const venueFree = (venue, day, s, e) => !dayBookings(day, venue).some(b => overlaps(b, s, e));
const visibleBookings = u => (u.role === 'company' ? S.venues : S.venues.filter(b => b.coserID === u.coserID)).slice().sort((a, b) => cmp(b.day, a.day) || b.startHour - a.startHour);
function bookingEnded(b) { const t = today(); if (b.day !== t) return b.day < t; return new Date().getHours() >= b.endHour; }
const upcomingBookings = u => visibleBookings(u).filter(b => vActive(b) && !bookingEnded(b)).sort((a, b) => cmp(a.day, b.day) || a.startHour - b.startHour);
function bookVenue(venue, day, s, e, note, user) {
  if (user.role !== 'coser' || !user.coserID) fail('這個帳號不能做這個操作。');
  if (!(s < e)) fail('請選開始和結束的時間，結束要晚於開始。');
  if (s < OPEN_HOUR || e > CLOSE_HOUR) fail(`只能預約 ${clock(OPEN_HOUR)}–${clock(CLOSE_HOUR)} 之間。`);
  if (slotPast(s, day)) fail('這個時間已經過了，請選之後的時段。');
  if (day > latestBookable()) fail(`只能預約 ${BOOKING_WINDOW_MONTHS} 個月內的日期。`);
  const clash = dayBookings(day, venue).find(b => overlaps(b, s, e));
  if (clash) fail(`${VENUES[venue].label} ${vTime(clash)} 已經有人預約了，請換時段或換場地。`);
  const n = S.venues.filter(b => b.day === day).length + 1;
  // 接資料庫時別人的預約不一定看得到，編號加亂數免得撞號（撞時段由後端擋）
  const b = { id: `V-${day.replace(/-/g, '')}-${String(n).padStart(3, '0')}${LIVE ? '-' + rid() : ''}`, venue, day, startHour: s, endHour: e, coserID: user.coserID, byAccount: user.id, createdAt: nowMs(), note: trimOrNull(note), status: 'booked', cancelledAt: null };
  S.venues.push(b);
  return b;
}
function cancelVenue(id, user) {
  if (user.role !== 'coser') fail('這個帳號不能做這個操作。');
  const b = venueBooking(id); if (!b) fail('找不到這筆預約，請重新整理後再試。');
  if (b.coserID !== user.coserID) fail('這個帳號不能做這個操作。');
  if (!vActive(b)) fail('這筆預約已經取消了。');
  if (slotPast(b.startHour, b.day)) fail('已經開始或結束的預約不能取消。');
  b.status = 'cancelled'; b.cancelledAt = nowMs();
}

// ================= 銷售規則（照 SalesBook.swift） =================
const SB = () => S.sales;
// 每日錢箱：每位 Coser 每天一筆（照 Notion「每日錢箱」）；活動名稱、今日幣別與匯率、起始現金、收攤實點都在這裡
const cashBoxOf = (day, cid) => cid ? SB().cashBoxes.find(b => b.day === day && b.coserID === cid) || null : null;
/** 某天的活動名稱與備註；指定 Coser 時帶出那位的起始現金、收攤實點 */
function dayInfo(day, cid = null) {
  const boxes = SB().cashBoxes.filter(b => b.day === day && (cid == null || b.coserID === cid));
  if (!boxes.length) return null;
  const box = cashBoxOf(day, cid);
  return { day, label: boxes.find(b => b.eventName)?.eventName ?? null, note: boxes.find(b => b.note)?.note ?? null,
    openingCash: box?.openingCash ?? null, actualCash: box?.actualCash ?? null };
}
function upsertCashBox(day, cid, change) {
  let box = cashBoxOf(day, cid);
  if (!box) { const currency = menuCurrencyOf(cid, day); box = { day, coserID: cid, eventName: null, currency, rate: currency === 'TWD' ? 1 : null, openingCash: null, actualCash: null, note: null }; SB().cashBoxes.push(box); }
  change(box);
  return box;
}
const themeByID = id => SB().themes.find(t => t.id === id) || null;
const productByID = id => SB().products.find(p => p.id === id) || null;
const saleByID = id => SB().sales.find(s => s.id === id) || null;
const coserOfProduct = p => themeByID(p.themeID)?.coserID ?? null;
const visibleThemes = u => u.role === 'company' ? SB().themes : SB().themes.filter(t => t.coserID === u.coserID);
function sellerCosers(u) { const ids = new Set(visibleThemes(u).map(t => t.coserID)); return COSERS.filter(c => ids.has(c.id)); }
function productsOfCoser(cid, u) { const ids = new Set(visibleThemes(u).filter(t => t.coserID === cid).map(t => t.id)); return SB().products.filter(p => ids.has(p.themeID)); }
const productsIn = (tid, kind) => SB().products.filter(p => p.themeID === tid && (!kind || p.kind === kind));
const sellableIn = (tid, kind) => productsIn(tid, kind).filter(p => !p.discontinued);
function visibleProducts(u) { const ids = new Set(visibleThemes(u).map(t => t.id)); return SB().products.filter(p => ids.has(p.themeID)); }
// ===== 商品大項目（2026-11-20，照 iOS 2026-11-16 定版 ProductItems.swift）=====
// 新增商品三步：1 大項目（只寫種類：寫真、套組、電子檔、周邊、明信片、拍立得…）2 小項目（打完整品名＝商品名）3 數量（＋售價）
// 顏色跟著小項目裡的角色：品名裡有已有的作品・角色就用它，沒有就自動新增一個（品名去掉尾巴的大項目當名字）。
// 類型照大項目猜：有「寫真」「書」「拍本」「電子」或勾了電子檔＝寫真集，其他＝周邊。
// 記帳畫面先是大項目資料夾，最後是還沒有大項目的舊商品的「寫真集／周邊」；舊商品大項目可以空著。
const CATEGORY_TINTS = ['F9C8DB', 'C3D88E', 'BFD7EA', 'F7E7A9', 'B4A7E6', 'FFC4A8', '9ED9CC', 'E6B8A2', 'F4C542', 'D7CCE8', 'C9E4B4', 'F2B8C6', 'A8D8EA', 'FFD3B6', 'DCEDC1', 'E0BBE4', 'FFDAC1', 'B5EAD7'];
const categoryOf = p => trimOrNull(p?.category || '');
function categoriesIn(list) { const seen = new Set(), out = []; for (const p of list) { const c = categoryOf(p); if (c && !seen.has(c)) { seen.add(c); out.push(c); } } return out; }
const categoriesOfCoser = cid => categoriesIn(SB().products.filter(p => coserOfProduct(p) === cid));
const categoryTintHex = (cat, cid) => { const i = categoriesOfCoser(cid).indexOf(cat); return CATEGORY_TINTS[(i < 0 ? 0 : i) % CATEGORY_TINTS.length]; };
const kindForCategory = (cat, digital) => digital ? 'photobook' : (['寫真', '拍本', '電子', '書'].some(k => (cat || '').includes(k)) ? 'photobook' : 'goods');
/** 小項目去掉尾巴的大項目（安妮亞明信片 → 安妮亞），自動新增作品・角色時當名字 */
const itemKeyOf = (item, cat) => { const i = (item || '').trim(), c = (cat || '').trim(); return c && i.length > c.length && i.endsWith(c) ? i.slice(0, i.length - c.length).trim() : i; };
const themeKeysOf = t => [...new Set([themeName(t), t.work, t.character, ...[t.character, t.work].flatMap(s => (s || '').split(/[／\/]/))].map(s => (s || '').trim()).filter(Boolean))];
const themeCharKeysOf = t => ((t.character || t.work) || '').split(/[／\/]/).map(s => s.trim()).filter(Boolean);
/** 小項目對到的作品・角色（同一位 Coser）：名字完全一樣的先；不然找品名裡有寫到的角色（最長的優先）；沒有就是 null（存的時候自動新增） */
function themeForItem(name, cid) {
  const key = (name || '').trim(); if (!key) return null;
  const mine = SB().themes.filter(t => t.coserID === cid);
  const exact = mine.find(t => themeKeysOf(t).includes(key)); if (exact) return exact;
  let best = null, len = 0;
  for (const t of mine) for (const c of themeCharKeysOf(t)) if (c.length > len && key.includes(c)) { best = t; len = c.length; }
  return best;
}
const suggestedThemeTint = cid => { const used = new Set(SB().themes.filter(t => t.coserID === cid).map(t => t.tintHex)); return PALETTE.find(h => !used.has(h)) || PALETTE[0]; };
function visibleSales(u, day = null, cid = null) {
  return SB().sales.filter(s => !s.pendingReceipt && (u.role === 'company' || s.coserID === u.coserID) && (day == null || s.day === day) && (cid == null || s.coserID === cid)).reverse();
}
const outstandingSales = (u, cid = null) => visibleSales(u, null, cid).filter(s => s.status === 'outstanding');
function activeDays(u) {
  const a = visibleSales(u).flatMap(s => [s.day, saleCashDay(s) ?? s.day]);
  const b = SB().cashBoxes.filter(x => x.eventName && (u.role === 'company' || x.coserID === u.coserID)).map(x => x.day);
  return unique([...a, ...b]).sort((x, y) => cmp(y, x));
}
const isLowStock = p => !p.digital && (p.stock ?? Infinity) <= SB().lowStock;
const lowStockProducts = u => visibleProducts(u).filter(p => !p.discontinued && isLowStock(p));
const cartTotal = (cart, cur = menuCurrency()) => cart.reduce((s, i) => s + (priceIn(productByID(i.productID), cur) ?? 0) * i.quantity, 0);
const unpricedProducts = (cur, u) => visibleProducts(u).filter(p => !p.discontinued && priceIn(p, cur) == null);
const uncountedProducts = u => visibleProducts(u).filter(p => !p.discontinued && !p.digital && p.stock == null);
// 逐人、逐營業日核對。零元也是記錄，未確認的金額不能因切幣別被改標。
const lockedCurrencyMessage = '今天已有記錄，幣別要隔天才能改';
const recheckCurrencyMessage = '幣別已變動或待核對，請重讀後重新確認。';
function snapshotCurrencies(cid, day) {
  const used = new Set(SB().sales.filter(s => s.coserID === cid && (s.day === day || saleCashDay(s) === day))
    .map(s => s.missingCurrency ? null : s.currency));
  for (const box of SB().cashBoxes) {
    if (box.coserID !== cid || box.day !== day || (box.openingCash == null && box.actualCash == null)) continue;
    used.add(box.missingCurrency ? null : box.currency);
  }
  return used;
}
function recordedCurrencies(cid, day) {
  const used = snapshotCurrencies(cid, day);
  // 快取可能還沒寫就關閉。只用同帳、同帳本、同日的金額原件核幣，不把退件計入收入。
  if (LIVE) for (const proof of SB().currencyReceipts || []) {
    if (proof.by === U.user?.id && proof.cid === cid && proof.day === day) used.add(proof.unit);
  }
  // 未受理售單仍有收款原件。退件錢箱只等完整重讀，不把遭拒的盤點當成已記金額。
  if (LIVE) for (const op of liveMine().concat(LIVE.rejected.filter(o => o.kind === 'sale'))) {
    if (op.by !== U.user?.id) continue;
    if (op.kind === 'cashBox' && op.CoserID === cid && op['日期'] === day &&
        (op.fields?.['起始現金'] != null || op.fields?.['收攤實點'] != null)) {
      used.add(op.expectedCurrency);
      if (op.cashAudit?.currency) used.add(op.cashAudit.currency);
    }
    if (op.kind === 'sale' && (op.sale?.CoserID ?? U.user?.coserID) === cid &&
        op.sale?.['記帳日期'] === day) used.add(op.sale['幣別']);
    if (op.kind === 'settle' && op.cashAudit?.coserID === cid && op.cashAudit.method === 'cash' &&
        op['收款登記時間']?.slice(0, 10) === day) used.add(op.cashAudit.currency);
  }
  return used;
}
// 只有本次登入剛選的菜單可沿用原離線流程。重開後只剩原操作號，不能把舊快取當成受理。
const menuNotices = new WeakMap();
const isMenuChange = op => op?.kind === 'cashBox' && op.fields?.['今日幣別'] != null;
function pendingMenuOp(cid, day) {
  return LIVE && liveMine().filter(o => isMenuChange(o) && o.CoserID === cid && o['日期'] === day).pop();
}
function pendingMenuCurrency(cid, day) {
  return pendingMenuOp(cid, day)?.fields['今日幣別'];
}
function menuReadPending(cid, day) {
  if (!LIVE) return false;
  if (SB().menuReads?.some(p => p.by === U.user?.id && p.cid === cid && p.day === day)) return true;
  const op = pendingMenuOp(cid, day);
  return !!op && menuNotices.get(op)?.owner !== U.user && !recordedCurrencies(cid, day).size;
}
function acceptMenu(op) {
  const cid = op.CoserID, day = op['日期'], notice = menuNotices.get(op);
  if (pendingMenuOp(cid, day) !== op) return;
  if (!recordedCurrencies(cid, day).size) {
    if (notice?.owner !== U.user) {
      const rows = SB().menuReads ||= [];
      if (!rows.some(p => p.opId === op.opId))
        rows.push({ by: op.by, cid, day, opId: op.opId, unit: op.fields['今日幣別'] });
      LIVE.needRefresh = true;
    }
    // 先存選幣或重讀標記再出列，不能等下一次畫面快取。
    if (!liveSave()) throw new Error('菜單幣別回條尚未儲存。');
  }
  if (notice?.owner === U.user && selDay() === day) show('info', notice.text);
}
function menuCurrencyOf(cid, day) {
  const box = cashBoxOf(day, cid);
  if (!cid || box) return box?.currency || 'TWD';
  const used = recordedCurrencies(cid, day);
  const unit = used.size === 1 ? used.values().next().value : pendingMenuCurrency(cid, day);
  return CURRENCIES.includes(unit) ? unit : 'TWD';
}
function currencyWaiting(cid, day) {
  if (menuReadPending(cid, day)) return true;
  return LIVE && LIVE.rejected.some(o => o.by === U.user?.id && o.recheck &&
    o.currencyReview?.cid === cid && o.currencyReview.day === day);
}
function dayCurrencyMatches(cid, day, currency) {
  const used = recordedCurrencies(cid, day), box = cashBoxOf(day, cid);
  const menu = pendingMenuCurrency(cid, day);
  return CURRENCIES.includes(currency) && !currencyWaiting(cid, day) && used.size <= 1 &&
    (!used.size || used.has(currency)) && (!box || box.currency === currency) && (menu == null || menu === currency) &&
    !SB().cashBoxes.some(b => b.coserID === cid && b.day === day && b !== box);
}
function checkDayCurrency(cid, day, currency) {
  if (!dayCurrencyMatches(cid, day, currency)) fail(recheckCurrencyMessage);
}
// 匯率：1 單位＝多少台幣；台幣固定 1，其他幣別照每日錢箱的今日匯率，沒填是 null
function rateOf(cur, cid, day) {
  if (cur === 'TWD') return 1;
  const b = cashBoxOf(day, cid);
  return b && b.currency === cur ? b.rate ?? null : null;
}
function setMenuCurrency(cur, day, user) {
  if (user.role !== 'coser' || !user.coserID) fail('這個帳號不能做這個操作。');
  if (!CURRENCIES.includes(cur)) fail('不支援這個幣別。');
  if (day > today()) fail('不能記還沒到的日期，請改選今天或以前。');
  const cid = user.coserID;
  if (cur === menuCurrencyOf(cid, day)) return;
  if (recordedCurrencies(cid, day).size) fail(lockedCurrencyMessage);
  if (currencyWaiting(cid, day)) fail(recheckCurrencyMessage);
  const rate = cur === 'TWD' ? 1 : null;
  if (LIVE && !liveStage([{ kind: 'cashBox', opId: liveOpID('menu'), '日期': day, CoserID: cid,
      fields: { '今日幣別': cur, '今日匯率': rate } }])) fail('待上傳資料未儲存，請檢查登入與裝置儲存空間。');
  upsertCashBox(day, cid, b => { b.currency = cur; b.rate = rate; delete b.missingCurrency; });
}
// 這天有交易的幣別；不同幣別各自合計，不換算、不相加
function saleCashDay(s) {
  return s.status === 'paid' && s.payment === 'cash' ? (s.settledAt == null ? s.day : dayKey(new Date(s.settledAt))) : null;
}
function currenciesOnDay(day, u = null, cid = null) {
  const used = new Set(SB().sales.filter(s => (s.day === day || saleCashDay(s) === day) && (cid == null || s.coserID === cid) && (!u || u.role === 'company' || s.coserID === u.coserID)).map(s => s.currency));
  return CURRENCIES.filter(c => used.has(c));
}
function currencyOnDay(day, u = null, cid = null) { const l = currenciesOnDay(day, u, cid); return !l.length || l.includes('TWD') ? 'TWD' : l[0]; }
function reconcile(day, u, cid = null, selected = null) {
  const currency = selected ?? currencyOnDay(day, u, cid);
  const all = visibleSales(u, day, cid);
  const list = all.filter(s => s.currency === currency);
  const paid = list.filter(s => s.status === 'paid');
  const paidCompany = paid.filter(s => s.scope === 'company');
  const byMethod = {}, byHistoricalLabel = {}; let unrecorded = 0;
  for (const s of paid) {
    const label = historicalSaleLabel(s.historicalPayment);
    if (s.payment) byMethod[s.payment] = (byMethod[s.payment] || 0) + s.total;
    else if (label) byHistoricalLabel[label] = (byHistoricalLabel[label] || 0) + s.total;
    else unrecorded += s.total;
  }
  // 原交易日統計銷售，錢箱只算當天實際收回的現金。
  const cash = visibleSales(u, null, cid).filter(s => s.currency === currency && saleCashDay(s) === day)
    .reduce((sum, s) => sum + s.total, 0);
  // 錢箱每位 Coser 每天一個：只有指定 Coser、而且幣別跟那天錢箱的今日幣別相同時才有金額；
  // 公司看各 Coser 的錢箱、本人在自己的對帳也看得到（2026-12-05 對帳搬到 Coser 個人）
  const box = cashBoxOf(day, cid);
  const hasBox = cid != null && (u.role === 'company' || u.coserID === cid) && (box?.currency || 'TWD') === currency;
  const opening = hasBox ? box?.openingCash ?? null : null, actual = hasBox ? box?.actualCash ?? null : null;
  const expected = opening != null ? opening + cash : null;
  const variance = !SB().cashReview && expected != null && actual != null ? actual - expected : null;
  const items = l => l.reduce((n, s) => n + saleItems(s), 0);
  return {
    day, currency,
    companySales: paidCompany.reduce((n, s) => n + s.total, 0),
    personalSales: paid.filter(s => s.scope === 'personal').reduce((n, s) => n + s.total, 0),
    byMethod, byHistoricalLabel, unrecorded, outstanding: list.filter(s => s.status === 'outstanding').reduce((n, s) => n + s.total, 0),
    openingCash: opening, cashSales: cash, expectedCash: expected, actualCash: actual, variance,
    transactionCount: paidCompany.length, itemCount: items(paidCompany), otherCurrencyCount: all.length - list.length
  };
}
/** 公司首頁「錢箱」格子（全部）：各 Coser 的錢箱合起來看狀況（幣別可能不同，金額不相加） */
function cashBoxesStatus(day, u) {
  if (SB().cashReview) return { label: '待核', fg: 'var(--ink-soft)' };
  const list = sellerCosers(u).map(c => reconcile(day, u, c.id, menuCurrencyOf(c.id, day)));
  const started = list.filter(r => r.openingCash != null);
  if (!started.length) return { label: '未設起始現金', fg: 'var(--ink-soft)' };
  const off = started.filter(r => (r.variance ?? 0) !== 0).length;
  if (off) return { label: `${off} 位有差額`, fg: 'var(--orange-deep)' };
  return started.every(r => r.variance != null) ? { label: '相符 ✓', fg: 'var(--green-deep)' } : { label: '待點收', fg: 'var(--green-deep)' };
}
function coserSummaries(day, u, selected = null) {
  if (SB().cashReview) return [];
  const cur = selected ?? currencyOnDay(day, u);
  return sellerCosers(u).map(c => {
    const paid = visibleSales(u, day, c.id).filter(s => s.status === 'paid' && s.scope === 'company' && s.currency === cur);
    return { coser: c, companySales: paid.reduce((n, s) => n + s.total, 0), transactionCount: paid.length, itemCount: paid.reduce((n, s) => n + saleItems(s), 0) };
  }).sort((a, b) => b.companySales - a.companySales);
}
const isMemberCardOn = cid => !!cid && SB().memberCard.has(cid);
const memberByFan = (fan, cid) => cid ? SB().members.find(m => m.id === `${cid}|${normalizeFan(fan)}`) || null : null;
// 成交時把品名、單價、數量、幣別、折扣、金額存成快照：之後商品改價、改名、刪除都不影響這筆交易（2026-10-27）
function saleCashState(raw, payment, total, cur) {
  const text = String(raw ?? '').trim();
  if (payment !== 'cash' || !text) return {};
  const amount = Number(text);
  if (!/^[0-9]+$/.test(text) || !Number.isSafeInteger(amount)) return { error: '請輸入有效的整數金額。' };
  if (amount < total) return { error: '實收不足，還差 ' + money(total - amount, cur) + '。' };
  return { change: amount - total };
}
function checkout(cart, day, payment, rawMember, rawDebtor, user, currency = 'TWD', discount = 0, cashGiven = '') {
  // 記帳由各 Coser 負責，公司帳號不能記帳（2026-10-21）
  if (user.role !== 'coser' || !user.coserID) fail('這個帳號不能做這個操作。');
  checkDayCurrency(user.coserID, day, currency);
  if (!PAY[payment]) fail('請選收款方式。');
  if (day > today()) fail('不能記還沒到的日期，請改選今天或以前。');
  const items = cart.filter(i => i.quantity > 0);
  if (!items.length) fail('購物車是空的，請先選商品。');
  const lines = [], units = new Map(); let owner = null;
  for (const it of items) {
    const p = productByID(it.productID); const o = p && coserOfProduct(p);
    if (!p || !o) fail('找不到這個商品，請重新整理後再試。');
    if (p.discontinued) fail(`「${p.name}」已停售，要賣請先到「商品」恢復販售。`);
    if (priceWaiting(p.id)) fail(priceReviewMessage);
    if (LIVE && LIVE.rejected.some(o => o.by === user.id && needsRestockProof(o) && o['商品ID'] === p.id))
      fail('原進貨未確認，請先核對進貨與實收，勿重複收款。');
    if (stockRecheck(p.id)) fail('庫存待核對，請同步後重新確認。');
    if (o !== user.coserID) fail('這個帳號不能做這個操作。');
    if (owner && owner !== o) fail('一筆交易只能是同一位 Coser 的商品，請先結清目前的購物車。');
    owner = o;
    const price = priceIn(p, currency);
    if (price == null) fail(`「${p.name}」還沒有${CUR[currency].label}售價（未定價），請先到「我的商品」補上，或換今日菜單幣別。`);
    const total = (units.get(p.id) || 0) + it.quantity;
    if (!Number.isSafeInteger(total)) fail('商品數量不正確。');
    units.set(p.id, total);
    if (!p.digital && p.stock != null && p.stock < total) fail(`「${p.name}」庫存只剩 ${p.stock} 件。`);
    lines.push({ productID: p.id, name: p.name, unitPrice: price, quantity: it.quantity });
  }
  const subtotal = lines.reduce((n, l) => n + l.unitPrice * l.quantity, 0);
  if (!(discount >= 0)) fail('請輸入 0 以上的整數。');
  if (discount > subtotal) fail('折扣不能大於品項合計。');
  const cash = saleCashState(cashGiven, payment, subtotal - discount, currency);
  if (cash.error) fail(cash.error);
  // 2026-11-10：會員＝店鋪會員編號（店鋪登記過的才行）
  const memberKey = isMemberCardOn(owner) ? checkMemberNo(rawMember) : null;
  const debtor = trimOrNull(rawDebtor);
  if (payment === 'credit' && !memberKey && !debtor) fail('賒帳要填名字或聯絡方式，之後才追得到。');
  const id = 'S-' + nowMs().toString(36) + rid();
  // 實體商品每一項寫一筆「銷售」庫存異動（未盤點的也寫，數量記負數）
  for (const l of lines) {
    const p = productByID(l.productID); if (p.digital || !units.has(p.id)) continue;
    const qty = units.get(p.id);
    units.delete(p.id);
    const stockBefore = p.stock ?? null;
    delete p._stockVersion;
    if (p.stock != null) p.stock -= qty;
    SB().movements.push({ id: `${id}-${p.id}`, at: nowMs(), productID: p.id, productName: l.name, kind: '銷售', quantity: -qty, stockBefore, reason: `銷售・${id}`, coserID: owner, byAccount: user.id });
  }
  if (memberKey && !memberByFan(memberKey, owner)) SB().members.push({ id: `${owner}|${memberKey}`, coserID: owner, fanID: memberKey, nickname: '', note: null, level: '尚未分級', discountRate: null, createdAt: nowMs() });
  const sale = {
    id, day, coserID: owner, at: nowMs(), lines, discount, total: subtotal - discount, currency, rate: rateOf(currency, owner, day),
    payment, status: payment === 'credit' ? 'outstanding' : 'paid',
    memberID: memberKey, debtor: payment === 'credit' ? debtor : null, summary: lines.map(l => `${l.name} ×${l.quantity}`).join('・'),
    scope: 'company', byAccount: user.id, settledAt: null
  };
  SB().sales.push(sale);
  return sale;
}
function settle(id, method, user) {
  const s = saleByID(id); if (!s) fail('找不到這筆交易，請重新整理後再試。');
  // 公司可代登記；Coser 只能登記自己那筆（2026-12-05 起對帳在 Coser 個人帳號）
  if (!(user.role === 'company' || (user.role === 'coser' && s.coserID === user.coserID))) fail('這個帳號不能做這個操作。');
  if (s.status !== 'outstanding') fail('這筆款項已經登記收到了。');
  if (!SALE_SETTLE_METHODS.includes(method)) fail('請選收款方式。');
  const at = nowMs();
  if (method === 'cash') checkDayCurrency(s.coserID, dayKey(new Date(at)), s.currency);
  s.status = 'paid'; s.payment = method; delete s.historicalPayment; s.settledAt = at;
}
// 錢箱：每位 Coser 每天一個，金額用那天的今日幣別；公司可代記，Coser 只能記自己的（2026-12-05 起本人在個人帳號對帳輸入）
function setCash(kind, day, cid, amount, user) {
  if (!(user.role === 'company' || (user.role === 'coser' && user.coserID === cid))) fail('這個帳號不能做這個操作。');
  if (!(amount >= 0)) fail('請輸入 0 以上的整數。');
  if (!coser(cid)) fail('找不到這位 Coser。');
  upsertCashBox(day, cid, b => { if (kind === 'opening') b.openingCash = amount; else b.actualCash = amount; });
}
// 庫存異動：盤點（數量＝盤點後的數量）、補貨（＝進貨數量）、銷售（＝負數）各寫一筆，只新增不修改
function recordMovement(p, kind, quantity, reason, user, id = 'M-' + nowMs().toString(36) + rid()) {
  delete p._stockVersion;
  SB().movements.push({ id, at: nowMs(), productID: p.id, productName: p.name, kind, quantity, reason, coserID: coserOfProduct(p) || user.coserID || '', byAccount: user.id });
}
function setStock(id, n, user) {
  if (!(n >= 0)) fail('請輸入 0 以上的整數。');
  const p = ownProduct(id, user); if (p.digital) fail('電子檔不計庫存。');
  p.stock = n; recordMovement(p, '盤點', n, '盤點', user);
}
function restock(id, add, user) {
  if (!(add > 0)) fail('請輸入 0 以上的整數。');
  const p = ownProduct(id, user); if (p.digital) fail('電子檔不計庫存。');
  if (stockRecheck(p.id)) fail('庫存待核對，請同步後重新確認。');
  p.stock = (p.stock ?? 0) + add; recordMovement(p, '補貨', add, '進貨', user);
}
const movementsOf = pid => SB().movements.filter(m => m.productID === pid).reverse();
function ownProduct(id, user) {
  const p = productByID(id); if (!p) fail('找不到這個商品，請重新整理後再試。');
  if (user.role !== 'coser' || coserOfProduct(p) !== user.coserID) fail('這個帳號不能做這個操作。');
  return p;
}
function makeTheme(work, character, tint, coserID, id) {
  const w = (work || '').trim(), c = (character || '').trim();
  if (!w && !c) fail('請填作品或角色名稱。');
  const t = { id, coserID, work: w, character: c, tintHex: PALETTE.includes(tint) ? tint : PALETTE[0] };
  if (SB().themes.some(x => x.coserID === coserID && x.id !== id && themeName(x) === themeName(t))) fail(`已經有「${themeName(t)}」了，直接選它就好。`);
  return t;
}
/** 新增／修改商品（2026-11-20，照 iOS 2026-11-16 定版）：大項目＋小項目＋數量。
 *  品名＝小項目、作品・角色自動對到或新增、類型照大項目猜；檢查照 iOS SalesBook.productDraft(from:) */
function saveProduct(draft, editingID, user) {
  if (user.role !== 'coser' || !user.coserID) fail('這個帳號不能做這個操作。');
  const name = draft.name.trim(); if (!name) fail('請填小項目（完整品名）。');
  if (CURRENCIES.some(c => draft.prices[c] != null && draft.prices[c] < 0) || (draft.stock ?? 0) < 0) fail('請輸入 0 以上的整數。');
  let editing = null;
  if (editingID) editing = ownProduct(editingID, user);
  const category = (draft.category || '').trim();
  const legacy = !!editing && !categoryOf(editing) && !category;
  if (!category && !legacy) fail('請填大項目（例如 寫真、套組、明信片）。');
  if (category.length > 20 || name.length > 40) fail('大項目最多 20 字、小項目最多 40 字。');
  if (SB().products.some(p => p.id !== editingID && coserOfProduct(p) === user.coserID && p.name === name)) fail(`已經有「${name}」了，同一位 Coser 不能有兩個同名商品。`);
  let themeID;
  if (editing && editing.name === name) themeID = editing.themeID; // 名字沒改：顏色照舊
  else {
    const t = themeForItem(name, user.coserID);
    if (t) themeID = t.id;
    else {
      const nt = makeTheme(itemKeyOf(name, category), '', suggestedThemeTint(user.coserID), user.coserID, 'T-' + nowMs().toString(36));
      SB().themes.push(nt); themeID = nt.id;
    }
  }
  const digital = !!draft.digital;
  const kind = legacy ? (digital ? 'photobook' : editing.kind) : kindForCategory(category, digital);
  if (editing) {
    // 改價只改商品本身；已經成交的交易存的是當時的單價，不會跟著變
    const oldStock = editing.stock;
    Object.assign(editing, { themeID, kind, name, category: category || null, digital, stock: digital ? null : draft.stock });
    for (const c of CURRENCIES) editing['price' + c] = draft.prices[c] ?? null;
    // 在編輯畫面改了庫存數字，也算一次盤點
    if (!digital && draft.stock != null && draft.stock !== oldStock) recordMovement(editing, '盤點', draft.stock, '修改商品時盤點', user);
    return editing;
  }
  const p = { id: 'P-' + nowMs().toString(36) + rid(), themeID, kind, name, category: category || null, note: 'Coser 自行建立', stock: digital ? null : draft.stock, digital, discontinued: false };
  for (const c of CURRENCIES) p['price' + c] = draft.prices[c] ?? null;
  SB().products.push(p);
  if (!digital && draft.stock != null) recordMovement(p, '盤點', draft.stock, '新增商品', user);
  return p;
}
function updateTheme(id, work, character, tint, user) {
  const i = SB().themes.findIndex(t => t.id === id); if (i < 0) fail('找不到這個作品・角色，請重新整理後再試。');
  if (user.role !== 'coser' || SB().themes[i].coserID !== user.coserID) fail('這個帳號不能做這個操作。');
  SB().themes[i] = makeTheme(work, character, tint, SB().themes[i].coserID, id);
}
function deleteTheme(id, user) {
  const i = SB().themes.findIndex(t => t.id === id); if (i < 0) fail('找不到這個作品・角色，請重新整理後再試。');
  if (user.role !== 'coser' || SB().themes[i].coserID !== user.coserID) fail('這個帳號不能做這個操作。');
  if (productsIn(id).length) fail('這個作品・角色裡還有商品，請先刪除商品。');
  SB().themes.splice(i, 1);
}
function addMember(fan, nickname, note, user) {
  if (user.role !== 'coser' || !user.coserID) fail('這個帳號不能做這個操作。');
  if (!isMemberCardOn(user.coserID)) fail('會員卡還沒打開，請到「更多」打開會員卡。');
  if (!String(fan ?? '').trim()) fail('請輸入會員編號。');
  const key = checkMemberNo(fan);
  if (memberByFan(key, user.coserID)) fail('這位已經是你的會員了。');
  SB().members.push({ id: `${user.coserID}|${key}`, coserID: user.coserID, fanID: key, nickname: (nickname || '').trim(), note: trimOrNull(note), level: '尚未分級', discountRate: null, createdAt: nowMs() });
}
function updateMember(id, nickname, note, user) {
  const m = SB().members.find(x => x.id === id); if (!m) fail('找不到這位會員。');
  if (user.role !== 'coser' || m.coserID !== user.coserID) fail('這個帳號不能做這個操作。');
  m.nickname = (nickname || '').trim(); m.note = trimOrNull(note);
}
const membersFor = u => u.role !== 'coser' ? [] : SB().members.filter(m => m.coserID === u.coserID);
const memberSales = m => SB().sales.filter(s => !s.pendingReceipt && s.coserID === m.coserID && s.memberID === m.fanID).reverse();
// Notion「累積消費」（台幣）：已收交易換成台幣加總；沒有匯率的外幣交易不算
const memberSpendTWD = m => Math.round(memberSales(m).filter(s => s.status === 'paid' && s.rate != null).reduce((n, s) => n + s.total * s.rate, 0));
function memberSpend(m) { const r = {}; for (const s of memberSales(m)) if (s.status === 'paid') r[s.currency] = (r[s.currency] || 0) + s.total; return r; }
function spendText(sp) { const p = CURRENCIES.filter(c => sp[c] != null).map(c => money(sp[c], c)); return p.length ? '累積 ' + p.join('＋') : '尚無消費'; }
const memberName = m => m.nickname ? `${m.nickname}（${m.fanID}）` : m.fanID;

// ================= 店鋪會員（2026-11-10；照 ShopMembers.swift） =================
// 店鋪管理帳號在女僕店現場登記（問生日、電話）。會員編號 8 碼＝生日月日 4 碼＋電話末 3 碼＋流水號 1 碼，例如 3/1 生、電話末三碼 089 → 0301 089 1；
// 流水號從 1 開始（1～9，第 10 位用 0），同一組前 7 碼已經有人就往下一號。編號發了就不改（之後改生日、電話，編號不變）。
// Coser 打開會員卡後，記帳時輸入同一個會員編號（只能用店鋪登記過的編號）。看得到的消費：店鋪只看店裡（座位結帳），Coser 只看自己身上的。
const shopMembers = () => (S.shopMembers ||= []);
const shopMemberByID = id => shopMembers().find(m => m.id === id) || null;
function normalizeMemberNo(s) { return String(s ?? '').replace(/\D/g, ''); }
/** 座位會員欄的輸入正規化（2026-12-12）：電話照舊只留數字；L 開頭視為 LINE 會員編號（L＋7 碼），保留 L 並統一大寫，不要把 L 削掉 */
function normalizeMemberInput(raw) {
  const t = String(raw ?? '').trim().toUpperCase();
  return /^L\d*$/.test(t) ? t : t.replace(/\D/g, '');
}
/** 資料庫存的會員編號讀進來（2026-12-12 最終審查）：L＋7 碼（LINE 註冊會員）原樣保留，其他照舊只留數字。
 *  原本「店鋪會員」與「座位紀錄」讀進來一律削成數字：L0000001 變 0000001，座位會員欄打 L 碼永遠對不到這位會員 */
function memberCodeFromDb(raw) {
  const t = String(raw ?? '').trim().toUpperCase();
  return /^L\d{7}$/.test(t) ? t : normalizeMemberNo(t);
}
/** 0301 089 1 */
const memberNoText = id => id && /^L\d{7}$/.test(id) ? id : id && id.length === 8 ? `${id.slice(0, 4)} ${id.slice(4, 7)} ${id.slice(7)}` : (id || '');
const MONTH_DAYS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
/** 生日（月日）→ 'MM-DD'；接受 0301、3/1、3-1、3月1日 */
function parseBirthday(raw) {
  const t = String(raw ?? '').trim(); if (!t) fail('請輸入生日（月日 4 碼，例如 3 月 1 日輸入 0301）。');
  let mo, d; const g = t.match(/^(\d{1,2})\s*[\/\-.月]\s*(\d{1,2})\s*日?$/);
  if (g) { mo = +g[1]; d = +g[2]; } else if (/^\d{4}$/.test(t)) { mo = +t.slice(0, 2); d = +t.slice(2); } else fail('生日請輸入月日 4 碼，例如 3 月 1 日輸入 0301。');
  if (!(mo >= 1 && mo <= 12 && d >= 1 && d <= MONTH_DAYS[mo - 1])) fail('生日不是正確的日期，請再確認。');
  return `${pad(mo)}-${pad(d)}`;
}
const birthdayText = b => b ? `${+b.slice(0, 2)} 月 ${+b.slice(3, 5)} 日` : '';
/** 電話：只留數字，8～15 碼（完整號碼） */
function parsePhone(raw) {
  const t = normalizeMemberNo(raw); if (!t) fail('請輸入電話（完整號碼）。');
  if (t.length < 8 || t.length > 15) fail('電話號碼長度不對，請輸入完整號碼。');
  return t;
}
/** 下一個會員編號：前 7 碼＋流水號（1～9、0），用掉的跳過 */
function nextMemberNo(birthday, phone) {
  const prefix = birthday.replace('-', '') + phone.slice(-3);
  for (const c of '1234567890') if (!shopMemberByID(prefix + c)) return prefix + c;
  fail('這組生日＋電話末三碼的會員已經有 10 位，請截圖給巧。');
}
const sameShopMember = (birthday, phone, exceptID = null) => shopMembers().find(m => m.id !== exceptID && m.phone === phone && m.birthday === birthday) || null;
function registerShopMember(form, user, now = nowMs(), publish = true) {
  if (user?.role !== 'shopManager') fail('只有店鋪管理帳號可以登記會員。');
  const birthday = parseBirthday(form.birthday), phone = parsePhone(form.phone);
  const dup = sameShopMember(birthday, phone); if (dup) fail(`這位來賓已經是會員了：${memberNoText(dup.id)}`);
  const name = (form.name || '').trim(); if (!name) fail('請填稱呼。'); // 稱呼必填（2026-12-05 定案：只有備註選填）
  const m = { id: nextMemberNo(birthday, phone), name, birthday, phone, registeredAt: Math.floor(now / 1000) * 1000, registeredBy: user.id, note: trimOrNull(form.note) };
  if (publish) shopMembers().push(m);
  return m;
}
function updateShopMember(id, form, user) {
  if (user?.role !== 'shopManager') fail('只有店鋪管理帳號可以改會員資料。');
  const m = shopMemberByID(id); if (!m) fail('找不到這位會員。');
  const birthday = parseBirthday(form.birthday), phone = parsePhone(form.phone);
  const dup = sameShopMember(birthday, phone, id); if (dup) fail(`這個生日和電話已經是另一位會員：${memberNoText(dup.id)}`);
  const name = (form.name || '').trim(); if (!name) fail('請填稱呼。');
  Object.assign(m, { name, birthday, phone, note: trimOrNull(form.note) });
  return m;
}
/** 記帳、座位結帳輸入的會員編號：空的＝不是會員；要是店鋪登記過的編號（8 碼數字或 L＋7 碼，2026-12-12 起認 L 碼） */
function checkMemberNo(raw) {
  const t = String(raw ?? '').trim(); if (!t) return null;
  const n = normalizeMemberInput(t);
  if (!isMemberCodeShape(n)) fail('會員編號是 8 個數字（例如 03010891）或 L 開頭加 7 個數字（例如 L0000001）。');
  if (!shopMemberByID(n)) fail(`找不到會員編號 ${memberNoText(n)}，請再確認；剛在店裡登記的請重新整理。`);
  return n;
}
/** 輸入框旁邊的提示：none＝沒填、typing＝還沒打完、ok＝找到、bad＝找不到 */
function memberNoState(raw) {
  const n = normalizeMemberNo(raw); if (!n) return 'none';
  if (n.length < 8) return 'typing'; if (n.length > 8) return 'bad';
  return shopMemberByID(n) ? 'ok' : 'bad';
}
/** 店鋪：用客人的電話（完整號碼）或會員編號找會員（2026-11-10：現場通常問電話）。同一支電話可能有好幾位（家人） */
function findShopMembers(raw) {
  const n = normalizeMemberInput(raw); if (n.length < 8) return [];
  return shopMembers().filter(m => m.id === n || m.phone === n).sort((a, b) => cmp(a.id, b.id));
}
/** 座位收款的會員欄：none＝沒填、typing＝還沒打完、checking＝本地名單查不到、正在向後台重抓確認、ok＝找到一位（id）、pick＝這支電話有好幾位要選、bad＝找不到 */
const MEMBER_CODE_SEEN = {};    // 編號 → 第一次本地查不到的時間（去抖：打完停手 900ms 才向後台重抓，避免把電話打到一半誤觸）
const MEMBER_CODE_RECHECK = {}; // 編號 → { st: 'loading'|'done', at }（30 秒內不重複重抓）
function currentMemberInputCode() {
  const sh = U.sheet; if (!sh || typeof sh.member !== 'string') return '';
  return normalizeMemberInput(sh.member);
}
async function startMemberCodeRecheck(n) {
  const cur = MEMBER_CODE_RECHECK[n];
  if (cur && (cur.st === 'loading' || nowMs() - cur.at <= 30000)) return;
  MEMBER_CODE_RECHECK[n] = { st: 'loading', at: nowMs() };
  render();
  try { await liveRefresh(true); } catch (e) { /* 重抓失敗就照原名單判定，不擋操作 */ }
  MEMBER_CODE_RECHECK[n] = { st: 'done', at: nowMs() };
  render();
}
function seatMemberLookup(raw, picked) {
  const n = normalizeMemberInput(raw); if (!n) return { st: 'none', id: null, list: [] };
  const list = findShopMembers(n);
  if (list.length === 1) { delete MEMBER_CODE_SEEN[n]; return { st: 'ok', id: list[0].id, list }; }
  if (list.length > 1) { delete MEMBER_CODE_SEEN[n]; const p = list.find(m => m.id === picked); return { st: p ? 'ok' : 'pick', id: p?.id ?? null, list }; }
  // 2026-12-25 Kevin 拍板（選項 1）：編號格式合格、但本地名單查不到時，先強制向後台重抓一次最新名單再查一次，
  // 重抓後還是沒有才顯示找不到。修「客人剛註冊約 2 分鐘、現場頁面名單還沒更新到就誤判找不到」的缺口。
  if (isMemberCodeShape(n) && LIVE?.token) {
    const rc = MEMBER_CODE_RECHECK[n];
    if (rc?.st === 'loading') return { st: 'checking', id: null, list: [] };
    if (!rc || nowMs() - rc.at > 30000) {
      if (!MEMBER_CODE_SEEN[n]) {
        MEMBER_CODE_SEEN[n] = nowMs();
        setTimeout(() => { delete MEMBER_CODE_SEEN[n]; if (currentMemberInputCode() === n) startMemberCodeRecheck(n); }, 900);
      }
      // L 碼不可能是電話的前半段，可以直接顯示確認中；數字 8 碼可能是電話打到一半，重抓啟動前先照舊提示。
      if (/^L\d{7}$/.test(n)) return { st: 'checking', id: null, list: [] };
    }
  }
  // L 碼打完 8 字元還查不到就是真的沒有這個編號（L 碼不會是電話的前半段，不照數字版留在 typing）
  if (/^L\d{7}$/.test(n)) return { st: 'bad', id: null, list, notNumber: n };
  return { st: n.length < 10 ? 'typing' : 'bad', id: null, list, notNumber: n.length === 8 ? n : null };
}
// Coser：現場一樣問客人電話（2026-11-10）。Coser 的資料裡沒有電話：接資料庫時每次問後端，只拿到會員編號；測試資料直接在這台查
const MEMBER_LOOKUP = {};   // 電話 → { st: 'loading'|'done'|'error', ids, msg }
function startMemberLookup(n) {
  const login = U.user;
  MEMBER_LOOKUP[n] = { st: 'loading' };
  liveFetch('/shop-members/lookup', { phone: n }).then(r => {
    const ids = (r?.members || []).map(memberCodeFromDb).filter(x => x.length === 8);
    // 剛在店裡登記、這台還沒更新到的編號：先記下來，記帳檢查才找得到
    for (const id of ids) if (!shopMemberByID(id)) shopMembers().push({ id, name: '', birthday: null, phone: null, registeredAt: null, registeredBy: null, note: null });
    if (login !== U.user) return; MEMBER_LOOKUP[n] = { st: 'done', ids, at: nowMs() }; render();
  }).catch(e => { if (login !== U.user) return; MEMBER_LOOKUP[n] = { st: 'error', msg: e.message || '查不到', at: nowMs() }; render(); });
}
/** Coser 記帳、新增會員的會員欄：輸入客人電話或會員編號。回傳 st（none/typing/loading/ok/pick/bad/error）、id、list（會員編號） */
function coserMemberLookup(raw, picked) {
  const n = normalizeMemberInput(raw); if (!n) return { st: 'none', id: null, list: [] };
  if (n.length === 8 && shopMemberByID(n)) return { st: 'ok', id: n, list: [n], byNumber: true };
  if (n.length < 8) return { st: 'typing', id: null, list: [] };
  let ids;
  if (LIVE?.token) {
    const c = MEMBER_LOOKUP[n];
    if (!c) { if (n.length < 9) return { st: 'typing', id: null, list: [], notNumber: n.length === 8 ? n : null }; startMemberLookup(n); return { st: 'loading', id: null, list: [] }; }
    if (c.st === 'loading') return { st: 'loading', id: null, list: [] };
    // 查不到或查失敗過 15 秒就再問一次：客人可能剛去櫃檯登記完，或剛才斷網
    if ((c.st === 'error' || !c.ids?.length) && nowMs() - c.at > 15000) { startMemberLookup(n); return { st: 'loading', id: null, list: [] }; }
    if (c.st === 'error') return { st: 'error', id: null, list: [], msg: c.msg };
    ids = c.ids;
  } else ids = shopMembers().filter(m => m.phone === n).map(m => m.id).sort();
  if (ids.length === 1) return { st: 'ok', id: ids[0], list: ids };
  if (ids.length > 1) return ids.includes(picked) ? { st: 'ok', id: picked, list: ids } : { st: 'pick', id: null, list: ids };
  return { st: n.length < 10 ? 'typing' : 'bad', id: null, list: [], notNumber: n.length === 8 ? n : null };
}
/** 會員欄下面的提示（Coser 只看得到會員編號；生日從編號看得出來） */
function coserMemberHint(look, owner, pickAction) {
  let h = '';
  if (look.st === 'ok') {
    const mine = memberByFan(look.id, owner);
    h = `<div class="row g8 cap bold" id="member-no-ok" style="color:var(--green-deep)">${icon('heart', 14)}${mine ? `你的會員：${esc(memberName(mine))}${contactBadge(mine.fanID)}` : `店鋪會員 ${esc(memberNoText(look.id))}・記帳後加入你的會員`}</div>`;
  }
  if (look.list.length > 1) h += `<div class="stack g8" id="member-pick"><div class="cap bold soft">這支電話有 ${look.list.length} 位會員，請選一位：</div>${look.list.map(id => `<button class="paybtn${look.id === id ? ' on' : ''}" id="member-pick-${id}" style="--fg:var(--pink-deep)"${act(pickAction, id)} aria-pressed="${look.id === id}">${icon('heart', 18)}${esc(memberNoText(id))}（${esc(birthdayText(id.slice(0, 2) + '-' + id.slice(2, 4)))}生）</button>`).join('')}</div>`;
  if (look.st === 'bad') h = `<div class="cap bold" id="member-no-bad" style="color:var(--danger)">找不到這支電話或會員編號的會員（要先在店裡登記會員）。</div>`;
  if (look.st === 'typing') h = look.notNumber ? `<div class="cap bold" id="member-no-typing8" style="color:var(--orange-deep)">找不到會員編號 ${esc(memberNoText(look.notNumber))}；如果是電話，請繼續輸入完整號碼。</div>` : `<div class="cap soft">請輸入完整的電話（或 8 碼會員編號）。</div>`;
  if (look.st === 'loading') h = `<div class="cap soft" id="member-no-loading">查詢中…</div>`;
  if (look.st === 'error') h = `<div class="cap bold" id="member-no-bad" style="color:var(--danger)">${esc(look.msg)}，請改輸入會員編號。</div>`;
  return h;
}
/**
 * 一位會員在店裡和各 Coser 身上的消費（Coser 管理帳號的「會員消費」頁，2026-11-10）。台幣：
 * - 店裡＝座位結帳合計（座位費＋加購，賒帳也算，另外列待收）
 * - Coser＝交易紀錄（已收，外幣用當天匯率換台幣；沒有匯率的外幣不算、另外提示）
 */
function memberOverview(id) {
  const visits = shopMemberVisits(id);
  const shop = { total: visits.reduce((n, r) => n + (r.total || 0), 0), count: visits.length, outstanding: visits.filter(r => r.payment === 'credit' && !r.settledAt).reduce((n, r) => n + r.total, 0) };
  const by = new Map();
  for (const sl of SB().sales) {
    if (sl.memberID !== id) continue;
    const row = by.get(sl.coserID) || { coserID: sl.coserID, twd: 0, count: 0, outstanding: 0, noRate: 0 };
    row.count++;
    if (sl.status !== 'paid') row.outstanding += sl.rate != null ? sl.total * sl.rate : 0;
    else if (sl.rate != null) row.twd += sl.total * sl.rate; else row.noRate++;
    by.set(sl.coserID, row);
  }
  const cosers = [...by.values()].map(r => ({ ...r, twd: Math.round(r.twd), outstanding: Math.round(r.outstanding) })).sort((a, b) => b.twd - a.twd);
  const coserTotal = cosers.reduce((n, r) => n + r.twd, 0);
  return { shop, cosers, coserTotal, total: shop.total + coserTotal };
}
/** 店裡（座位結帳）的消費：店鋪管理帳號看得到 */
const shopMemberVisits = id => seatBoard().history.filter(r => r.memberID === id).sort((a, b) => b.closedAt - a.closedAt);
const shopMemberSpend = id => shopMemberVisits(id).reduce((n, r) => n + (r.total || 0), 0);
// ================= Coser 名冊（公司，2026-10-27；照 CoserRoster.swift。2026-12-05 起只檢視，登記／建帳號改由後台） =================
const PLANS = [['10%方案', '10% 方案'], ['40%方案', '40% 方案'], ['女僕方案', '女僕方案'], ['特殊方案', '特殊方案']];
const planLabel = v => PLANS.find(p => p[0] === v)?.[1] ?? v;
const SOCIAL_PLATFORMS = ['Threads', 'Facebook', 'TikTok', 'X', 'YouTube', '小紅書', '其他'];
const MIN_PASSWORD = 6;
const isValidAccount = a => /^[a-z][a-z0-9_-]{2,19}$/.test(a);
const isValidEmail = e => /^[^@\s]+@[^@\s]+\.[^@\s.]+$/.test(e);
const COSER_STATUS = ['合作中', '暫停', '已解約'];
// 社群帳號（Notion「Coser 社群帳號」）：平台選「其他」時另外寫平台名稱
const socialName = so => so.platform === '其他' ? (so.custom || '其他') : so.platform;
const rosterProfile = id => SB().roster.find(r => r.id === id) || null;
const rosterFor = u => u.role === 'company' ? SB().roster : [];
// CoserID（App 內部代號）跟登入帳號（email，照 Notion「Coser 名冊」）分開存；已經用掉的都不能重複
// 2026-12-05 定案：App 內不再登記新 Coser、不建立登入帳號、不設定／重設 Coser 密碼——帳號密碼一律由後台直接分配。
function addContractPhotos(id, srcs, user) {
  if (user.role !== 'company') fail('只有 Coser 管理帳號可以登記 Coser。');
  const r = rosterProfile(id); if (!r) fail('名冊裡找不到這位 Coser。');
  let last = r.photos.reduce((m, x) => Math.max(m, x.page), 0);
  for (const x of srcs) { const o = typeof x === 'string' ? { src: x } : x; r.photos.push({ id: o.id || `${id}-${nowMs().toString(36)}-${last + 1}`, page: ++last, src: o.src }); }
}
function removeContractPhoto(id, photoID, user) {
  if (user.role !== 'company') fail('只有 Coser 管理帳號可以登記 Coser。');
  const r = rosterProfile(id); if (!r) fail('名冊裡找不到這位 Coser。');
  r.photos = r.photos.filter(x => x.id !== photoID).sort((a, b) => a.page - b.page).map((x, i) => ({ ...x, page: i + 1 }));
}

// ================= 畫面狀態 =================
const initialLedgerView = () => ({
  user: null, dataset: 'scenario', section: 'home', stack: [], sheet: null, confirm: null, toast: null, pickedDay: null,
  cart: [], cartMember: '', cartMemberPick: null, cartDebtor: '', homeCoserID: null,
  costumeFilter: 'all', locationFilter: null, costumeSearch: '', recordsKind: 'costume', recordsTab: 'active', recordsSearch: '',
  venueDay: null, showPast: false, themeFilter: null, memberSearch: '', shopMemberSearch: '', memberSpendSearch: '',
  // 首頁、對帳要看哪個幣別（一天有好幾種幣別時）；null＝這天的預設幣別
  reportCur: null,
  // 記帳畫面哪些系列資料夾是打開的（themeID → true/false；沒記錄＝預設），登出才清掉
  openFolders: {}, justOpened: null,
  // 收銀對帳：現金箱看哪位 Coser（錢箱每位 Coser 每天一個）
  cashCoserID: null,
  // 寬螢幕：進記帳時左邊選單自動收起（2026-10-22）
  sideCollapsed: false,
  login: { account: '', password: '', error: null },
  // 女僕班表看哪個月（管理端）
  schedMonth: null
});
const U = initialLedgerView();
const FB = { db: null, items: [] };
const isCompany = () => U.user?.role === 'company';
const isCoserUser = () => U.user?.role === 'coser';
// 帳號角色（2026-11-02）：company＝Coser 管理帳號（原公司管理員）、maidManager＝女僕管理、shopManager＝店鋪管理、coser
const ROLE = {
  company: { label: 'Coser 管理', icon: 'building-2', initial: '管', summary: '' },
  maidManager: { label: '女僕管理', icon: 'coffee', initial: '僕', summary: '' },
  shopManager: { label: '店鋪管理', icon: 'armchair', initial: '店', summary: '' }, // 2026-12-05：更多頁店家管理區塊的說明欄已刪（Yume 定案）
  coser: { label: 'Coser', icon: 'user-round', initial: 'C', summary: '' }
};
// 店鋪座位圖：A、B、C 三欄，每欄 4 個，合計 12 個座位（A1～C4）；畫面版面（2026-12-05 定案）直式 3 直欄 × 4 橫列，上方黑板、下方門口
const SEAT_ROWS = ['A', 'B', 'C'], SEATS_PER_ROW = 4;
const SEAT_LAYOUT = SEAT_ROWS.map(r => Array.from({ length: SEATS_PER_ROW }, (_, i) => `${r}${i + 1}`));
// ===== 店鋪座位：入座計時（照 ShopSeats.swift，2026-11-02） =====
// 點空位入座 → 計時 90 分鐘（2026-11-11 統一，原本 1 小時；跟客人 App 一樣）。開桌時可以輸入客人的電話或會員編號，
// 客人 App 會照會員編號看到自己的座位，結帳後就不再顯示入座。剩 30 分鐘以上綠色、30 分鐘內黃色、5 分鐘內紅色，時間到之後紅色閃爍＋「超時 +MM:SS」。
// 已入座：加購、續座（2026-12-05 定案：一律 90 分鐘，從原本的到期時間往後加）、結帳（座位費＋加購；超時只記錄不加收）。
// 座位費（2026-11-06）：開桌照套餐（200／520）、續座一律 90 分鐘 NT$200（2026-12-05 定案，不分套餐）。入座、續座當下記價格，之後改價不影響已開的桌。
// 加購（2026-12-05 定案）：目錄六項基本款 — 拍立得（一般）獨照／合照各 200、拍立得（數位）獨照／合照各 200、畫盤 150、施魔法 50，固定價；畫面跟 Coser 記帳畫面一樣（女僕資料夾＋色塊格子，點格子 +1、數量圓點 -1）；不算庫存。
// 女僕名單、價格先用測試資料（照 ShopMockData.swift）。
const SEAT_MIN = 60 * 1000;
const SEAT_LEN = 90 * SEAT_MIN, SEAT_HALF = 30 * SEAT_MIN, SEAT_LOW = 5 * SEAT_MIN;
const SEAT_EXT = [90];
const SEAT_FEE_OPEN = 200, SEAT_FEE_EXT = { 90: 200 };
// 開桌套餐（2026-12-04 定案，照後端 PLAN_SEAT_FEE）：200 一般座位／520 女僕套餐；開桌當下選、座位費照套餐記。300 是已取消的暢飲，只剩舊紀錄
// 套餐明細小字（2026-12-05 定案）：只寫組成項目名，不寫各項價格（總價 520 照留）
const SEAT_PLANS = [{ id: '200', fee: 200, label: '一般座位', detail: '入場費' }, { id: '520', fee: 520, label: '女僕套餐', detail: '入場費＋拍立得＋畫盤＋施魔法' }];
// 以整筆座位費辨認套餐，續座每次加 200，不把一般座位的多次續座當成 520。
const seatPlanID = fee => fee % 200 === 120 ? '520' : fee % 200 === 100 ? '300' : '200';
const seatPlanOf = fee => seatPlanID(fee) === '520' ? SEAT_PLANS[1] : SEAT_PLANS[0];
// 手機條碼載具（2026-12-04，只記錄）：「/」開頭＋7 碼（數字、大寫英文字母與 . + -），照財政部手機條碼慣例
const CARRIER_RE = /^\/[0-9A-Z.+\-]{7}$/;
const carrierNorm = v => (v || '').trim().toUpperCase();
const carrierValid = v => { const c = carrierNorm(v); return !c || CARRIER_RE.test(c); };
const SEAT_PRICE_TEXT = `開桌 90 分鐘 ${'NT$'}200・續座 90 分鐘 ${'NT$'}200`;
const extLabel = m => `${m} 分鐘`;
const SEAT_PAY = ['cash', 'transfer', 'linePay', 'jkoPay']; // 2026-12-05 定案：賒帳廢除，原賒帳選項改街口支付（只記錄方式、不串金流；PAY 的 credit 只供歷史紀錄顯示）
// LINE Pay 固定收款連結（夢次元 Yume Verse；固定式，金額由付款人輸入；2026-11-19 Yume 提供）
// 座位結帳選 LINE Pay 時，用這個連結產生 QR Code 並提供「開啟 LINE Pay 付款頁」按鈕；全站只放這一份，要換連結改這裡（2026-11-20）
const LINE_PAY_URL = 'https://qrcodepay.line.me/qr/payment/HRWzUD4zbOuKOdBosAmGllNFOZwSPQnDCwYQYUTP2g00UTOL5wtgHuhhVo1BbZNl';
const LINE_PAY_MERCHANT = '夢次元 Yume Verse'; // 顯示在 QR Code 下方的收款商家名稱
const SEAT_LEVEL = { plenty: '使用中', half: '剩半小時內', low: '快到時間', overtime: '超時' };
const seatLevel = remain => remain > SEAT_HALF ? 'plenty' : remain > SEAT_LOW ? 'half' : remain > 0 ? 'low' : 'overtime';
function seatClock(ms) {
  const t = Math.ceil(Math.abs(ms) / 1000); const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), sec = t % 60;
  const body = h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
  return ms < 0 && t > 0 ? '+' + body : body;
}
// 店家加購目錄固定價，店內拍立得、畫盤與施魔法的分潤為 60%。
// 2026-12-27 定案（2027-01-01 生效）：單點拍立得（一般・數位）200→250；新增基礎加購
// 拍IG動動 350、收藏小影片 550（誰都能點、女僕抽 60%）。兩件都照台灣日期切換，
// 跟後端 seatguard 的固定價檢查同一條規則；新品項 1/1 前不進目錄（kindOf／kindLabel 照舊認得）。
const SHOP_KINDS = [['polaroidSolo', '拍立得（一般）・獨照'], ['polaroidDuo', '拍立得（一般）・合照'], ['digitalSolo', '拍立得（數位）・獨照'], ['digitalDuo', '拍立得（數位）・合照'], ['drawingPlate', '畫盤'], ['magicSpell', '施魔法'], ['igVideo', '拍IG動動'], ['tiktokDance', '收藏小影片']];
const SHOP_KIND_PRICE = { polaroidSolo: 200, polaroidDuo: 200, digitalSolo: 200, digitalDuo: 200, drawingPlate: 150, magicSpell: 50, igVideo: 350, tiktokDance: 550 };
const isSeatCheki = kind => ['polaroidSolo', 'polaroidDuo', 'digitalSolo', 'digitalDuo'].includes(kind);
const CHEKI_250_FROM = '2027-01-01';
const SHOP_KIND_FROM = { igVideo: '2027-01-01', tiktokDance: '2027-01-01' };
const shopKindLive = kind => !SHOP_KIND_FROM[kind] || scheduleToday() >= SHOP_KIND_FROM[kind];
const liveShopKinds = () => SHOP_KINDS.filter(([k]) => shopKindLive(k));
const shopKindPrice = kind => (isSeatCheki(kind) && scheduleToday() >= CHEKI_250_FROM) ? 250 : SHOP_KIND_PRICE[kind];
// 舊裝置會先 liveRestore，再等刷新。只修當前選單，不改舊明細、停用品項、待送資料或女僕出勤。
function restoreSeatChekiCatalog(board) {
  if (!board || !Array.isArray(board.maids) || !Array.isArray(board.items)) return;
  for (const m of board.maids) {
    if (!m.id || m.active === false) continue;
    for (const [kind, name] of SHOP_KINDS) {
      if (!isSeatCheki(kind)) continue;
      const item = board.items.find(i => i.maidID === m.id && i.kind === kind);
      const current = { id: `${m.id}-${kind}`, maidID: m.id, kind, name, price: shopKindPrice(kind) };
      if (!item) board.items.push({ ...current, active: true });
      else if (item.active !== false) Object.assign(item, current, { active: true });
    }
  }
}
const MAX_CHEKI_QTY = 10;
const seatPrintCheki = item => item?.kind === 'polaroidSolo' || item?.kind === 'polaroidDuo';
const seatAddOnMax = item => seatPrintCheki(item) ? MAX_CHEKI_QTY : 99;
// 舊品項：只供舊紀錄解析／寫回，不進店家目錄（2026-12-05 目錄改版後）
const LEGACY_SHOP_KINDS = [['performance', '表演'], ['deluxePhotoSet', '豪華照片組']];
/** 2026-12-05 獨照／合照改版前的拍立得品項：只供舊紀錄解析（kindLabel／kindOf），不進名冊合成（合成照固定價會誤建） */
const RETIRED_SHOP_KINDS = [['polaroid', '拍立得（一般）'], ['digitalPhoto', '拍立得（數位）']];
// 客人 App 基礎互動寫進來的加購品項（2026-11-25）：只用在解析／寫回 Notion 對照，不進店舖加購選單與女僕價格表單（名冊沒有這個價格欄）
// meal＝餐費（2026-12-14，/delivery 自動入帳）：後端入帳列品項欄留空、菜名在明細標題，靠 shopFromNotion 的 mealLineOf 辨識；這裡只供 kindLabel／kindOf 對照，不進目錄、不進名冊合成
const GUEST_ADDON_KINDS = [['mealRitual', '畫盤'], ['meal', '餐費']];
const SHOP_TEST_PRICE = { ...SHOP_KIND_PRICE };
// 2026-11-06：女僕連到 Coser 帳號才能排班。
const SHOP_MAIDS = []; // 本機假資料已清除（2026-12-07）：本機模式女僕名冊從空開始；真名冊走 LIVE 從後端（女僕名冊）來。
const shopTestItems = () => SHOP_MAIDS.flatMap(m => SHOP_KINDS.map(([k, label]) => ({ id: `${m.id}-${k}`, maidID: m.id, kind: k, name: label, price: SHOP_TEST_PRICE[k], active: true })));
const freshSeats = () => ({ sessions: {}, history: [], leaving: {}, cashBoxes: {}, maids: SHOP_MAIDS.map(m => ({ ...m, active: true })), items: shopTestItems(), serial: 0 });
/** 加購畫面的女僕資料夾：照女僕順序，品項照目錄順序（拍立得（一般）・獨照、拍立得（一般）・合照、拍立得（數位）・獨照、拍立得（數位）・合照、畫盤、施魔法）；停售的不列，沒有品項的女僕不列 */
const maidFolders = () => seatBoard().maids.filter(m => m.active !== false).map(m => ({ maid: m, items: SHOP_KINDS.map(([k]) => seatBoard().items.find(i => i.maidID === m.id && i.kind === k && i.active)).filter(Boolean) })).filter(f => f.items.length);
const seatQty = (ss, itemID) => ss.addOns.filter(a => a.itemID === itemID).reduce((n, a) => n + a.quantity, 0);
const seatBoard = () => (S.seats ||= freshSeats());
const seatSession = id => seatBoard().sessions[id] || null;
/** 已結帳、還沒離店的客人（2026-12-04）：結帳後先留在座位圖，拖到門口才清除 */
const seatLeaving = id => (seatBoard().leaving || {})[id] || null;
const seatRemain = (ss, now = nowMs()) => ss.endsAt - now;
const seatAddOnTotal = ss => ss.addOns.reduce((n, a) => n + a.unitPrice * a.quantity, 0);
/** 座位費：開桌＋每次續座（舊資料沒有價格的算 0） */
const seatFee = ss => (ss.openFee ?? 0) + (ss.extensions || []).reduce((n, e) => n + (e.price ?? 0), 0);
const seatTotal = ss => seatFee(ss) + seatAddOnTotal(ss);
// 店內加購與整桌作廢的取消密碼只在後端比對（Cloudflare secret CANCEL_PIN），前端只轉送使用者輸入的值、不存不比。
const cancelledSeatAddons = new WeakMap();
const addonCancellationConfirmed = id => cancelledSeatAddons.get(U.user)?.has(id);
function isStoreAddon(a) {
  return a && a.kind !== 'meal' && Number.isSafeInteger(a.quantity) && a.quantity > 0 &&
    /^ADD-[A-Za-z0-9_-]{1,75}$/.test(a.id) && !/^ADD-DLV[1-9]\d*-[1-9]\d*$/.test(a.id);
}
function canCancelSeatAddon(ss, a, fromTodo = false) {
  if (!LIVE?.token || LIVE.mustChange || !U.user || isReviewStaff() || LIVE.token.startsWith('rs1_')) return false;
  if (!ss || seatSession(ss.seatID) !== ss || ss.closedAt || ss.departedAt || !isStoreAddon(a)) return false;
  return role() === 'shopManager' || (isMaidUser() && !!a.maidID && myMaid()?.id === a.maidID && LMx()?.maid?.maidID === a.maidID);
}
function seatAddonCancelButton(ss, a) {
  if (!canCancelSeatAddon(ss, a)) return '';
  if (addonCancellationConfirmed(a.id)) return '<span class="cap bold">已取消，待同步</span>';
  if (a.completedQty === null || a.completedQty === a.quantity) return '<span class="cap soft">已全數完成</span>';
  const busy = SHOP_TODOS.busy || LIVE.maidBusy || MAID_PENDING_DONE.has(a.id) ||
    (role() === 'shopManager' ? SHOP_TODOS.loading : LIVE.maidLoading);
  return `<button class="cbtn ghost" style="--b:var(--danger)"${act('seatAddonCancel', a.id)}${busy ? ' disabled' : ''}>取消訂單</button>`;
}
/** S02（2026-11-13）：這桌的紀錄（入座、續座、加購照時間排） */
function seatTimeline(ss) {
  const ev = [{ at: ss.startedAt, t: ss.openedBy === 'guest-app' ? '學院 App 入座' : `店員開桌${ss.openedBy ? `（${ss.openedBy}）` : ''}` },
    ...(ss.extensions || []).map(e => ({ at: e.at, t: `續座 ${extLabel(e.minutes)}` })),
    ...(ss.addOns || []).map(a => ({ at: a.addedAt, addon: a, t: `加購 ${a.maidName}・${a.name} ×${a.quantity}` }))].filter(x => x.at || x.addon).sort((a, b) => a.at - b.at);
  return card(`${stitle('這桌的紀錄', ev.length)}<div class="stack" style="gap:6px" id="seat-timeline">${ev.map(x => `<div class="row g8 cap"><b class="num" style="min-width:48px">${x.at ? esc(clockText(x.at)) : '—'}</b><span class="grow">${esc(x.t)}</span>${x.addon ? seatAddonCancelButton(ss, x.addon) : ''}</div>`).join('')}</div>`);
}
/** S03：加購、續座有沒有存到資料庫（接資料庫時） */
function seatSyncNote(ss) {
  if (!LIVE) return '';
  const pending = seatBillPending(ss);
  return `<div class="cap bold" id="seat-sync" style="color:${pending ? 'var(--orange-deep)' : 'var(--green-deep)'}">${pending ? '⏳ 已加在這桌，正在存到資料庫（不用重按）' : '✓ 這桌的資料都已存好'}</div>`;
}
/** 座位費明細：[['開桌', 200], ['續座 90 分鐘', 200], …]（開桌 2026-11-11 起是 90 分鐘，之前是 1 小時，所以只寫「開桌」） */
const seatFeeLines = ss => [...(ss.openFee ? [['開桌', ss.openFee]] : []), ...(ss.extensions || []).filter(e => e.price).map(e => [`續座 ${extLabel(e.minutes)}`, e.price])];
const seatsOccupied = () => Object.keys(seatBoard().sessions).length;
function seatCheck(id, user, draft = false) {
  if (!draft && maidDutyBlocked()) fail(maidDutyMessage());
  if (user?.role !== 'shopManager' && (user !== U.user || !maidOf(user))) fail('帳號無法操作座位。');
  if ((user?.id === 'review:staff' && id !== 'A1') || !SEAT_LAYOUT.flat().includes(id)) fail('找不到這個座位。');
}
const seatNext = p => LIVE ? `${p}-${nowMs().toString(36).toUpperCase()}${rid()}` : `${p}-${++seatBoard().serial}`;
function seatOpen(id, user, now = nowMs(), member = '', plan = '200') {
  seatCheck(id, user);
  if (seatSession(id)) fail('這個座位已經有人入座。');
  // 2026-11-11：開桌時可以帶店鋪會員（選填）。客人 App 照會員編號找「使用中」的座位紀錄
  const memberID = checkMemberNo(member);
  if (memberID) { const other = Object.values(seatBoard().sessions).find(x => x.memberID === memberID); if (other) fail(`這位會員已經在 ${other.seatID} 入座了。`); }
  if (seatBoard().leaving) delete seatBoard().leaving[id]; // 上一桌已結帳還留著的客人：新客人入座就清掉（2026-12-04）
  // 套餐在開桌當下選（2026-12-04 定案）：座位費照套餐（200／520），計時起點就是開桌當下
  const p = SEAT_PLANS.find(x => x.id === String(plan)) || SEAT_PLANS[0];
  return (seatBoard().sessions[id] = { id: seatNext('SEAT'), seatID: id, startedAt: now, endsAt: now + SEAT_LEN, openFee: p.fee, plan: p.id, extensions: [], addOns: [], openedBy: user.id, memberID: memberID || null });
}
/** 事後綁定會員到已入座的座位（2026-12-04，進店流程 (1a)(i)／(2)(i)）：只補會員編號，不動入座／到期時間與費用（綁定不重設計時） */
function seatBind(id, member, user) {
  seatCheck(id, user);
  const ss = seatSession(id); if (!ss) fail('這個座位目前是空位。');
  const memberID = checkMemberNo(member);
  if (!memberID) fail('請先選一位會員。');
  if (ss.memberID) { if (ss.memberID === memberID) return ss; fail('這個座位已經綁了另一位會員。'); }
  const other = Object.values(seatBoard().sessions).find(x => x.memberID === memberID);
  if (other) fail(`這位會員已經在 ${other.seatID} 入座了。`);
  ss.memberID = memberID;
  return ss;
}
function seatExtend(id, minutes, user, now = nowMs()) {
  seatCheck(id, user);
  const ss = seatSession(id); if (!ss) fail('這個座位目前是空位。');
  if (!SEAT_EXT.includes(+minutes)) fail('續座只能選 90 分鐘。');
  ss.endsAt += +minutes * SEAT_MIN; ss.extensions.push({ minutes: +minutes, at: now, price: SEAT_FEE_EXT[+minutes] });
  return ss;
}
function seatAddOn(id, itemID, user, qty = 1, now = nowMs()) {
  seatCheck(id, user);
  const ss = seatSession(id); if (!ss) fail('這個座位目前是空位。');
  const item = seatBoard().items.find(i => i.id === itemID && i.active); const maid = item && seatBoard().maids.find(m => m.id === item.maidID);
  if (!item || !maid || maid.active === false) fail('找不到這個品項。');
  if (isSeatCheki(item.kind) && (!Number.isSafeInteger(qty) || qty < 1 || qty > 99)) fail('拍立得每次請選 1 到 99 張。');
  if (!(qty > 0)) fail('數量要是 1 以上。');
  // 每次確認一筆獨立明細，和 opId 一起存入原有的待送佇列。
  const detailId = LIVE && window.crypto?.randomUUID ? 'ADD-' + window.crypto.randomUUID() : seatNext('ADD') + (LIVE ? rid() + rid() + rid() + rid() + rid() : '');
  ss.addOns.push({ id: detailId, itemID, kind: item.kind, maidID: maid.id, maidName: maid.name, name: item.name, unitPrice: item.price, quantity: qty, addedAt: now });
  return ss;
}
/** 加購減 1 件（數量圓點）；減到 0 就拿掉那一筆。只減店家自己開的列（ADD- 開頭）：客人登記的
 * 基礎互動列數量是客人定的，店家不能從座位圖減它（減了會改寫客人那一列） */
function seatRemoveAddOn(id, itemID, user) {
  seatCheck(id, user);
  const ss = seatSession(id); if (!ss) fail('這個座位目前是空位。');
  const i = ss.addOns.map(a => a.itemID === itemID && a.kind !== 'meal' && String(a.id).startsWith('ADD-') ? itemID : null).lastIndexOf(itemID); if (i < 0) fail('找不到這個品項。');
  if (--ss.addOns[i].quantity <= 0) ss.addOns.splice(i, 1);
  return ss;
}
// 測試工具（網頁測試版）：把剩餘時間直接設好，檢查綠黃紅的切換；不算續座、不留紀錄（照 SeatBoard.testSetRemaining）
const SEAT_TEST = [[1805, '剩 30:05', '綠 → 5 秒後黃'], [305, '剩 05:05', '黃 → 5 秒後紅'], [5, '剩 00:05', '紅 → 5 秒後超時'], [-120, '已超時 2 分', '超時閃爍']];
function seatTestSetRemaining(id, seconds, user, now = nowMs()) {
  seatCheck(id, user);
  const ss = seatSession(id); if (!ss) fail('這個座位目前是空位。');
  ss.endsAt = now + seconds * 1000; return ss;
}
// ===== 女僕管理帳號：營業額、收銀對帳、女僕名冊（照 ShopSeats.swift，2026-11-05） =====
// 比照 Coser 管理帳號：只看帳和對帳、維護女僕名冊，不操作座位。營業額 2026-12-14 起照訂單成立日認列（開座／續座／加購當下，不等結帳）；收款事實維持結帳口徑。
// 錢箱：店裡整天一個；應有現金＝起始現金＋當天現金收款＋當天用現金收回的賒帳。女僕抽成先不算。
const checkMaidManager = u => { if (u?.role !== 'maidManager') fail('只有女僕管理帳號可以做這件事。'); };
const scDay = r => dayKey(new Date(r.closedAt));
const scItems = r => r.addOns.reduce((n, a) => n + a.quantity, 0);
const scOutstanding = r => r.payment === 'credit' && !r.settledAt;
const scPaymentLabel = r => r.paidVia || PAY[r.payment]?.label || (r.total === 0 ? '不用收錢' : UNRECORDED.label);
const shopCheckoutsOn = day => seatBoard().history.filter(r => scDay(r) === day).sort((a, b) => b.closedAt - a.closedAt);
const shopOutstanding = () => seatBoard().history.filter(scOutstanding).sort((a, b) => a.closedAt - b.closedAt);
function shopSummary(day) {
  const list = shopCheckoutsOn(day), b = seatBoard(), rows = new Map();
  for (const m of b.maids) rows.set(m.id, null);
  // 2026-12-14 Yume 定案：營業額改「訂單成立當下」認列，不用等結帳（不可能賒帳）——與原生 Swift summary(day:) 同口徑。
  // 座位費照開座日（開桌費）＋每次續座的成立日分別歸日；加購照加購時間歸日（缺加購時間的舊紀錄退回結帳日／入座日，
  // 與後端 soldItemsByDay 同口徑）。資料照目前入座（sessions）＋結帳紀錄（history）的現況組裝：同一筆座位只會出現在
  // 其中一邊，結帳前後金額不變、不重複計算；被刪掉的紀錄不在清單裡、自然不計。
  // 收款事實維持結帳口徑不動：paid／receivable／received／payments／list（結帳清單）本身。
  // 依加購日列銷售。座位道具、專屬互動及餐費不按服務名稱推估分潤。
  let seatFees = 0, basicAddOns = 0, personalAddOns = 0, itemAddOns = 0, items = 0;
  const countAddOn = a => {
    // 餐費（/delivery 入帳）不是任何女僕的業績：只進當日加購總額與件數，不列女僕業績列
    if (a.kind === 'meal') { items += a.quantity; basicAddOns += a.unitPrice * a.quantity; return; }
    const m = b.maids.find(x => x.id === a.maidID);
    const r = rows.get(a.maidID) || { maidID: a.maidID, name: m?.name || a.maidName, colorHex: m?.colorHex || '9A918A', q: {}, amount: 0 };
    r.q[a.kind] = (r.q[a.kind] || 0) + a.quantity; r.amount += a.unitPrice * a.quantity; rows.set(a.maidID, r);
    items += a.quantity;
    if (a.kind === 'shopItem') itemAddOns += a.unitPrice * a.quantity;
    else if (a.kind === 'shopInteract') personalAddOns += a.unitPrice * a.quantity;
    else basicAddOns += a.unitPrice * a.quantity;
  };
  const countSeat = (startedAt, openFee, extensions, addOns, fallbackDay) => {
    if (dayKey(new Date(startedAt)) === day) seatFees += openFee || 0;
    for (const e of extensions || []) if (dayKey(new Date(e.at)) === day) seatFees += e.price || 0;
    for (const a of addOns || []) {
      const d = a.addedAt > 0 ? dayKey(new Date(a.addedAt)) : fallbackDay;
      if (d === day) countAddOn(a);
    }
  };
  for (const ss of Object.values(b.sessions)) countSeat(ss.startedAt, ss.openFee, ss.extensions, ss.addOns, dayKey(new Date(ss.startedAt)));
  for (const r of b.history) countSeat(r.startedAt, r.openFee, r.extensions, r.addOns, scDay(r));
  const total = seatFees + basicAddOns + personalAddOns + itemAddOns;
  const receivable = list.filter(r => r.payment === 'credit').reduce((n, r) => n + r.total, 0);
  const payments = SEAT_PAY.map(k => { const hit = list.filter(r => r.payment === k); return hit.length ? { payment: k, count: hit.length, amount: hit.reduce((n, r) => n + r.total, 0) } : null; }).filter(Boolean);
  // 已收款照方式拆（固定四列）：結帳方式是四種的照方式算全額；賒帳後來收到的照實際收到方式算（歸結帳日）；自助買單（儲值餘額等）不進四列
  const received = ['cash', 'transfer', 'linePay', 'jkoPay'].map(k => { const hit = list.filter(r => r.payment === k || (r.payment === 'credit' && r.settledPayment === k)); return { payment: k, count: hit.length, amount: hit.reduce((n, r) => n + r.total, 0) }; });
  return { day, list, total, seatFees, addOnTotal: basicAddOns + personalAddOns + itemAddOns, basicAddOns, personalAddOns, itemAddOns, received, paid: list.reduce((n, r) => n + r.total, 0) - receivable, receivable, items, maids: [...rows.values()].filter(Boolean).sort((a, b) => b.amount - a.amount), payments };
}
const shopCashBox = day => (seatBoard().cashBoxes ||= {})[day] || { day, opening: null, actual: null };
// 營業分類（與後端 link.ts 的 INCOME_CATEGORY_OF 同一份規則）：信紙・告白信紙→道具核銷；付費訊息・線上拍立得→線上服務；專屬互動→個人互動；其餘→現場
// 2026-12-10 修復（審查 X-04）：原本畫盤、送餐儀式還歸個人互動；後端 2026-12-07 定案後畫盤是基礎加購（現場），這裡照後端改齊。
const incomeCategoryOf = kind => ({ '信紙': '道具核銷', '告白信紙': '道具核銷', '付費訊息': '線上服務', '線上拍立得': '線上服務', '專屬互動': '個人互動' })[kind] || '現場';
// 店鋪當日的連動分類彙總：書信（照收到時間）→道具核銷、付費訊息（照傳送時間）→線上服務、客人道具核銷（照兌換時間）→道具核銷。
// 本地模式照 MS() 即時算（本地沒有道具核銷紀錄，道具核銷只含書信）；LIVE 模式打後端 /link/shop/day-extras（全店、含道具核銷件數與有定價金額），抓回來前先回零值墊著。
const dayExtrasCache = {};
function dayExtrasOf(day) {
  if (!LIVE) {
    const letters = MS().letters.filter(l => dayKey(new Date(l.at)) === day);
    const msgs = MS().messages.filter(m => dayKey(new Date(m.at)) === day);
    return { letters: { count: letters.length, amount: letters.reduce((n, l) => n + (LETTER_PRICE[l.kind] || 0), 0) }, paidMessages: { count: msgs.length, amount: msgs.length * MSG_PRICE }, itemRedemptions: { count: 0, amount: 0, pricedCount: 0, unpricedCount: 0 } };
  }
  // 2026-12-10 修復（審查 M-05）：這份彙總原本抓到一次就一直用到重新載入頁面；對帳要用它算應有現金，
  // 當天後來才收的現金儲值會一直沒算進去。改成超過 30 秒就在背景重抓（畫面先用手上的，抓到再換）。
  const hit = dayExtrasCache[day];
  if (!hit || nowMs() - hit.at > DAY_EXTRAS_FRESH) liveDayExtras(day);
  return hit || { letters: { count: 0, amount: 0 }, paidMessages: { count: 0, amount: 0 }, itemRedemptions: { count: 0, amount: 0, pricedCount: 0, unpricedCount: 0 }, shopTopups: { count: 0, amount: 0, cashAmount: 0 } };
}
const DAY_EXTRAS_FRESH = 30000, dayExtrasBusy = {}, dayExtrasTried = {};
async function liveDayExtras(day, afterRedeem = false) {
  // 成功核銷後立即重查，避免稍早發出的查詢蓋回核銷前的件數。
  if (!afterRedeem && (dayExtrasBusy[day] || nowMs() - (dayExtrasTried[day] || 0) < 5000)) return;
  const login = U.user, request = {};
  dayExtrasBusy[day] = request; dayExtrasTried[day] = nowMs();
  try {
    const d = await liveFetch(`/link/shop/day-extras?day=${day}`);
    if (login !== U.user || dayExtrasBusy[day] !== request) return;
    dayExtrasCache[day] = { letters: d.letters, paidMessages: d.paidMessages, itemRedemptions: d.itemRedemptions, shopTopups: d.shopTopups || { count: 0, amount: 0, cashAmount: 0 }, at: nowMs() };
    render();
  } catch (e) { /* 拿不到就維持原本的值（沒有就是零值），不擋既有畫面 */ }
  finally { if (dayExtrasBusy[day] === request) delete dayExtrasBusy[day]; }
}
// 2026-12-10 修復（審查 M-05）：櫃檯收的現金儲值會進錢箱，後端當日彙總有回 shopTopups.cashAmount、原生版有加進應有現金，
// 這裡原本沒有取、沒有加——有現金儲值的日子鏡像版會顯示「多錢」。儲值不在座位紀錄裡，本機測試版和後端還沒回來時是 0（跟原生一樣）。
const shopCashTopups = day => (LIVE ? dayExtrasOf(day).shopTopups?.cashAmount || 0 : 0);
const shopCashIncome = day => shopCheckoutsOn(day).filter(r => r.payment === 'cash').reduce((n, r) => n + r.total, 0)
  + seatBoard().history.filter(r => r.settledPayment === 'cash' && r.settledAt && dayKey(new Date(r.settledAt)) === day).reduce((n, r) => n + r.total, 0)
  + shopCashTopups(day);
const shopExpected = day => shopCashBox(day).opening == null ? null : shopCashBox(day).opening + shopCashIncome(day);
const shopDiff = day => { const a = shopCashBox(day).actual, e = shopExpected(day); return a == null || e == null ? null : a - e; };
/** 兩種管理帳號都能登記對帳，女僕個人帳號須當班。 */
const checkCashRegistrar = u => {
  if (['shopManager','maidManager'].includes(u?.role)) return;
  if (u !== U.user || !maidOf(u) || maidDutyBlocked()) fail(maidDutyMessage());
};
/** 對帳登記人選項：當天已公布班表（非草稿）中有班的女僕；沒有公布班表時退回全部在職女僕並標 fallback */
function cashRegistrarOptions(day) {
  const names = [...new Set(PERIODS.flatMap(p => slotMembers(day, p, false).map(x => x.maidName)))].sort(cmp);
  if (names.length) return { names, fallback: false };
  return { names: seatBoard().maids.filter(m => m.active !== false).map(m => m.name).sort(cmp), fallback: true };
}
function shopSetCash(kind, day, amount, user, registrar) {
  checkCashRegistrar(user);
  if (amount != null && !(Number.isInteger(amount) && amount >= 0)) fail('金額要是 0 以上的整數。');
  if (!registrar) fail('請選登記人。');
  const box = { ...shopCashBox(day) }; box[kind] = amount; box[kind === 'opening' ? 'openingRegistrar' : 'actualRegistrar'] = registrar; (seatBoard().cashBoxes ||= {})[day] = box; return box;
}
function shopSettle(id, payment, user, now = nowMs()) {
  checkMaidManager(user);
  const r = seatBoard().history.find(x => x.id === id); if (!r) fail('找不到這筆結帳。');
  if (r.payment !== 'credit') fail('這筆不是賒帳。');
  if (r.settledAt) fail('這筆已經登記收到了。');
  if (!['cash', 'transfer', 'linePay'].includes(payment)) fail('收到錢的方式只能是現金、轉帳或 LINE Pay。');
  Object.assign(r, { settledAt: now, settledPayment: payment, settledBy: user.id }); return r;
}
const maidPrices = id => Object.fromEntries(seatBoard().items.filter(i => i.maidID === id).map(i => [i.kind, i.price]));
const suggestedMaidColor = () => { const used = new Set(seatBoard().maids.map(m => m.colorHex)); return PALETTE.find(h => !used.has(h)) || PALETTE[seatBoard().maids.length % PALETTE.length]; };
function maidValidate(name, prices, exceptID) {
  const n = (name || '').trim(); if (!n) fail('請填女僕名字。');
  if (seatBoard().maids.some(m => m.id !== exceptID && m.name === n)) fail('已經有同名的女僕。');
  for (const [k] of SHOP_KINDS) if (!(Number.isInteger(prices[k]) && prices[k] > 0)) fail('價格要是 1 以上的整數。');
  return n;
}
function maidAdd(name, colorHex, prices, user) {
  checkMaidManager(user);
  const n = maidValidate(name, prices, null), b = seatBoard();
  let k = b.maids.length + 1; while (b.maids.some(m => m.id === `maid-${k}`)) k++;
  const m = { id: LIVE ? `maid-${nowMs().toString(36)}` : `maid-${k}`, name: n, colorHex, active: true }; b.maids.push(m);
  for (const [kind, label] of liveShopKinds()) b.items.push({ id: `${m.id}-${kind}`, maidID: m.id, kind, name: label, price: shopKindPrice(kind), active: true });
  return m;
}
/** 登入帳號（maid.xxx 形式）：女僕ID 是 maid-xxx，與正式 D1 accounts 的登入帳號 maid.xxx 一一對應
 * （2026-12-14 以 D1 accounts 與名冊逐筆核對 25 人全數相符）。只供顯示，不參與任何比對或寫入。 */
const maidLoginAccount = m => (m && /^maid-/.test(m.id || '')) ? 'maid.' + m.id.slice(5) : (m ? m.id : '');
/** 女僕對應的 Coser 帳號（排班用；空白＝不連）。一個 Coser 帳號只能對一位女僕 */
function maidLinkCoser(id, coserID, user) {
  checkMaidManager(user);
  const b = seatBoard(), m = b.maids.find(x => x.id === id); if (!m) fail('找不到這位女僕。');
  const v = (coserID || '').trim().toLowerCase() || null;
  if (v && b.maids.some(x => x.id !== id && x.coserID === v)) fail('這個女僕帳號已經連到另一位女僕。');
  m.coserID = v; return m;
}
function maidUpdate(id, name, colorHex, prices, active, user) {
  checkMaidManager(user);
  const b = seatBoard(), m = b.maids.find(x => x.id === id); if (!m) fail('找不到這位女僕。');
  const n = maidValidate(name, prices, id);
  Object.assign(m, { name: n, colorHex, active: !!active });
  for (const [kind, label] of liveShopKinds()) {
    const it = b.items.find(i => i.maidID === id && i.kind === kind);
    if (it) it.price = shopKindPrice(kind); else b.items.push({ id: `${id}-${kind}`, maidID: id, kind, name: label, price: shopKindPrice(kind), active: true });
  }
  return m;
}
function seatCheckout(id, payment, user, debtor = '', now = nowMs(), member = '', carrier = '', draft = false) {
  seatCheck(id, user, draft);
  const ss = seatSession(id); if (!ss) fail('這個座位目前是空位。');
  if (addonNeedsRefresh(ss.id)) fail('這桌的取消登記還在核對中，請更新座位圖後再結帳。');
  const memberID = checkMemberNo(member) || ss.memberID || null; // 2026-11-10：店鋪會員（選填）；開桌時帶了就沿用（2026-11-11）
  // 載具（2026-12-04，只記錄）：有給就要符合手機條碼格式；沒給（空白）就是略過
  const carrierCode = carrierNorm(carrier);
  if (carrierCode && !CARRIER_RE.test(carrierCode)) fail('載具格式不對：要是「/」開頭加 7 碼（數字、大寫英文字母或 . + -）。');
  const total = seatTotal(ss), name = (debtor || '').trim();
  if (total > 0) { if (!payment) fail('請選收款方式。'); if (!SEAT_PAY.includes(payment)) fail('找不到這個收款方式。'); if (payment === 'credit' && !name) fail('賒帳要填名字或聯絡方式。'); }
  // 結帳沿用入座編號：Notion「座位紀錄」一次入座一筆（2026-11-05）
  const rec = { id: ss.id, seatID: id, startedAt: ss.startedAt, endsAt: ss.endsAt, closedAt: now, openFee: ss.openFee ?? 0, extensions: ss.extensions, addOns: ss.addOns, seatFee: seatFee(ss), total, openedBy: ss.openedBy ?? null, payment: total > 0 ? payment : null, debtor: total > 0 && payment === 'credit' ? name : null, overtimeSeconds: Math.max(0, Math.round((now - ss.endsAt) / 1000)), closedBy: user.id, memberID, carrier: total > 0 && carrierCode ? carrierCode : null };
  if (draft) return rec;
  seatBoard().history.push(rec); delete seatBoard().sessions[id];
  (seatBoard().leaving ||= {})[id] = rec; // 結帳後人還在店裡：座位圖先留著，拖到門口離店才清除（2026-12-04）
  // 女僕端（2026-11-12）：300 方案、有指名、有帶會員 → 女僕端跳出給分（方案、指名之後由客人 App 帶過來）
  if (ss.plan || ss.nominatedMaidID) { rec.plan = ss.plan || null; rec.nominatedMaidID = ss.nominatedMaidID || null; if (!LIVE) recordNominatedVisit(rec, rec.plan, rec.nominatedMaidID); }
  return rec;
}
/** 換座位（2026-12-04，座位圖拖動）：整筆入座跟著人走（入座時間、方案、加購、合計都不變），只有座位號改。
 *  目標是空位＝移動；目標有人＝兩筆交換；目標有還沒離店的客人＝不行，要先請他離店（照 SeatBoard.moveSeat） */
function seatMove(from, to, user) {
  seatCheck(from, user); seatCheck(to, user);
  const b = seatBoard(), ss = b.sessions[from]; if (!ss) fail('這個座位目前是空位。');
  if (from === to) return ss;
  if (seatLeaving(to)) fail('這個座位有人已結帳還沒離店，先請他離店再換座位。');
  delete b.sessions[from];
  const other = b.sessions[to];
  if (other) { other.seatID = from; b.sessions[from] = other; }
  ss.seatID = to; b.sessions[to] = ss;
  return ss;
}
/** 離店清除（2026-12-04，拖到門口）：把已結帳的客人從座位圖拿掉。結帳紀錄已經在 history（寫回去了），這裡只清畫面狀態 */
function seatLeave(id, user) {
  seatCheck(id, user);
  const rec = seatLeaving(id); if (rec) { markDeparted(rec.id); rec.departedAt = Date.now(); } // 標 departedAt 讓 LIVE 寫回「離店時間」跨裝置一致（2026-12-06，缺口 G7）；markDeparted 保留作寫回前即時排除
  if (seatBoard().leaving) delete seatBoard().leaving[id];
}
/** 黑板一鍵清座（2026-12-14 Yume 指示）：按座位圖上方黑板，把「已結帳＋時間已到」的座位一次離店清除。
 *  LIVE 走後端 POST /link/shop/seats-clear-expired——條件由伺服器逐張複核（已結帳、離店時間未寫、
 *  到期時間已過），寫入只有「離店時間」一欄；授權只開這一項（店鋪／女僕管理／女僕個人帳號可用）。
 *  本機模式照同一口徑掃這台的待離店紀錄（endsAt 已過才清，走既有 seatLeave、權限照其守衛）。
 *  清到幾張都有回饋：有清到報張數、沒有可清的也明講，不靜默。 */
async function seatClearExpiredSeats() {
  if (LIVE) {
    await seatFastClear();
    return;
  }
  let n = 0;
  const now = nowMs();
  for (const id of Object.keys(seatBoard().leaving || {})) {
    const rec = seatLeaving(id);
    if (rec && (rec.endsAt ?? Infinity) <= now) { try { seatLeave(id, U.user); n++; } catch (e) { /* 權限照 seatLeave 守衛：擋下的不算清到 */ } }
  }
  show('success', n > 0 ? `已清除 ${n} 張座位` : '目前沒有可清除的座位');
  render();
}
// ===== 女僕店排班、信用分（照 MaidSchedule.swift，2026-11-06 第一階段） =====
// 營業時間 13:00–22:00：2026-12-05 改三班制（早班 13:00–16:00、中班 16:00–19:00、晚班 19:00–22:00）；每班人數上限 2026-12-23 起依星期分開（平日 2 人、週六 3 人、週日早・中 3 人、晚 2 人，見 schedMax）。有女僕排班的日子是營業日，沒有的是公休日。
// 有簽約當女僕的 Coser 帳號（女僕名冊有連到、在店裡）才能排班。店鋪管理、女僕管理兩個帳號都能處理班表。
// 業績只算拍立得、豪華照片組；每工時業績＝業績 ÷ 實際工時（報到到下班）。超過 2 人想排：業績 60%＋信用分 40%（暫行）。
// 信用分：初始 100；班前 24 小時內請假 −5、4 小時內 −10。未到只更新狀態，不扣分。
const PERIODS = ['早班', '中班', '晚班'];
const PERIOD_MIN = { '早班': [13 * 60, 16 * 60], '中班': [16 * 60, 19 * 60], '晚班': [19 * 60, 22 * 60] };
const PERIOD_CODE = { '早班': 'E', '中班': 'M', '晚班': 'L' };
const periodTime = p => { const [a, b] = PERIOD_MIN[p], t = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`; return `${t(a)}–${t(b)}`; };
const periodHours = p => (PERIOD_MIN[p][1] - PERIOD_MIN[p][0]) / 60;
const periodAt = mins => PERIODS.find(p => mins >= PERIOD_MIN[p][0] && mins < PERIOD_MIN[p][1]) || null;
const SHIFT_STATUS = ['草稿', '已排班', '已確認出勤', '已報到', '已下班', '請假', '未到', '已取消'];
const SHIFT_ACTIVE = ['草稿', '已排班', '已確認出勤', '已報到', '已下班'];
const CREDIT_KINDS = ['臨時請假（24 小時內）', '臨時請假（4 小時內）', '未到', '預約放鳥', '更正'];
const SCHED = { version: '2026-12-23 v3（暫行：業績 60%＋信用 40%；每班上限平日 2 人、週六 3 人、週日早・中 3 人、晚 2 人）', credit: 100, leave24: -5, leave4: -10, wPerf: 0.6, wCredit: 0.4, lookback: 90, k: 7, early: 30 * SEAT_MIN, noShowAfter: 30 * SEAT_MIN, deadlineDay: 25, perfKinds: ['polaroidSolo', 'polaroidDuo', 'digitalSolo', 'digitalDuo', 'drawingPlate', 'magicSpell', 'polaroid', 'digitalPhoto'] };
const schedule = () => (S.schedule ||= { availability: [], shifts: [], credits: [] });
const availID = a => `${a.maidID}|${a.day}|${a.period}`;
const shiftStart = (day, p) => { const d = dayDate(day); d.setMinutes(PERIOD_MIN[p][0]); return d.getTime(); };
const shiftEnd = (day, p) => { const d = dayDate(day); d.setMinutes(PERIOD_MIN[p][1]); return d.getTime(); };
const monthDays = mk => { const [y, m] = mk.split('-').map(Number); return Array.from({ length: new Date(y, m, 0).getDate() }, (_, i) => `${mk}-${pad(i + 1)}`); };
/** 這個月的可上班時段幾點截止：上個月 25 日 23:59:59 */
const schedDeadline = mk => { if (mk === '2027-01') return new Date(2026, 11, 28, 23, 59, 59).getTime(); const [y, m] = mk.split('-').map(Number); return new Date(y, m - 2, SCHED.deadlineDay, 23, 59, 59).getTime(); }; // 2027-01 特例：截止延至 2026-12-28 23:59:59（Yume 2026-12-25 定案）
/** 現在可以填哪個月：還沒過截止的最近一個月 */
const fillMonth = (now = nowMs()) => { let mk = shiftMonth(dayKey(new Date(now)).slice(0, 7), 1); if (now > schedDeadline(mk)) mk = shiftMonth(mk, 1); return mk; };
const isScheduleManager = u => u?.role === 'maidManager' || u?.role === 'shopManager';
/** 這個 Coser 帳號對到的女僕（女僕名冊有連到、在店裡）；null＝不能用排班 */
// 雙帳號定案（2026-12-05）：女僕個人版面只對「專屬女僕帳號」觸發（maidAccount 標記，後端 publicAccount／本機示範帳號同欄位）；
    // 同一人另有一般 Coser 帳號（coser.000 型、coserID 相同）時維持 Coser 版面，不再只憑名冊連結判定。
    const maidOf = u => u?.role === 'coser' && u.maidAccount === true && u.coserID ? seatBoard().maids.find(m => m.active !== false && m.coserID === u.coserID.toLowerCase()) || null : null;
const shiftByID = id => schedule().shifts.find(x => x.id === id) || null;
const slotMembers = (day, p, drafts = true) => schedule().shifts.filter(x => x.day === day && x.period === p && SHIFT_ACTIVE.includes(x.status) && (drafts || x.status !== '草稿')).sort((a, b) => cmp(a.maidName, b.maidName));
/** 每班人數上限（2026-12-23 Yume 定案，依星期分開；取代一律 2 人）：平日（週一～週五）2 人、週六 3 人、週日早・中 3 人、晚 2 人 */
const schedMax = (day, p) => { const wd = dayDate(day).getDay(); return wd === 6 ? 3 : wd === 0 ? (p === '晚班' ? 2 : 3) : 2; };
const openSeats = (day, p) => Math.max(0, schedMax(day, p) - slotMembers(day, p).length);
const isBusinessDay = day => schedule().shifts.some(x => x.day === day && SHIFT_ACTIVE.includes(x.status) && x.status !== '草稿');
const myShifts = maidID => schedule().shifts.filter(x => x.maidID === maidID && x.status !== '草稿').sort((a, b) => cmp(a.day, b.day) || (PERIODS.indexOf(a.period) - PERIODS.indexOf(b.period)));
const availOn = (day, p) => schedule().availability.filter(a => a.day === day && a.period === p);
const creditEvents = cid => schedule().credits.filter(e => e.coserID === cid).sort((a, b) => b.at - a.at);
const creditScore = cid => cid ? Math.min(100, Math.max(0, SCHED.credit + schedule().credits.filter(e => e.coserID === cid).reduce((n, e) => n + e.points, 0))) : SCHED.credit;
const workedHours = (x, now = nowMs()) => { if (!x.checkInAt) return 0; const from = Math.max(x.checkInAt, shiftStart(x.day, x.period)); const to = x.checkOutAt ?? Math.min(now, shiftEnd(x.day, x.period)); return Math.max(0, (to - from) / 3600000); };
/** 最近 90 天的業績（拍立得、豪華照片組）和實際工時 */
function maidPerformance(maidID, now = nowMs()) {
  const since = now - SCHED.lookback * 864e5;
  const amount = seatBoard().history.filter(r => r.closedAt >= since && r.closedAt <= now).flatMap(r => r.addOns).filter(a => a.maidID === maidID && SCHED.perfKinds.includes(a.kind)).reduce((n, a) => n + a.unitPrice * a.quantity, 0);
  const hours = schedule().shifts.filter(x => x.maidID === maidID && (x.status === '已報到' || x.status === '已下班') && shiftStart(x.day, x.period) >= since && shiftStart(x.day, x.period) <= now).reduce((n, x) => n + workedHours(x, now), 0);
  return { amount, hours, rate: hours > 0 ? amount / hours : null };
}
const groupRate = (maids, now) => { const all = maids.map(m => maidPerformance(m.id, now)); const h = all.reduce((n, p) => n + p.hours, 0); return h > 0 ? all.reduce((n, p) => n + p.amount, 0) / h : 0; };
const smoothedRate = (maidID, group, now) => { const p = maidPerformance(maidID, now); return (p.amount + SCHED.k * group) / (p.hours + SCHED.k); };
/** 時段熱度：最近 90 天同星期、同班別的店內每小時業績 */
function slotHeat(day, p, now = nowMs()) {
  const since = now - SCHED.lookback * 864e5, wd = dayDate(day).getDay();
  return seatBoard().history.filter(r => { const d = new Date(r.startedAt); return r.closedAt >= since && r.closedAt <= now && d.getDay() === wd && periodAt(d.getHours() * 60 + d.getMinutes()) === p; }).reduce((n, r) => n + r.total, 0) / periodHours(p);
}
/** 這一班的候選人：有填可以、在店裡、連到 Coser 帳號、還沒在這一班；照優先分數排 */
function slotCandidates(day, p, now = nowMs()) {
  const maids = seatBoard().maids, on = new Set(slotMembers(day, p).map(x => x.maidID)), mk = day.slice(0, 7);
  const group = groupRate(maids, now), rates = Object.fromEntries(maids.map(m => [m.id, smoothedRate(m.id, group, now)])), maxRate = Math.max(0, ...Object.values(rates));
  return availOn(day, p).flatMap(a => {
    const m = maids.find(x => x.id === a.maidID && x.active !== false && x.coserID); if (!m || on.has(m.id)) return [];
    const rate = rates[m.id] || 0, perf = maxRate > 0 ? rate / maxRate : 0, credit = creditScore(m.coserID);
    const score = SCHED.wPerf * perf + SCHED.wCredit * credit / 100;
    const assigned = schedule().shifts.filter(x => x.maidID === m.id && x.day.startsWith(mk + '-') && SHIFT_ACTIVE.includes(x.status)).length;
    return [{ maid: m, preferred: a.preferred, score, perf, rate, credit, assigned, reason: `優先分數 ${score.toFixed(2)}（業績 每小時 NT$${Math.round(rate)} → ${perf.toFixed(2)}、信用 ${credit}）・${SCHED.version}` }];
  }).sort((a, b) => (Math.abs(a.score - b.score) > 1e-9 ? b.score - a.score : 0) || a.assigned - b.assigned || (b.preferred - a.preferred) || cmp(a.maid.id, b.maid.id));
}
const newShiftID = (day, p, maidID) => { const base = `SH-${day}-${PERIOD_CODE[p]}-${maidID}`; if (!shiftByID(base)) return base; let n = 2; while (shiftByID(`${base}-${n}`)) n++; return `${base}-${n}`; };
const checkSchedManager = u => { if (!isScheduleManager(u)) fail('只有店鋪管理、女僕管理帳號可以處理班表。'); };
function ownShift(id, user, allowManager) {
  const x = shiftByID(id); if (!x) fail('找不到這個班次。');
  if (allowManager && isScheduleManager(user)) return x;
  const m = maidOf(user); if (!m) fail('只有女僕帳號可以用女僕店排班。');
  if (!personalScheduleRow(x, m)) fail('這不是你的班。');
  return x;
}
/** 填可以上班的時段（整個月一次送出，取代之前送的） */
function submitAvailability(mk, entries, user, now = nowMs()) {
  const m = maidOf(user); if (!m) fail('只有女僕帳號可以用女僕店排班。');
  if (now > schedDeadline(mk)) fail(`${mk} 的可上班時段已經截止，要改請聯絡管理端。`);
  const days = new Set(monthDays(mk)); if (!entries.every(e => days.has(e.day) && PERIODS.includes(e.period))) fail('日期不在這個月。');
  const sc = schedule(); sc.availability = sc.availability.filter(a => !(a.maidID === m.id && a.day.startsWith(mk + '-')));
  const seen = new Set();
  for (const e of [...entries].sort((a, b) => cmp(a.day, b.day) || PERIODS.indexOf(a.period) - PERIODS.indexOf(b.period))) {
    if (seen.has(e.day + e.period)) continue; seen.add(e.day + e.period);
    sc.availability.push({ maidID: m.id, coserID: m.coserID, day: e.day, period: e.period, preferred: !!e.preferred, submittedAt: now, submittedBy: user.id });
  }
}
function shiftConfirm(id, user, now = nowMs()) { const x = ownShift(id, user); if (x.status !== '已排班') fail(`這個班次目前是「${x.status}」，不能這樣操作。`); if (now >= shiftEnd(x.day, x.period)) fail('這一班已經結束了。'); Object.assign(x, { status: '已確認出勤', confirmedAt: now, updatedBy: user.id }); return x; }
function shiftCheckIn(id, user, now = nowMs()) {
  const x = ownShift(id, user, true); if (!['已排班', '已確認出勤'].includes(x.status)) fail(`這個班次目前是「${x.status}」，不能這樣操作。`);
  if (now < shiftStart(x.day, x.period) - SCHED.early) fail('開班前 30 分鐘才能報到。'); if (now >= shiftEnd(x.day, x.period)) fail('這一班已經結束了。');
  return Object.assign(x, { status: '已報到', checkInAt: now, updatedBy: user.id });
}
function shiftCheckOut(id, user, now = nowMs()) { const x = ownShift(id, user, true); if (x.status !== '已報到') fail(`這個班次目前是「${x.status}」，不能這樣操作。`); return Object.assign(x, { status: '已下班', checkOutAt: Math.max(now, x.checkInAt ?? now), updatedBy: user.id }); }
/** 這時候請假會扣幾分：距開班 4 小時內 −10、24 小時內 −5（剛好等於也算）；不扣是 null */
const leavePenalty = (x, now = nowMs()) => { const left = shiftStart(x.day, x.period) - now; return left <= 4 * 3600000 ? ['臨時請假（4 小時內）', SCHED.leave4] : left <= 24 * 3600000 ? ['臨時請假（24 小時內）', SCHED.leave24] : null; };
function addCredit(e) { const sc = schedule(); if (sc.credits.some(c => c.id === e.id)) return null; sc.credits.push({ ruleVersion: SCHED.version, ...e }); return e; }
function shiftLeave(id, reason, user, now = nowMs()) {
  const x = ownShift(id, user); if (!['已排班', '已確認出勤'].includes(x.status)) fail(`這個班次目前是「${x.status}」，不能這樣操作。`);
  const text = (reason || '').trim(); if (!text) fail('請填原因。'); if (now >= shiftStart(x.day, x.period)) fail('已經開班了，不能請假，請直接聯絡管理端。');
  const pen = leavePenalty(x, now);
  Object.assign(x, { status: '請假', leaveAt: now, leaveReason: text, updatedBy: user.id });
  return pen && x.coserID ? addCredit({ id: `CR-${x.id}-leave`, coserID: x.coserID, maidID: x.maidID, at: now, kind: pen[0], points: pen[1], shiftID: x.id, note: text, by: user.id }) : null;
}
/** 產生這個月的班表草稿：熱門時段先排，每班上限依星期（平日 2 人、週六 3 人、週日早・中 3 人、晚 2 人）；已公布的不動，原本的草稿重排 */
function generateSchedule(mk, user, now = nowMs()) {
  checkSchedManager(user); const sc = schedule();
  sc.shifts = sc.shifts.filter(x => !(x.status === '草稿' && x.day.startsWith(mk + '-')));
  const slots = [...new Set(sc.availability.filter(a => a.day.startsWith(mk + '-')).map(a => `${a.day}|${a.period}`))].map(k => { const [day, p] = k.split('|'); return { day, p, heat: slotHeat(day, p, now) }; })
    .sort((a, b) => b.heat - a.heat || cmp(a.day, b.day) || PERIODS.indexOf(a.p) - PERIODS.indexOf(b.p));
  let n = 0;
  for (const sl of slots) for (const c of slotCandidates(sl.day, sl.p, now).slice(0, openSeats(sl.day, sl.p))) {
    sc.shifts.push({ id: newShiftID(sl.day, sl.p, c.maid.id), maidID: c.maid.id, coserID: c.maid.coserID, maidName: c.maid.name, day: sl.day, period: sl.p, status: '草稿', reason: c.reason, createdBy: user.id }); n++;
  }
  return n;
}
function publishSchedule(mk, user) { checkSchedManager(user); const list = schedule().shifts.filter(x => x.status === '草稿' && x.day.startsWith(mk + '-')); if (!list.length) fail('這個月沒有草稿可以公布。'); list.forEach(x => Object.assign(x, { status: '已排班', updatedBy: user.id })); return list.length; }
function assignShift(day, p, maidID, replacing, user, now = nowMs()) {
  checkSchedManager(user); const m = seatBoard().maids.find(x => x.id === maidID && x.active !== false); if (!m) fail('找不到這位女僕。');
  if (!m.coserID) fail('這位女僕還沒連到女僕帳號，請先在女僕名冊填女僕帳號。'); if (now >= shiftEnd(day, p)) fail('這一班已經結束了。');
  if (slotMembers(day, p).some(x => x.maidID === m.id)) fail('她已經在這一班了。'); if (!openSeats(day, p)) fail(`這一班已經 ${schedMax(day, p)} 個人了。`);
  const x = { id: newShiftID(day, p, m.id), maidID: m.id, coserID: m.coserID, maidName: m.name, day, period: p, status: '已排班', substituteFor: replacing || null, reason: replacing ? `補班（${replacing}）` : '管理端加排', createdBy: user.id };
  schedule().shifts.push(x); return x;
}
function cancelShift(id, user) { checkSchedManager(user); const x = shiftByID(id); if (!x) fail('找不到這個班次。'); if (!['草稿', '已排班', '已確認出勤'].includes(x.status)) fail(`這個班次目前是「${x.status}」，不能這樣操作。`); return Object.assign(x, { status: '已取消', updatedBy: user.id }); }
function markNoShow(id, user, now = nowMs()) {
  checkSchedManager(user); const x = shiftByID(id); if (!x) fail('找不到這個班次。');
  if (!['已排班', '已確認出勤'].includes(x.status)) fail(`這個班次目前是「${x.status}」，不能這樣操作。`);
  if (now < shiftStart(x.day, x.period) + SCHED.noShowAfter) fail('開班 30 分鐘後還沒報到，才能標記未到。');
  Object.assign(x, { status: '未到', updatedBy: user.id });
  return null; // 未到僅標記，不寫信用分事件。
}
function adjustCredit(cid, maidID, kind, points, note, user, now = nowMs()) {
  if (kind === '未到') fail('未到只標記，不扣分。');
  checkSchedManager(user); if (!Number.isInteger(points) || !points || Math.abs(points) > 100) fail('分數要是 −100 到 100 之間、不是 0 的整數。');
  const text = (note || '').trim(); if (!text) fail('請填原因。');
  return addCredit({ id: `CR-${nowMs().toString(36).toUpperCase()}${rid()}`, coserID: cid, maidID, at: now, kind, points, shiftID: null, note: text, by: user.id });
}
/** 請假、未到之後還缺人的班（已經補到就不算） */
const vacancies = from => schedule().shifts.filter(x => (x.status === '請假' || x.status === '未到') && x.day >= from && !schedule().shifts.some(y => y.substituteFor === x.id && SHIFT_ACTIVE.includes(y.status)) && openSeats(x.day, x.period) > 0)
  .sort((a, b) => cmp(a.day, b.day) || PERIODS.indexOf(a.period) - PERIODS.indexOf(b.period));
function demoSchedule() {
  // 本機假資料已清除（2026-12-07）：本機模式班表從空開始（沒有假班、假可排時段、假信用分紀錄）；真班表走 LIVE 從後端來。
  return { availability: [], shifts: [], credits: [] };
}
const role = () => U.user?.role ?? 'coser';
const selDay = () => U.pickedDay ?? today();
const isToday = () => selDay() === today();
function selectDay(d) { const t = today(); const x = d > t ? t : d; U.pickedDay = x === t ? null : x; }
const relDay = d => d === today() ? '今天' : d === addDays(today(), -1) ? '昨天' : dayText(d);
const memberCardOn = () => isCoserUser() && isMemberCardOn(U.user?.coserID);
const isWide = () => window.matchMedia('(min-width: 768px)').matches;
const cartCount = () => U.cart.reduce((n, i) => n + i.quantity, 0);
const qtyInCart = id => U.cart.find(i => i.productID === id)?.quantity ?? 0;

// 審查桌使用既有 A1 格與原本操作。權限與金額仍由 Worker 逐筆核對。
const isReviewStaff = () => U.user?.id === 'review:staff';
function sectionsFor() {
  if (isReviewStaff()) return ['seats', 'more'];
  switch (role()) {
    case 'company': return ['home', 'cosers', 'records', 'costumes', 'memberSpend', 'coserStats', 'claims', 'more']; // 2026-12-07：更多加 Coser 業績排名
    case 'maidManager': return ['home', 'schedule', 'maids', 'maidStats', 'seats', 'redeem', 'guestBookings', 'more']; // 2026-12-14（Yume 指示）：女僕管理加「座位圖」，跟店鋪管理同一個 viewSeats（同版面、同功能、同一份資料）；後端未放行 maidManager 的座位操作照原樣保留、被擋項目另行回報，不降級唯讀
    case 'shopManager': return ['seats', ...(storageAllowed() ? ['shopStorage'] : []), 'shopMembers', 'schedule', 'redeem', 'guestBookings', 'qrTopup', 'reconcile', 'more']; // 2026-12-05 22:39：會員管理與收銀對帳再對調（換回來）；2026-12-10 加櫃檯 QR 儲值
    default: return isMaidUser() ? MAID_LAYOUT : ['home', 'checkout', 'inventory', 'bookings', 'mySales', 'reconcile', ...(memberCardOn() ? ['members'] : []), 'claims', 'more'];
  }
}
function tabsFor() {
  if (isReviewStaff()) return ['seats', 'more'];
  switch (role()) {
    case 'company': return ['home', 'cosers', 'records', 'more'];
    case 'maidManager': return ['home', 'seats', 'schedule', 'maids', 'more']; // 2026-12-14（Yume 指示）：座位圖進手機底部分頁，放在營業額（home）與班表（schedule）之間；與記帳端鏡像同批同步（/ledger/ 純前端常設授權）
    case 'shopManager': return ['seats', 'reconcile', 'schedule', 'more']; // 2026-12-05 22:39：收銀對帳回底部分頁、會員管理回「更多」
    default: return isMaidUser() ? ['mHome', 'seats', 'mSched', 'mGuests', 'more'] : ['home', 'checkout', 'inventory', 'bookings', 'more'];
  }
}
// 店務僅限座位、收銀及核銷。管理、整桌取消與店內寄存清單仍不對個人帳號開放。
const MAID_LAYOUT = ['mHome', 'seats', 'mCommission', 'mServices', 'mSched', 'mGuests', 'mMsg', 'reconcile', 'mMe', 'redeem', 'more'];
const personalShopSheets = new Set(['seat', 'maidSeatOpen', 'seatBind', 'seatPay', 'shopCash', 'addonConfirm']);
function maidEntryAllowed(entry) {
  if (!entry) return false;
  if (entry.type === 'section') return MAID_LAYOUT.includes(entry.section);
  if (!myMaid()) return false;
  if (entry.type === 'maidGuest' || entry.type === 'maidToggles') return !!liveG(entry.id);
  return ['maidInteract', 'maidComm', 'maidStory'].includes(entry.type);
}
function maidSheetAllowed(sh) {
  if (!sh || LIVE.mustChange) return false;
  if (sh.type === 'password') return true;
  if (!myMaid()) return false;
  // 本人被指名的實體拍立得完成後只顯示該張的配號結果，沒有店鋪寄存名單與領取操作。
  if (sh.type === 'storage') return storageFlow?.kind === 'print' && storageCurrent(storageFlow)
    && storageFlow.row?.assignedMaidID === myMaid().id;
  if (personalShopSheets.has(sh.type)) return sh.step !== 'seatCancel';
  if (sh.type === 'calendar') return currentSectionName() === 'reconcile';
  if (sh.type === 'maidLetter') return !!ownMaidLetter(sh.id);
  if (sh.type === 'maidMsg') return !!msMsg(sh.id);
  if (sh.type === 'guestInfo') {
    const m = LMx();
    return !!sh.id && [m?.guests, m?.letters, m?.messages, m?.todos?.services].some(rows =>
      rows?.some(row => row.memberCode === sh.id));
  }
  return ['guestGroups', 'rankTable', 'maidRate', 'chekiDeliver', 'avail', 'scheduleHistory'].includes(sh.type);
}
const moreSectionsFor = () => sectionsFor().filter(s => !tabsFor().includes(s) && s !== 'more' && (s !== 'claims' || claimsEntryVisible()));
const SEC_ICON = { shopStorage: 'package', qrTopup: 'qr-code', claims: 'banknote', coserStats: 'chart-column', maidStats: 'chart-column', redeem: 'qr-code', guestBookings: 'calendar-clock', mHome: 'clipboard-list', mCommission: 'coins', mServices: 'sparkles', mSched: 'calendar', mGuests: 'circle-user-round', mMsg: 'mail', mMe: 'user-round', memberSpend: 'heart', shopMembers: 'heart', schedule: 'calendar', maids: 'circle-user-round', seats: 'armchair', cosers: 'id-card', home: 'house', costumes: 'shirt', records: 'clipboard-list', checkout: 'shopping-bag', mySales: 'chart-column', inventory: 'package', reconcile: 'badge-check', members: 'heart', bookings: 'calendar-clock', more: 'circle-ellipsis' };
const SEC_GROUP = { shopStorage: '店鋪', qrTopup: '店鋪', claims: 'Coser', coserStats: 'Coser', maidStats: '女僕', redeem: '店鋪', guestBookings: '店鋪', mHome: '女僕', mCommission: '女僕', mServices: '女僕', mSched: '女僕', mGuests: '女僕', mMsg: '女僕', mMe: '女僕', memberSpend: 'Coser', shopMembers: '店鋪', schedule: '女僕', maids: '女僕', seats: '店鋪', cosers: 'Coser', home: '帳務', checkout: '帳務', reconcile: '帳務', mySales: '帳務', costumes: '服裝與場地', records: '服裝與場地', bookings: '預約', inventory: '商品與會員', members: '商品與會員', more: '帳號' };
function secTitle(s) {
  const c = role() === 'coser';
  if (role() === 'maidManager' && s === 'home') return '營業額';
  if (s === 'maids') return '女僕名冊';
  if (s === 'schedule') return '女僕班表';
  if (s === 'shopStorage') return '店內寄存';
  if (s === 'shopMembers') return '會員管理';
  if (s === 'qrTopup') return '儲值';
  if (s === 'memberSpend') return '會員消費';
  if (s === 'redeem') return '兌換道具';
  if (s === 'guestBookings') return '來賓預約';
  if (s === 'maidStats') return role() === 'maidManager' ? '業績排名' : '女僕業績';
  if (s === 'coserStats') return '業績排名';
  if (s === 'claims') return role() === 'company' ? '請款審核' : '請款';
  const ms = { mHome: '待辦事項', mCommission: '抽成', mServices: '專屬服務', mSched: '排班', mGuests: '我的來賓', mMsg: '訊息與書信', mMe: '我的資料' }[s]; if (ms) return ms;
  return { home: '首頁', costumes: 'Cos服倉庫', records: '預約紀錄', bookings: '預約', checkout: '記帳', mySales: '我的銷售', inventory: c ? '我的商品' : '商品庫存', reconcile: '收銀對帳', members: '會員', cosers: '名冊', seats: '座位圖', more: '更多' }[s];
}
function secShort(s) {
  const c = role() === 'coser';
  return { claims: '請款', coserStats: '業績', maidStats: '業績', mHome: '待辦', mCommission: '抽成', mServices: '專屬服務', mSched: '排班', mGuests: '來賓', mMsg: '訊息', mMe: '我的', memberSpend: '會員', shopMembers: '會員管理', qrTopup: '儲值', schedule: '班表', maids: '名冊', seats: '座位', cosers: '名冊', checkout: '記帳', reconcile: '對帳', inventory: c ? '商品' : '庫存', members: '會員', records: '紀錄', costumes: '服裝', bookings: '預約', mySales: '銷售' }[s] || secTitle(s);
}

// ================= 小元件 =================
Object.assign(ICONS, {
  send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
  armchair: '<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" /> <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" /> <path d="M5 18v2" /> <path d="M19 18v2" />',
  coffee: '<path d="M10 2v2" /> <path d="M14 2v2" /> <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /> <path d="M6 2v2" />',
  coins: '<circle cx="8" cy="8" r="6" /> <path d="M18.09 10.37A6 6 0 1 1 10.34 18" /> <path d="M7 6h1v4" /> <path d="m16.71 13.88.7.71-2.82 2.82" />',
  'user-plus': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <circle cx="9" cy="7" r="4" /> <line x1="19" x2="19" y1="8" y2="14" /> <line x1="22" x2="16" y1="11" y2="11" />',
  'id-card': '<path d="M16 10h2" /> <path d="M16 14h2" /> <path d="M6.17 15a3 3 0 0 1 5.66 0" /> <circle cx="9" cy="11" r="2" /> <rect x="2" y="5" width="20" height="14" rx="2" />',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /> <circle cx="12" cy="13" r="3" />',
  image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2" /> <circle cx="9" cy="9" r="2" /> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 10 0v4" />',
  'wifi-off': '<line x1="2" x2="22" y1="2" y2="22" /> <path d="M8.5 16.5a5 5 0 0 1 7 0" /> <path d="M2 8.82a15 15 0 0 1 4.17-2.65" /> <path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76" /> <path d="M16.85 11.25a10 10 0 0 1 2.22 1.68" /> <path d="M5 13a10 10 0 0 1 5.24-2.76" /> <line x1="12" x2="12.01" y1="20" y2="20" />'
});
const icon = (n, s = 20, sw = 2.2) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const act = (a, p, q) => maidDutyDisabled(a, p) + ` data-a="${a}"${p != null ? ` data-p="${esc(p)}"` : ''}${q != null ? ` data-q="${esc(q)}"` : ''}`;
// 確認鍵取自當時畫面，不能在按下時改抓最新待辦的數量。
const addonDoneAction = (row, action, p, q) => act(action, p, q) + (row.doneKey ? ` data-done-key="${esc(row.doneKey)}"` : '');
const card = (inner, cls = '') => `<section class="card ${cls}">${inner}</section>`;
const stitle = (t, count, tint) => `<div class="stitle"${tint ? ` style="--t:${tint}"` : ''}><span>${esc(t)}</span>${count != null ? `<span class="count${count > 0 ? '' : ' zero'}">${count}</span>` : ''}</div>`;
const empty = (ic, t) => `<div class="empty">${icon(ic, 24)}<span>${esc(t)}</span></div>`;
const info = (l, v, color) => `<div class="info"><span>${esc(l)}</span><b${color ? ` style="color:${color}"` : ''}>${esc(v)}</b></div>`;

// 只依會員編號和有權限讀取的回應標示，姓名一律先 esc，標籤不混入儲存或搜尋用的字串。
const contactBookFlags = new WeakMap();
function contactBadge(code, flagged = false) {
  if (!U.user || isReviewStaff() || code === 'WEB') return '';
  let marked = flagged === true;
  if (!marked && code) {
    if (!LIVE) marked = MS().ratings.some(r => r.memberID === code && r.kind === '舉報歸零');
    else if (contactBookFlags.get(U.user)?.has(code)) marked = true;
    else if (U.user.role === 'shopManager' || U.user.role === 'maidManager')
      marked = SHOP_TODOS.data?.reviewOnly !== true && SHOP_TODOS.data?.reportedContactCodes?.includes(code);
    else if (isMaidUser())
      marked = LMx()?.reportedContactCodes?.includes(code) ?? liveG(code)?.history?.some(r => r.kind === '舉報歸零');
  }
  return marked ? '<span class="contact-report">已舉報私下聯繫</span>' : '';
}
function askContact(title, message, buttons, cancel, reportMember) {
  ask(title, message, buttons, cancel);
  U.confirm.reportMember = reportMember;
}
function contactInfo(label, value, code, flagged) {
  return `<div class="info"><span>${esc(label)}</span><b>${esc(value)}${contactBadge(code, flagged)}</b></div>`;
}
const chip = (title, on, a, p, count) => `<button class="chip${on ? ' on' : ''}"${act(a, p)} aria-pressed="${on}">${esc(title)}${count != null ? `<span class="n">${count}</span>` : ''}</button>`;
const testNotice = () => LIVE ? '' : `<div class="notice">${icon('info', 14)}<span>本機模式：不會真的收款，也不會寫回營運總表。</span></div>`;
const HR = '<hr class="divider">';
// 12/19 起店鋪班表使用已公布的名冊公式照。店鋪無業績排名權限，快照未帶公布旗標，開關須與後端同步。
const MAID_PHOTOS_PUBLISHED = true;
function publicMaidPhoto(id) {
  if (!LIVE || !id || !U.user || isReviewStaff()) return null;
  if (role() === 'shopManager') {
    if (!MAID_PHOTOS_PUBLISHED) return null;
    const src = trimOrNull(seatBoard().maids.find(row => row.id === id)?.photo);
    if (!src) return null;
    try {
      const url = new URL(src);
      return ['https:', 'http:'].includes(url.protocol) && url.hostname ? src : null;
    } catch { return null; }
  }
  // 個人與管理帳號只依總覽、當月排名的公布結果，不能用原始名冊補圖。
  const own = LMx()?.maid;
  if (isMaidUser() && own?.maidID === id && myMaid()?.id === id) return own.photo || null;
  if (!['maidManager', 'company'].includes(role())) return null;
  const month = msCalendarDay(nowMs()).slice(0, 7), d = statsLiveFresh(`rank|${month}`);
  if (!d || d.error || d.month !== month) return null;
  return d.maids?.find(row => row.maidID === id)?.photo || null;
}
function maidAvatar(m, size = 40) {
  const src = publicMaidPhoto(m.id), initial = Array.from((m.name || '').trim())[0] || '?';
  const image = src ? `<img data-maid-avatar src="${esc(src)}" alt="公式照" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block">` : '';
  return `<span class="swatch" style="background:#${esc(m.colorHex || 'A75F78')};width:${size}px;height:${size}px;position:relative;border-radius:50%;overflow:hidden;display:grid;place-items:center;color:#fff;font-weight:900;font-size:${Math.round(size * .42)}px;flex:none">${esc(initial)}${image}</span>`;
}
document.addEventListener('error', e => {
  if (e.target?.matches?.('img[data-maid-avatar]')) e.target.remove();
}, true);
/* 限動照片／Coser 合約照片公布開關（2026-12-10 Yume 定案：邊界三處一併待公布）：
   false 時已發布限動格與 Coser 名冊合約照片區一律顯示占位、不渲染照片本體；
   資料、上傳／刪除功能都不動，後端也同步擋下（STORY_PHOTOS_PUBLISHED／COSER_PHOTOS_PUBLISHED）。
   恢復公布：後端與這裡的開關一起改回 true。 */
const STORY_PHOTOS_PUBLISHED = false;
const COSER_PHOTOS_PUBLISHED = false;
const joinRows = (arr, fn) => arr.map(fn).join(HR);
const btn = (label, a, p, { kind = 'primary', ic, ich, dis, cls = '', style = '' } = {}) => `<button class="btn ${kind} ${cls}"${act(a, p)}${dis ? ' disabled' : ''}${style ? ` style="${style}"` : ''}>${ich || (ic ? icon(ic, 20, 2.6) : '')}<span>${esc(label)}</span></button>`;
const tb = (label, a, p, dis) => `<button class="tb"${act(a, p)}${dis ? ' disabled' : ''}>${esc(label)}</button>`;
const link = (label, a, p, q) => `<button class="link"${act(a, p, q)}>${esc(label)}</button>`;
function inp(bind, { ph = '', cls = '', num = false, type = 'text', enter = null, area = false, upper = false } = {}) {
  const v = getBind(bind) ?? '';
  const id = 'f-' + bind.replace(/\./g, '-');
  const common = `id="${id}" class="input ${cls}" data-bind="${bind}" placeholder="${esc(ph)}" autocomplete="off" autocorrect="off" spellcheck="false"${num ? ' data-num="1" inputmode="numeric"' : ''}${enter ? ` data-enter="${enter}"` : ''}${upper ? ' autocapitalize="characters"' : ' autocapitalize="off"'}`;
  return area ? `<textarea ${common} rows="3">${esc(v)}</textarea>` : `<input ${common} type="${type}" value="${esc(v)}">`;
}
function getBind(path) { let o = U; for (const k of path.split('.')) { if (o == null) return null; o = o[k]; } return o; }
function setBind(path, v) { const ks = path.split('.'); let o = U; for (const k of ks.slice(0, -1)) o = o[k]; o[ks[ks.length - 1]] = v; }

const STATUS = {
  available: { label: '可借用', fg: 'var(--green-deep)', bg: 'var(--green-pale)', icon: 'circle-check' },
  reserved: { label: '已預約', fg: 'var(--orange-deep)', bg: 'var(--orange-pale)', icon: 'calendar-clock' },
  onLoan: { label: '借用中', fg: 'var(--blue-deep)', bg: 'var(--blue-pale)', icon: 'arrow-up-right' },
  overdue: { label: '逾期', fg: 'var(--danger)', bg: 'var(--danger-pale)', icon: 'triangle-alert' },
  suspended: { label: '暫停借用', fg: 'var(--ink-soft)', bg: 'var(--gray-pale)', icon: 'circle-pause' }
};
const badge = (text, fg, bg, ic) => `<span class="badge" style="--fg:${fg};--bg:${bg}">${ic ? icon(ic, 14, 2.6) : ''}${esc(text)}</span>`;
const statusBadge = s => badge(STATUS[s].label, STATUS[s].fg, STATUS[s].bg, STATUS[s].icon);
function dueBadge(st) {
  const O = ['var(--orange-deep)', 'var(--orange-pale)'];
  const m = { overdue: ['var(--danger)', 'var(--danger-pale)', 'triangle-alert'], dueToday: [...O, 'bell'], notStarted: [...O, 'calendar-clock'], returned: ['var(--green-deep)', 'var(--green-pale)', 'circle-check'], cancelled: ['var(--ink-soft)', 'var(--gray-pale)', 'circle-x'] };
  const v = st.k === 'upcoming' ? (st.n <= 1 ? [...O, 'bell'] : ['var(--blue-deep)', 'var(--blue-pale)', 'calendar']) : m[st.k];
  return badge(dueText(st), v[0], v[1], v[2]);
}
const pill = (t, fg, bg) => `<span class="pill" style="color:${fg};background:${bg}">${esc(t)}</span>`;
function photo(c, { w = null, r = 14, code = true, overlay = '' } = {}) {
  const ink = readableInk(c.tintHex);
  const size = w ? `width:${w}px;height:${w}px;` : 'width:100%;aspect-ratio:1;';
  const small = w && w < 60;
  return `<div class="photo" style="${size}border-radius:${r}px;background:linear-gradient(135deg,#${c.tintHex},#${c.tintHex}b8);color:${ink}"><div class="pin">${icon('shirt', small ? 18 : 30, 2)}${code && !(w && w < 44) ? `<span style="font-size:${small ? 12 : 16}px">${esc(c.code)}</span>` : ''}</div>${overlay}</div>`;
}
function avatar(c, s = 40) {
  const hex = c?.colorHex || '9A918A';
  return `<span class="avatar" aria-hidden="true" style="width:${s}px;height:${s}px;border-radius:${Math.round(s * .32)}px;background:#${hex};color:${readableInk(hex)};font-size:${Math.round(s * .45)}px">${esc(c?.initial || '?')}</span>`;
}
const mtile = (title, value, fg = 'var(--ink)', bg = 'var(--cream)') => `<div class="mtile" style="--fg:${fg};--bg:${bg}"><span class="tl">${esc(title)}</span><span class="tv">${esc(value)}</span></div>`;
function jump(section, inner, before) { return `<button style="width:100%;display:block"${act('jump', section, before)}>${inner}</button>`; }
const primaryLabel = (t, ic) => `<span class="btn primary">${icon(ic, 20, 2.6)}<span>${esc(t)}</span></span>`;

function dayPicker(title = '日期', arrows = true) {
  const d = selDay(); const label = dayInfo(d)?.label;
  const cap = title ? (isToday() ? `${title}・今天` : title) : ''; // title 傳空字串＝不顯示標籤（2026-12-05 女僕管理拿掉「營業日期」）
  return `<div class="stack g8"><div class="daypick">
    ${arrows ? `<button class="arrow"${act('dayShift', -1)} aria-label="前一天">${icon('chevron-left', 22, 3)}</button>` : ''}
    <button class="mid"${act('openCalendar')}><span style="color:var(--pink)">${icon('calendar', 22)}</span>
      <span class="grow" style="display:flex;flex-direction:column;gap:1px;min-width:0">${cap ? `<span class="cap bold soft">${esc(cap)}</span>` : ''}
      <b class="ellip" style="font-size:17px;font-weight:900">${esc(dayText(d))}</b>
      ${label ? `<span class="cap bold ellip" style="color:var(--pink-deep)">${esc(label)}</span>` : ''}</span>
      ${arrows ? '' : `<span class="cap bold" style="color:var(--pink)">選日期</span>`}<span class="soft chev">${icon('chevron-down', 16, 2.8)}</span></button>
    ${arrows ? `<button class="arrow"${act('dayShift', 1)} aria-label="後一天"${isToday() ? ' disabled' : ''}>${icon('chevron-right', 22, 3)}</button>` : ''}</div>
    ${isToday() ? '' : `<div class="notToday">${icon('history', 16)}<span class="grow ellip">正在看 ${esc(dayText(d))}，不是今天</span><button style="font-size:14px;font-weight:900;min-height:40px"${act('dayToday')}>回到今天</button></div>`}</div>`;
}
const WD_SHORT = ['日', '一', '二', '三', '四', '五', '六'];
function shiftMonth(mk, n) { const [y, m] = mk.split('-').map(Number); const d = new Date(y, m - 1 + n, 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; }
function monthGrid(month, selected, min, max, pickAct, navAct) {
  const [y, m] = month.split('-').map(Number);
  const startW = new Date(y, m - 1, 1).getDay(); const daysIn = new Date(y, m, 0).getDate(); const t = today();
  let cells = WD_SHORT.map(w => `<span class="wd">${w}</span>`).join('') + '<span></span>'.repeat(startW);
  for (let d = 1; d <= daysIn; d++) {
    const k = `${y}-${pad(m)}-${pad(d)}`; const dis = (min && k < min) || (max && k > max);
    cells += `<button class="${k === selected ? 'on' : ''}${k === t ? ' today' : ''}"${act(pickAct, k)}${dis ? ' disabled' : ''} aria-label="${esc(dayText(k))}">${d}</button>`;
  }
  const prevDis = min && `${shiftMonth(month, -1)}-31` < min, nextDis = max && `${shiftMonth(month, 1)}-01` > max;
  return `<div class="cal card p10"><div class="cal-h"><button class="icon-btn"${act(navAct, -1)}${prevDis ? ' disabled' : ''} aria-label="上個月">${icon('chevron-left', 20, 3)}</button><span>${y}年${m}月</span><button class="icon-btn"${act(navAct, 1)}${nextDis ? ' disabled' : ''} aria-label="下個月">${icon('chevron-right', 20, 3)}</button></div><div class="cal-g">${cells}</div></div>`;
}

/** 預約用月曆：被借走的日子反灰加刪除線、選的區間標粉紅、有預約的日子加藍點 */
function calGrid({ month, min, max, picked = [], range = null, blocked = null, dots = null, pick, nav, idPrefix = 'calday' }) {
  const [y, m] = month.split('-').map(Number);
  const startW = new Date(y, m - 1, 1).getDay(); const daysIn = new Date(y, m, 0).getDate(); const t = today();
  let cells = WD_SHORT.map(w => `<span class="wd">${w}</span>`).join('') + '<span></span>'.repeat(startW);
  for (let d = 1; d <= daysIn; d++) {
    const k = `${y}-${pad(m)}-${pad(d)}`;
    const out = (min && k < min) || (max && k > max);
    const isBlocked = !out && blocked && blocked.has(k);
    const on = picked.includes(k);
    const inRange = !on && range && range[0] && range[1] && k > range[0] && k < range[1];
    const cls = [on ? 'on' : '', k === t ? 'today' : '', isBlocked ? 'blocked' : '', inRange ? 'inrange' : ''].filter(Boolean).join(' ');
    const label = `${dayText(k)}${isBlocked ? '，已經被借走' : ''}${dots && dots.has(k) ? '，有人預約' : ''}`;
    cells += `<button id="${idPrefix}-${k}" class="${cls}"${act(pick, k)}${out || isBlocked ? ' disabled' : ''} aria-label="${esc(label)}" aria-pressed="${on}"><span>${d}</span>${dots && dots.has(k) ? '<i class="dot"></i>' : ''}</button>`;
  }
  const prevDis = min && month <= min.slice(0, 7), nextDis = max && month >= max.slice(0, 7);
  return `<div class="cal card p10"><div class="cal-h"><button class="icon-btn"${act(nav, -1)}${prevDis ? ' disabled' : ''} aria-label="上個月">${icon('chevron-left', 20, 3)}</button><span>${y}年${m}月</span><button class="icon-btn"${act(nav, 1)}${nextDis ? ' disabled' : ''} aria-label="下個月">${icon('chevron-right', 20, 3)}</button></div><div class="cal-g">${cells}</div></div>`;
}

function saleRow(s, showDay = false) {
  const pm = payOf(s); const parts = [];
  if (showDay) { let t = dayText(s.day); const l = dayInfo(s.day)?.label; if (l) t += ' ' + l; parts.push(t); }
  if (s.at != null) parts.push(dayKey(new Date(s.at)) === s.day ? clockText(s.at) : `補記於 ${timeText(s.at)}`);
  parts.push(pm.label); if (s.debtor) parts.push(s.debtor); if (s.memberID) parts.push('會員 ' + s.memberID);
  const p = s.status === 'outstanding' ? pill('待收', 'var(--orange-deep)', 'var(--orange-pale)') : s.scope === 'personal' ? pill('個人收入', 'var(--ink-soft)', 'var(--gray-pale)') : '';
  return `<div class="sale-row"><span class="pm" style="--fg:${pm.fg}">${payIcon(pm, 18)}</span><div class="grow"><div class="bold sub">${esc(s.summary)}</div><div class="cap soft">${esc(parts.join('・'))}</div></div><div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex:none"><b class="sub num" style="color:${s.scope === 'personal' ? 'var(--ink-soft)' : 'var(--ink)'}">${money(s.total, s.currency)}</b>${p}</div></div>`;
}
function loanSubtitle(l) {
  if (l.status === 'returned') return `${dayText(dayKey(new Date(l.returnedAt ?? dayDate(l.lentDay))))} 歸還`;
  if (l.status === 'cancelled') return '預約已取消';
  return diffDays(today(), l.lentDay) > 0 ? `${dayText(l.lentDay)} 開始借` : `應還 ${dayText(l.dueDay)}`;
}
function loanRow(l, showRenter = true) {
  const c = costumeByID(l.costumeID);
  return `<div class="loan-row">${c ? photo(c, { w: 56, r: 12 }) : ''}<div class="grow"><div class="heavy ellip" style="font-size:16px">${esc(c ? costumeDisplay(c) : l.costumeID)}</div><div class="sub ellip">${showRenter ? `<b>${esc(l.renter.name)}</b><span class="soft">・</span>` : ''}<span class="soft">${esc(loanSubtitle(l))}</span></div></div>${dueBadge(dueState(l))}</div>`;
}
function venueRow(b, showCoser = false) {
  const v = VENUES[b.venue]; const c = coser(b.coserID);
  return `<div class="venue-row"><span style="width:56px;height:56px;border-radius:12px;display:grid;place-items:center;color:#fff;background:${vActive(b) ? 'var(--blue)' : 'var(--gray)'};flex:none">${icon(v.icon, 24)}</span><div class="grow"><div class="heavy" style="font-size:16px">${esc(v.label)}</div><div class="sub soft">${esc(relDay(b.day))}・${vTime(b)}</div>${showCoser && c ? `<div class="cap bold" style="color:var(--pink-deep)">${esc(c.shortName)}</div>` : ''}</div>${!vActive(b) ? badge('已取消', 'var(--ink-soft)', 'var(--gray-pale)') : v.qr ? icon('qr-code', 26) : ''}</div>`;
}
function seriesHeader(t, count, trailing = '') {
  return `<div class="series-h"><div class="grow">${t.work && t.character ? `<div class="w ellip">${esc(t.work)}</div><div class="c ellip">${esc(t.character)}</div>` : `<div class="c ellip">${esc(themeName(t))}</div>`}</div>${count != null ? `<span class="cnt">${count} 項</span>` : ''}${trailing}</div>`;
}
const tintVars = hex => `--tint:#${hex};--tink:${readableInk(hex)}`;
const kindLabel = k => `<div class="kind">${icon(KIND[k].icon, 16)}${KIND[k].label}</div>`;
function seriesChip(t, on, a, p) { return `<button class="schip${on ? ' on' : ''}" style="${tintVars(t.tintHex)}"${act(a, p)} aria-pressed="${on}" aria-label="${esc(themeName(t))}"><i></i>${esc(t.character || t.work)}</button>`; }

// ================= 頁面：登入 =================
/** 快速登入（2026-12-05，多筆版）：登出後點清單裡的帳號一鍵回來，每列可移除；測試版直接用測試帳號登入，不另外存密碼 */
function quickLoginCard() {
  const ids = quickAccounts();
  if (!ids.length) return '';
  const row = id => { const acc = ACCOUNTS.find(a => a.id === id); return `<div class="row g8"><button class="demo" style="flex:1" id="quick-login-${esc(id)}"${act('quickLogin', id)}><span class="avatar" style="width:44px;height:44px;border-radius:14px;background:var(--pink-deep);color:#fff">${icon('history', 22)}</span><span class="grow"><b style="font-size:16px">${esc(acc.id)}</b></span><span style="color:var(--pink)">${icon('chevron-right', 20, 3)}</span></button><button class="cbtn ghost" ${act('forgetQuick', id)} aria-label="移除已存的帳號 ${esc(id)}">移除</button></div>`; };
  return card(`<b style="font-size:17px">快速登入</b>${ids.map(row).join('')}`);
}
function viewLogin() {
  const L = U.login;
  if (L.forgot) return viewForgot();
  if (!L.account) { const last = lsGet(LAST_ACCOUNT_KEY); if (last && (!LIVE || onsitePrefill(last))) L.account = last; } // 預填上次帳號
  if (LIVE) return viewLiveLogin();
  const demo = a => {
    const co = a.role !== 'coser';
    return `<button class="demo" id="demo-${esc(a.id)}"${act('demoLogin', a.id)}>${co ? `<span class="avatar" style="width:44px;height:44px;border-radius:14px;background:var(--pink-deep);color:#fff">${icon(ROLE[a.role].icon, 22)}</span>` : avatar(coser(a.coserID), 44)}
      <span class="grow"><span class="row g8"><b style="font-size:16px">${esc(a.displayName)}</b>${pill(maidIdentityLabel(a) ?? ROLE[a.role].label, co ? 'var(--pink-deep)' : 'var(--green-deep)', co ? 'var(--pink-pale)' : 'var(--green-pale)')}</span></span>
      <span style="color:var(--pink)">${icon('chevron-right', 20, 3)}</span></button>`;
  };
  return `<main class="page" style="max-width:560px;padding-top:calc(28px + var(--sat,env(safe-area-inset-top,0px)))">
    <div style="text-align:center;display:flex;flex-direction:column;gap:6px"><div style="font-size:40px;font-weight:900;color:var(--pink);line-height:1.1">Yumeverse</div><div class="t-title">夢次元APP</div></div>
    <div class="proto stack g8"><div><b>網頁版說明：</b>這是 iOS App 的網頁版，畫面和操作跟 App 一樣。資料會存在這個瀏覽器：登出、換帳號、重新整理都還在；要從頭開始，按下面的「重設資料」。不會動到 Notion 或營運總表。</div>${FB.db ? `<button class="cbtn ghost" style="align-self:flex-start"${act('openFeedback')}>${icon('message-square-text', 16)}留下意見</button>` : ''}</div>
    ${liveApiNoteHTML()}
    ${card(`<b style="font-size:17px">點選帳號，直接登入</b>${ACCOUNTS.map(demo).join('')}`)}
    ${quickLoginCard()}
    ${'' /* 2026-11-05：測試資料固定用完整測試情境，登入頁不再顯示選擇 */}
    ${card(`<b style="font-size:17px">或輸入帳號密碼</b>
      <div class="field"><label for="f-login-account" class="cap soft">帳號</label>${inp('login.account', { ph: '例如 company', enter: 'doLogin' })}</div>
      <div class="field"><label for="f-login-password" class="cap soft">密碼</label>${inp('login.password', { ph: '輸入密碼', type: 'password', enter: 'doLogin' })}</div>
      ${L.error ? `<div class="row g8 bold sub" style="color:var(--danger)">${icon('circle-x', 18)}${esc(L.error)}</div>` : ''}
      ${btn('登入', 'doLogin')}<div class="cap soft">忘記密碼請洽店長。</div>`)}
    <div style="text-align:center"><button class="link" id="login-reset"${act('askReset')}>重設資料</button></div>
  </main>`;
}

/** 忘記密碼（2026-11-13）：輸入帳號 → 收驗證碼 → 輸入驗證碼和新密碼 → 直接登入。正式版寄 Email（寄信方式待決定），測試版把驗證碼顯示在畫面上 */
function viewForgot() {
  const F = U.login.forgot, step2 = F.step === 'code';
  const body = step2 ? `<div class="cap soft">${esc(F.info || '驗證碼已送出，10 分鐘內有效。')}</div>
      ${F.testCode ? `<div class="proto" id="forgot-testcode"><b>驗證碼：</b> <b class="num" style="font-size:18px">${esc(F.testCode)}</b><div class="cap soft">接資料庫時，驗證碼會寄到帳號的 Email。</div></div>` : ''}
      <div class="field"><label for="f-login-forgot-code" class="cap soft">6 位數驗證碼</label>${inp('login.forgot.code', { ph: '例如 123456' })}</div>
      <div class="field"><label for="f-login-forgot-password" class="cap soft">新密碼（至少 ${MIN_PASSWORD} 個字）</label>${inp('login.forgot.password', { ph: '新密碼', type: 'password' })}</div>
      <div class="field"><label for="f-login-forgot-password2" class="cap soft">再輸入一次新密碼</label>${inp('login.forgot.password2', { ph: '再輸入一次', type: 'password', enter: 'forgotReset' })}</div>
      ${F.error ? `<div class="row g8 bold sub" style="color:var(--danger)" id="forgot-error">${icon('circle-x', 18)}${esc(F.error)}</div>` : ''}
      ${btn(F.busy ? '處理中…' : '重設密碼並登入', 'forgotReset', null, { dis: F.busy })}
      <div style="text-align:center"><button class="link"${act('forgotSend')}${F.busy ? ' disabled' : ''}>沒收到？重新寄送</button></div>`
    : `<div class="cap soft">輸入登入用的帳號代號或 Email，我們會寄 6 位數驗證碼給你。</div>
      <div class="field"><label for="f-login-forgot-account" class="cap soft">帳號</label>${inp('login.forgot.account', { ph: '帳號代號或 email', enter: 'forgotSend' })}</div>
      ${F.error ? `<div class="row g8 bold sub" style="color:var(--danger)" id="forgot-error">${icon('circle-x', 18)}${esc(F.error)}</div>` : ''}
      ${btn(F.busy ? '寄送中…' : '寄送驗證碼', 'forgotSend', null, { dis: F.busy })}`;
  return `<main class="page" style="max-width:560px;padding-top:calc(28px + var(--sat,env(safe-area-inset-top,0px)))">
    <div style="text-align:center;display:flex;flex-direction:column;gap:6px"><div style="font-size:40px;font-weight:900;color:var(--pink);line-height:1.1">Yumeverse</div><div class="t-title">忘記密碼</div></div>
    ${card(`<b style="font-size:17px">${step2 ? '輸入驗證碼' : '重設密碼'}</b>${body}`)}
    <div style="text-align:center"><button class="link" id="forgot-back"${act('forgotClose')}>回到登入</button></div>
  </main>`;
}
async function forgotSend() {
  const F = U.login.forgot, account = (F.account || '').trim().toLowerCase();
  if (!account) { F.error = '請輸入帳號或 Email。'; return; }
  F.busy = true; F.error = null; render();
  try {
    if (LIVE) {
      const r = await liveFetch('/auth/forgot', { account });
      Object.assign(F, { step: 'code', info: r.to ? `驗證碼已寄到 ${r.to}，10 分鐘內有效。` : r.message, testCode: r.testCode || null });
    } else {
      // 測試版（不接資料庫）：驗證碼在這台產生
      const acc = ACCOUNTS.find(x => x.id === account || (x.email || '').toLowerCase() === account);
      Object.assign(F, { step: 'code', info: '如果這個帳號存在，驗證碼已經送出，10 分鐘內有效。', testCode: null, local: null });
      if (acc) { F.local = { id: acc.id, code: String(100000 + Math.floor(Math.random() * 900000)), until: nowMs() + 15 * 60000, tries: 0 }; F.testCode = F.local.code; }
    }
  } catch (e) { F.error = liveMessage(e); }
  F.busy = false; render();
}
async function forgotReset() {
  const F = U.login.forgot, code = (F.code || '').trim(), pw = F.password || '';
  if (!/^\d{6}$/.test(code)) { F.error = '請輸入 6 位數驗證碼。'; return; }
  if (pw.length < MIN_PASSWORD) { F.error = `新密碼至少要 ${MIN_PASSWORD} 個字。`; return; }
  if (pw !== F.password2) { F.error = '兩次輸入的新密碼不一樣。'; return; }
  F.busy = true; F.error = null; render();
  try {
    if (LIVE) {
      const r = await liveFetch('/auth/reset', { account: F.account.trim().toLowerCase(), code, password: pw });
      U.login.forgot = null;
      const login = await liveStart(r);
      if (!login || login !== U.user) return;
      if (login.role === 'shopManager') saveLiveQuick(F.account.trim().toLowerCase(), pw);
      show('success', '密碼已重設，已登入');
    } else {
      const L = F.local;
      if (!L || L.until < nowMs()) throw new Error('驗證碼過期了，請重新申請。');
      if (L.tries >= 5) throw new Error('驗證碼打錯太多次，請重新申請。');
      if (code !== L.code) { L.tries++; throw new Error(`驗證碼不對（還可以試 ${5 - L.tries} 次）`); }
      const acc = ACCOUNTS.find(x => x.id === L.id); acc.password = pw;
      U.login.forgot = null; signIn(acc); show('success', '密碼已重設，已登入');
    }
  } catch (e) { if (U.login.forgot) { F.error = e.status ? liveMessage(e) : e.message; F.busy = false; } }
  render();
}

/** LIVE 快速登入清單（2026-12-05，多筆版）：帳密只存這台瀏覽器，點一列直接登入，每列可移除；清單空就不顯示 */
function liveQuickCard() {
  const list = liveQuickList();
  if (!list.length) return '';
  const row = q => `<div class="row g8"><button class="demo" style="flex:1" id="live-quick-${esc(q.account)}"${act('liveQuickLogin', q.account)}><span class="avatar" style="width:44px;height:44px;border-radius:14px;background:var(--pink-deep);color:#fff">${icon('history', 22)}</span><span class="grow"><b style="font-size:16px">${esc(q.account)}</b></span><span style="color:var(--pink)">${icon('chevron-right', 20, 3)}</span></button><button class="cbtn ghost" ${act('forgetLiveQuick', q.account)} aria-label="移除已存的帳號 ${esc(q.account)}">移除</button></div>`;
  return card(`<b style="font-size:17px">快速登入</b>${list.map(row).join('')}`);
}
function viewLiveLogin() {
  const L = U.login, pending = ledgerLoginPending();
  return `<main class="page" style="max-width:560px;padding-top:calc(28px + var(--sat,env(safe-area-inset-top,0px)))">
    <div style="text-align:center;display:flex;flex-direction:column;gap:6px"><div style="font-size:40px;font-weight:900;color:var(--pink);line-height:1.1">Yumeverse</div><div class="t-title">夢次元APP</div></div>
    ${pending ? `<div class="live-bar live-warn" id="login-pending">${icon('triangle-alert', 16, 2.4)}<span class="grow">這台還有 ${pending} 筆沒上傳到 Notion，用記帳的那個帳號登入就會自動補送。</span></div>` : ''}
    ${liveApiNoteHTML()}
    ${liveQuickCard()}
    ${card(`<b style="font-size:17px">${IN_APP ? '輸入帳號密碼' : '登入'}</b>
      <div class="sub soft">店鋪與女僕個人帳號皆可登入。女僕帳號不會加入快速登入，共用平板用完請登出。</div>
      <div class="field"><label for="f-login-account" class="cap soft">帳號</label>${inp('login.account', { ph: '帳號代號或 email', enter: 'doLogin' })}</div>
      <div class="field"><label for="f-login-password" class="cap soft">密碼</label>${inp('login.password', { ph: '輸入密碼', type: 'password', enter: 'doLogin' })}</div>
      ${L.error ? `<div class="row g8 bold sub" style="color:var(--danger)" id="login-error">${icon('circle-x', 18)}${esc(L.error)}</div>` : ''}
      ${btn(L.busy ? '登入中…' : '登入', 'doLogin', null, { dis: L.busy })}<div class="cap soft">忘記密碼請洽店長。</div>`)}
  </main>`;
}

// ================= 外框 =================
function badgeFor(s) {
  const u = U.user;
  switch (s) {
    case 'home': return 0; // 2026-12-05：賒帳廢除，首頁不再用待收款項數當徽章
    case 'checkout': return cartCount();
    case 'inventory': return isCoserUser() ? lowStockProducts(u).length : 0;
    case 'bookings': return activeLoans(u).filter(l => { const st = dueState(l); return isOverdue(st) || isDueSoon(st); }).length;
    case 'costumes': return overdueLoans(u).length;
    case 'mHome': case 'mMsg': return maidBadge(s);
    default: return 0;
  }
}
function tabbar() {
  return `<nav class="tabbar" aria-label="主要功能">${tabsFor().map(s => { const b = badgeFor(s); return `<button class="tab${U.section === s ? ' on' : ''}"${act('tab', s)} aria-current="${U.section === s ? 'page' : 'false'}">${icon(SEC_ICON[s], 24, 2.2)}<span>${secShort(s)}</span>${b > 0 ? `<span class="bdg">${b}</span>` : ''}</button>`; }).join('')}</nav>`;
}
function sidebar() {
  const secs = sectionsFor().filter(s => s !== 'claims' || claimsEntryVisible()); const groups = unique(secs.map(s => SEC_GROUP[s])); const u = U.user;
  // 錨點入口（2026-12-14 Yume 定案）：店鋪管理／女僕管理的座位頁下方嵌著待辦事項／快捷打卡／帳務明細三個區塊，
  // 側欄放同名入口跳過去捲到區塊（待辦事項在店鋪區最下、快捷打卡在女僕班表下、帳務明細在帳號區最下），不是獨立頁。
  // 本機模式的座位頁沒有這些區塊（打卡／待辦要接後端），不放入口
  const seatJumps = LIVE && !isReviewStaff() && (role() === 'shopManager' || role() === 'maidManager');
  const jumpItem = (anchor, ic, label, b = 0) => `<button class="side-item"${act('seatJump', anchor)}><span style="color:var(--pink)">${icon(ic, 22)}</span>${label}${b ? `<span class="bdg">${b}</span>` : ''}</button>`;
  let h = `<aside class="sidebar"><div class="brand">Yumeverse<small>${LIVE ? '夢次元記帳' : '夢次元記帳・網頁版'}</small></div>`;
  for (const g of groups) {
    h += `<div class="side-group">${g}</div>`;
    for (const s of secs.filter(x => SEC_GROUP[x] === g)) {
      const b = s === 'checkout' ? cartCount() : maidBadge(s);
      h += `<button class="side-item${U.section === s ? ' on' : ''}"${act('tab', s)}><span style="color:var(--pink)">${icon(SEC_ICON[s], 22)}</span>${esc(secTitle(s))}${b ? `<span class="bdg">${b}</span>` : ''}</button>`;
      if (seatJumps && s === 'schedule') h += jumpItem('seat-block-checkin', 'calendar-clock', '快捷打卡');
    }
    if (seatJumps && g === '店鋪') { const d = SHOP_TODOS.data; h += jumpItem('seat-block-todos', 'clipboard-list', '待辦事項', d ? d.groups.reduce((n, x) => n + x.services.length, 0) : 0); }
    if (seatJumps && g === '帳號') h += jumpItem('seat-block-ledger', 'file-text', '帳務明細');
  }
  const mm = maidOf(u), initial = mm ? mm.name[0] : (isCoserUser() ? (coser(u.coserID)?.initial ?? 'C') : ROLE[u.role].initial);
  h += `<div class="side-foot"><span class="avatar" style="width:38px;height:38px;border-radius:12px;background:var(--pink);color:#fff;font-size:17px">${esc(initial)}</span><div class="grow"><div class="heavy sub ellip">${esc(u.displayName)}</div><div class="cap soft">${esc(maidIdentityLabel(u) ?? (ROLE[u.role].label + '帳號'))}</div></div></div></aside>`;
  return h;
}
function entryTitle(e) {
  if (!e) return secTitle(U.section);
  if (e.type === 'section') return secTitle(e.section);
  if (e.type === 'costume') return costumeByID(e.id)?.code ?? '服裝';
  if (e.type === 'loan') return '借用明細';
  if (e.type === 'member') return '會員';
  if (e.type === 'shopMember') return '會員';
  if (e.type === 'memberSpend') return '會員消費';
  if (e.type === 'maidGuest') return '來賓詳情';
  if (e.type === 'maidToggles') return '互動菜單';
  if (e.type === 'maidInteract') return '互動設定';
  if (e.type === 'maidComm') return `${e.id}細項`;
  if (e.type === 'maidStory') return '限動發布';
  if (e.type === 'coserDay') return 'Coser 業績';
  if (e.type === 'coserDayDetail') return `${coser(e.id)?.shortName ?? ''} 業績`;
  if (e.type === 'productDay') return '商品販售數量';
  return '';
}
function currentContent() {
  // 快照更新、返回與舊畫面殘留的路徑也須重新核對。
  if (isMaidUser() && (!MAID_LAYOUT.includes(U.section) || !U.stack.every(maidEntryAllowed))) {
    U.section = 'mHome'; U.stack = []; U.sideCollapsed = false;
  }
  const top = U.stack[U.stack.length - 1];
  let r;
  if (!top) r = sectionView(U.section);
  else if (top.type === 'section') r = sectionView(top.section);
  else if (top.type === 'costume') r = viewCostumeDetail(top.id);
  else if (top.type === 'loan') r = viewLoanDetail(top.id);
  else if (top.type === 'shopMember') r = viewShopMemberDetail(top.id);
  else if (top.type === 'memberSpend') r = viewMemberSpendDetail(top.id);
  else if (top.type === 'maidGuest') r = viewMsGuestDetail(top.id);
  else if (top.type === 'maidToggles') r = viewMsToggles(top.id);
  else if (top.type === 'maidInteract') r = viewMsInteractSettings();
  else if (top.type === 'maidComm') r = viewMsCommissionDetail(top.id);
  else if (top.type === 'maidStory') r = viewMsStory();
  else if (top.type === 'coserDay') r = viewCoserDay();
  else if (top.type === 'coserDayDetail') r = viewCoserDayDetail(top.id);
  else if (top.type === 'productDay') r = viewProductDay();
  else r = viewMemberDetail(top.id);
  r.key = top ? `${top.type}-${top.id || top.section}` : U.section;
  if (top) r.backLabel = entryTitle(U.stack[U.stack.length - 2]);
  return r;
}
function sectionView(s) {
  if (isMaidUser() && !MAID_LAYOUT.includes(s)) s = 'mHome';
  if (LIVE && isMaidUser() && s !== 'more' && !myMaid()) {
    if (LIVE.refreshing) return { title: secTitle(s), cls: 'narrowcol', html: maidDutyBanner() + card('<div class="sub soft">正在讀取個人資料…</div>') };
    return { title: secTitle(s), cls: 'narrowcol', html: maidDutyBanner() + card('<div class="sub soft">尚未取得女僕名冊，請至「更多」重新整理。</div>') };
  }
  switch (s) {
    case 'home': return isCompany() ? viewCompanyHome() : isCoserUser() ? viewCoserHome() : role() === 'maidManager' ? viewMaidHome() : viewStaffHome();
    case 'mHome': return viewMsHome();
    case 'mCommission': return viewMsCommission();
    case 'mServices': return viewMsInteractSettings(true);
    case 'mSched': return viewMsSchedule();
    case 'mGuests': return viewMsGuests();
    case 'mMsg': return viewMsMessages();
    case 'mMe': return viewMsMe();
    case 'maids': return viewMaidRoster();
    case 'schedule': return viewSchedule();
    case 'seats': return isMaidUser() ? viewMaidSeats() : viewSeats();
    case 'shopStorage': return viewStorage();
    case 'shopMembers': return viewShopMembers();
    case 'qrTopup': return viewQrTopup();
    case 'redeem': return viewRedeem();
    case 'guestBookings': return viewGuestBookings();
    case 'memberSpend': return viewMemberSpend();
    case 'checkout': return viewCheckout();
    case 'reconcile': return (role() === 'shopManager' || isMaidUser()) ? viewShopReconcile() : viewReconcile();
    case 'maidStats': return viewShopMaidStats();
    case 'coserStats': return viewCoserStats();
    case 'claims': return role() === 'company' ? viewClaimsReview() : viewCoserClaims();
    case 'costumes': return viewCostumes();
    case 'records': return viewRecords();
    case 'bookings': return viewBookings();
    case 'inventory': return viewProducts();
    case 'mySales': return viewSalesHistory();
    case 'members': return viewMembers();
    case 'cosers': return viewRoster();
    default: return viewMore();
  }
}
// 隨當前最上層畫面提供登出，不依賴側欄或「更多」。
function maidSignOutButton() {
  return `<button type="button" class="cbtn ghost" style="flex:none;min-height:44px;white-space:nowrap;--b:var(--danger);background:#fff" id="maid-sign-out"${act('askSignOut')}>登出</button>`;
}
function viewShell() {
  if (isMaidUser()) {
    if (U.sheet && !maidSheetAllowed(U.sheet)) U.sheet = null;
  }
  const wide = isWide(); const c = currentContent();
  const back = U.stack.length ? `<button class="back-btn"${act('back')}>${icon('chevron-left', 24, 3)}<span class="ellip" style="max-width:110px">${esc(c.backLabel)}</span></button>` : '';
  const fb = FB.db && !isMaidUser() ? `<button class="icon-btn"${act('openFeedback')} aria-label="意見回饋" title="意見回饋">${icon('message-square-text', 22)}</button>` : '';
  const sideBtn = wide ? `<button class="icon-btn"${act('toggleSide')} aria-label="${U.sideCollapsed ? '顯示側邊欄' : '收起側邊欄'}" title="${U.sideCollapsed ? '顯示側邊欄' : '收起側邊欄'}">${icon(U.sideCollapsed ? 'panel-left-open' : 'panel-left-close', 22)}</button>` : '';
  return `<div class="shell ${wide ? 'wide' : 'narrow'}">${wide && !U.sideCollapsed ? sidebar() : ''}<div class="main"><header class="topbar"><div class="topbar-in">${sideBtn}${back}<h1>${esc(c.title)}</h1>${c.right || ''}${fb}${isMaidUser() && !U.sheet && !U.confirm ? maidSignOutButton() : ''}</div></header>${maidLedgerNotice()}${liveBar()}<main class="page ${c.cls || ''}" id="pg-${esc(c.key)}">${c.html}</main></div></div>${wide ? '' : tabbar()}${c.after || ''}`;
}

// 尚無本人快照時不顯示空帳金額。讀到實際交易後才判斷是否待核。
function salesLoadingPage(title) {
  const message = LIVE?.lastError ? '銷售資料尚未讀取成功，請重新整理。' : '正在讀取銷售資料…';
  return { title, html: card(`<div role="status">${message}</div>`), cls: 'narrowcol' };
}

// ================= 公司首頁 =================
function viewCompanyHome() {
  if (SB().awaitingSnapshot) return salesLoadingPage('首頁');
  const u = U.user, cid = U.homeCoserID, day = selDay();
  const s = reconcile(day, u, cid, reportCurrency(cid)), daySales = visibleSales(u, day, cid), outstanding = outstandingSales(u, cid);
  const sc = coser(cid); const dn = isToday() ? '今天' : '當天';
  const cosers = sellerCosers(u);
  const filter = cosers.length > 1 ? `<div class="hscroll">${[null, ...cosers].map(c => { const on = U.homeCoserID === (c?.id ?? null); return `<button class="coser-chip${on ? ' on' : ''}"${act('homeCoser', c?.id ?? '')} aria-pressed="${on}">${c ? avatar(c, 28) : `<span style="width:28px;height:28px;display:grid;place-items:center">${icon('package', 18)}</span>`}${esc(c ? c.shortName : '全部')}</button>`; }).join('')}</div>` : '';
  const numTile = (t, v, fg, bg, cls = '', actName = null) => `<div class="tile${cls ? ' ' + cls : ''}${actName ? ' tap' : ''}" style="--fg:${fg};--bg:${bg}"${actName ? act(actName) : ''}><span class="tl">${esc(t)}</span><span class="tv">${esc(v)}</span></div>`;
  // 2026-12-05：公司不再有錢箱格子（錢箱是各 Coser 個人的，在個人帳號對帳）；首頁數字改純顯示、不跳對帳
  // 「全部」時當天有銷售的 Coser 人數：與交易筆數同一口徑（已付款・公司 scope・彙總幣別），逐位 Coser 摘要裡交易筆數 > 0 的人數
  const activeCosers = cid == null ? coserSummaries(day, u, s.currency).filter(r => r.transactionCount > 0).length : 0;
  // 「全部」時收入格佔兩欄寬（字才顯示得完整），下一列是交易筆數＋Coser 人數；選到個人時維持原三格（2026-12-05）
  // 「全部」時三格可鑽取：收入／Coser 人數 → 每位 Coser 業績；交易筆數 → 當日商品販售數量（2026-12-05）
  const tiles = [
    numTile(cid == null ? (isToday() ? '今日 Cosplay 收入' : '當天 Cosplay 收入') : `${sc?.shortName ?? ''} ${dn}收入`, SB().cashReview ? '交易資料不完整，待核' : money(s.companySales, s.currency), 'var(--pink-deep)', 'var(--pink-pale)', cid == null ? 'span2 hero' : 'hero', cid == null ? 'openCoserDay' : null),
    numTile('交易筆數', SB().cashReview ? '待核' : `${s.transactionCount} 筆`, 'var(--ink)', '#fff', '', cid == null ? 'openProductDay' : null),
    cid == null ? numTile('Coser 人數', SB().cashReview ? '待核' : `${activeCosers} 人`, 'var(--ink)', '#fff', '', 'openCoserDay') : numTile('售出件數', SB().cashReview ? '待核' : `${s.itemCount} 件`, 'var(--ink)', '#fff')
  ].join('');
  let ranking = '';
  if (cid == null) {
    const cur = reportCurrency(); const rows = coserSummaries(day, u, cur);
    if (SB().cashReview) ranking = card(stitle(isToday() ? '各 Coser 今天收入' : '各 Coser 當天收入') + '待核');
    else if (rows.length > 1) ranking = card(stitle(isToday() ? '各 Coser 今天收入' : '各 Coser 當天收入') + rows.map(r => `<button class="todo"${act('homeCoser', r.coser.id)}>${avatar(r.coser, 40)}<span class="grow"><b>${esc(r.coser.shortName)}</b><span class="cap soft">${r.transactionCount} 筆・${r.itemCount} 件</span></span><b class="num" style="color:var(--pink-deep);font-size:16px">${money(r.companySales, cur)}</b><span class="soft">${icon('chevron-right', 16, 3)}</span></button>`).join(''));
  }
  const todos = [];
  // 2026-12-05：賒帳廢除，原「待收款項」待辦已移除
  if (cid == null) {
    const od = overdueLoans(u); if (od.length) todos.push({ sec: 'costumes', ic: 'triangle-alert', t: `逾期未還 ${od.length} 套`, d: unique(od.map(l => l.renter.name)).join('、'), fg: 'var(--danger)', before: 'filter:overdue' });
    const ds = dueSoonLoans(u); if (ds.length) todos.push({ sec: 'costumes', ic: 'bell', t: `今明兩天要歸還 ${ds.length} 套`, d: unique(ds.map(l => l.renter.name)).join('、'), fg: 'var(--blue)', before: 'filter:onLoan' });
  }
  const todoHtml = todos.length ? todos.map(x => jump(x.sec, todoRow(x.ic, x.t, x.d, x.fg), x.before)).join('') : empty('circle-check', '目前沒有待處理的事');
  const recent = daySales.slice(0, 5);
  const html = [
    card(dayPicker('', false) + filter + currencySwitch(cid)),
    `<div class="tiles">${tiles}</div>`, ranking,
    card(paymentBreakdown(s)),
    card(stitle('待處理') + todoHtml),
    card(stitle('最近交易') + (SB().cashReview ? '待核' : recent.length ? joinRows(recent, x => saleRow(x)) : empty('inbox', cid == null ? `${dn}還沒有交易` : `${dn}還沒有 ${sc?.shortName ?? ''} 的交易`)))
  ].join('');
  return { title: '首頁', html };
}
// ================= 公司首頁彙總格鑽取（2026-12-05） =================
/** 每位 Coser 在選定日期的業績金額（收入格／Coser 人數格點入）。口徑照首頁彙總（已付款・公司 scope・彙總幣別），金額高的在前。 */
function viewCoserDay() {
  if (SB().awaitingSnapshot) return salesLoadingPage('Coser 業績');
  const u = U.user, day = selDay(), cur = reportCurrency(null);
  const rows = coserSummaries(day, u, cur);
  const list = SB().cashReview ? '待核' : rows.length ? rows.map(r => `<button class="todo"${act('openCoserDayDetail', r.coser.id)}>${avatar(r.coser, 40)}<span class="grow"><b>${esc(r.coser.shortName)}</b><span class="cap soft">${r.transactionCount} 筆・${r.itemCount} 件</span></span><b class="num" style="color:var(--pink-deep);font-size:16px">${money(r.companySales, cur)}</b><span class="soft">${icon('chevron-right', 16, 3)}</span></button>`).join('') : empty('inbox', '還沒有 Coser');
  return { title: 'Coser 業績', html: card(stitle(isToday() ? '各 Coser 今天業績' : '各 Coser 當天業績') + list), cls: 'narrowcol' };
}
/** 一位 Coser 某天賣了什麼：逐筆列品項、數量、金額；日期用既有日期選擇器切換（跟全站同一個選定日期）。 */
function viewCoserDayDetail(id) {
  if (SB().awaitingSnapshot) return salesLoadingPage('業績明細');
  const u = U.user, c = coser(id);
  if (!c) return { title: '業績明細', html: empty('search', '找不到這位 Coser') };
  const day = selDay(), s = reconcile(day, u, id, reportCurrency(id));
  const sales = visibleSales(u, day, id).filter(x => x.status === 'paid' && x.scope === 'company' && x.currency === s.currency);
  const sum = card(stitle('業績彙總') + info('收入', SB().cashReview ? '交易資料不完整，待核' : money(s.companySales, s.currency)) + info('交易筆數', SB().cashReview ? '待核' : `${s.transactionCount} 筆`) + info('售出件數', SB().cashReview ? '待核' : `${s.itemCount} 件`));
  const lines = SB().cashReview ? '待核' : sales.length ? sales.map(x => `<div style="padding:8px 0"><div class="row"><b class="grow sub">${esc(x.summary)}</b><b class="num">${money(x.total, x.currency)}</b></div>${x.lines.map(l => `<div class="row" style="padding:3px 0"><span class="grow soft sub">${esc(l.name)}</span><b class="sub">×${l.quantity}</b><b class="num sub" style="min-width:76px;text-align:right">${money(l.unitPrice * l.quantity, x.currency)}</b></div>`).join('')}${x.discount ? `<div class="row" style="padding:3px 0"><span class="grow soft sub">折扣</span><b class="num sub">−${money(x.discount, x.currency)}</b></div>` : ''}</div>`).join(HR) : empty('inbox', isToday() ? '今天還沒有銷售' : '這天還沒有銷售');
  return { title: `${c.shortName} 業績`, html: card(dayPicker('', false)) + sum + card(stitle('賣了什麼') + lines), cls: 'narrowcol' };
}
/** 當日各商品販售數量（全部 Coser 合計）。只算單一商品明細（與售出件數同一口徑，不含整天彙總列），數量多的在前。 */
function viewProductDay() {
  if (SB().awaitingSnapshot) return salesLoadingPage('商品販售數量');
  const u = U.user, day = selDay(), cur = reportCurrency(null);
  const sales = visibleSales(u, day, null).filter(x => x.status === 'paid' && x.scope === 'company' && x.currency === cur);
  const map = new Map();
  for (const x of sales) for (const l of x.lines) { if (!l.productID) continue; const r = map.get(l.productID) || { name: l.name, qty: 0, amount: 0 }; r.qty += l.quantity; r.amount += l.unitPrice * l.quantity; map.set(l.productID, r); }
  const rows = [...map.values()].sort((a, b) => b.qty - a.qty || b.amount - a.amount);
  const list = SB().cashReview ? '待核' : rows.length ? rows.map(r => `<div class="row" style="padding:8px 0"><b class="grow sub">${esc(r.name)}</b><b style="color:var(--pink-deep)">×${r.qty}</b><b class="num sub" style="min-width:76px;text-align:right">${money(r.amount, cur)}</b></div>`).join(HR) : empty('inbox', isToday() ? '今天還沒有銷售' : '這天還沒有銷售');
  return { title: '商品販售數量', html: card(stitle(isToday() ? '今天各商品販售數量' : '當天各商品販售數量') + list), cls: 'narrowcol' };
}
const todoRow = (ic, t, d, fg) => `<span class="todo" style="--fg:${fg}"><span class="tic">${icon(ic, 20)}</span><span class="grow" style="text-align:left"><b>${esc(t)}</b><span class="cap soft">${esc(d)}</span></span><span class="soft">${icon('chevron-right', 16, 3)}</span></span>`;
function paymentBreakdown(s) {
  const rows = [['現金', s.byMethod.cash || 0, PAY.cash.fg], ['轉帳', s.byMethod.transfer || 0, PAY.transfer.fg], ['LINE Pay', s.byMethod.linePay || 0, PAY.linePay.fg], ['街口支付', s.byMethod.jkoPay || 0, PAY.jkoPay.fg]];
  for (const label of Object.keys(s.byHistoricalLabel).sort()) rows.push([label, s.byHistoricalLabel[label], UNRECORDED.fg]);
  if (s.unrecorded > 0) rows.push([UNRECORDED.label, s.unrecorded, UNRECORDED.fg]);
  const total = Math.max(1, rows.reduce((n, r) => n + r[1], 0));
  // 賒帳是待收、不算進已收款：另外一列顯示（照 Coser 對帳的待收口徑）
  const out = s.outstanding > 0 ? `<div class="row"><span class="grow bold sub" style="color:${PAY.credit.fg}">賒帳（待收）</span><b class="sub num" style="color:${PAY.credit.fg}">${SB().cashReview ? '待核' : money(s.outstanding, s.currency)}</b></div>` : '';
  return stitle('收款方式') + rows.map(([t, a, fg]) => `<div class="stack" style="gap:4px"><div class="row"><span class="grow bold sub">${esc(t)}</span><b class="sub num">${SB().cashReview ? '待核' : money(a, s.currency)}</b></div><div class="bar" style="--fg:${fg}"><i style="width:${SB().cashReview || a === 0 ? 0 : Math.max(2, a / total * 100)}%"></i></div></div>`).join('') + out;
}

// ================= Coser 首頁 =================
function viewCoserHome() {
  if (SB().awaitingSnapshot) return salesLoadingPage('我的首頁');
  const u = U.user, c = coser(u.coserID), day = selDay();
  const s = reconcile(day, u, null, reportCurrency()), sales = visibleSales(u, day), recent = sales.slice(0, 5);
  const hasProducts = visibleProducts(u).length > 0, low = lowStockProducts(u);
  const vn = upcomingBookings(u), cn = activeLoans(u); const dn = isToday() ? '今天' : '這天';
  const tiles = [mtile(`${dn}商品收入`, SB().cashReview ? '交易資料不完整，待核' : money(s.companySales, s.currency), 'var(--pink-deep)', 'var(--pink-pale)'), mtile(`${dn}售出`, SB().cashReview ? '待核' : `${s.itemCount} 件`, 'var(--ink)', '#fff')];
  if (s.personalSales > 0) tiles.push(mtile('個人互動收入', SB().cashReview ? '待核' : money(s.personalSales, s.currency), 'var(--ink-soft)', '#fff'));
  const html = [
    `<div class="row" style="gap:14px">${avatar(c, 54)}<div class="grow"><div class="t-big">嗨，${esc(c?.shortName ?? u.displayName)}</div><div class="sub bold soft">${hasProducts ? '今天也一起把帳記清楚' : '先新增商品，就可以開始記帳'}</div></div></div>`,
    card(dayPicker('記帳日期') + currencySwitch() + (hasProducts ? jump('checkout', primaryLabel(cartCount() > 0 ? `繼續記帳（購物車 ${cartCount()} 件）` : '開始記帳', 'shopping-bag')) : jump('inventory', primaryLabel('新增第一個商品', 'plus'))) + testNotice()),
    `<div class="tiles">${tiles.join('')}</div>`,
    low.length ? card(jump('inventory', todoRow('package', `庫存偏低 ${low.length} 項，記得進貨`, low.slice(0, 3).map(p => p.name).join('、'), 'var(--orange-deep)')), 'p8') : '',
    (vn.length || cn.length) ? card(`<div class="row">${stitle('接下來的預約', vn.length + cn.length)}${link('看全部', 'jump', 'bookings')}</div>` + [...vn.slice(0, 2).map(b => `<button style="width:100%"${act('venueDetail', b.id)}>${venueRow(b)}</button>`), ...cn.slice(0, 2).map(l => `<button style="width:100%"${act('pushLoan', l.id)}>${loanRow(l)}</button>`)].join(HR)) : '',
    card(`<div class="row">${stitle(`${dn}的交易`)}${link('看全部', 'jump', 'mySales')}</div>` + (SB().cashReview ? '待核' : recent.length ? joinRows(recent, x => saleRow(x)) : empty('inbox', `${dn}還沒有記帳`)))
  ].join('');
  return { title: '我的首頁', html, cls: 'narrowcol' };
}

// ================= 記帳（Coser） =================
// 記帳由各 Coser 負責：記帳畫面就是登入的 Coser 自己的商品；公司沒有記帳（2026-10-21）
const activeCheckoutCoser = () => (U.user && U.user.role === 'coser') ? U.user.coserID : null;
// 今日菜單幣別（記帳的 Coser、選的日期）；公司沒有記帳，固定台幣
const menuCurrency = () => menuCurrencyOf(activeCheckoutCoser(), selDay());
const mmoney = a => money(a, menuCurrency());
// 首頁、對帳、我的銷售：一天有好幾種幣別時可以切換（不換算、不相加）
function reportCurrency(cid = null) { const l = currenciesOnDay(selDay(), U.user, cid); return U.reportCur && l.includes(U.reportCur) ? U.reportCur : currencyOnDay(selDay(), U.user, cid); }
function currencySwitch(cid = null) {
  const l = currenciesOnDay(selDay(), U.user, cid); if (l.length < 2) return '';
  const cur = reportCurrency(cid);
  return `<div class="stack g8"><div class="row g8 wrap">${l.map(c => chip(`${CUR[c].label} ${CUR[c].symbol}`, c === cur, 'reportCur', c)).join('')}</div></div>`;
}
function viewCheckout() {
  const u = U.user, cid = activeCheckoutCoser();
  const themes = cid ? visibleThemes(u).filter(t => t.coserID === cid) : [];
  // 2026-11-20，照 iOS 2026-11-16 定版：先是大項目資料夾（順序跟我的商品一致，顏色照第一次出現順序），
  // 最後是還沒有大項目的舊商品的寫真集、周邊。格子寫小項目（＝品名），格子底色照作品・角色；停售的不顯示；沒有可賣商品的資料夾不列
  const themeOf = new Map(themes.map(t => [t.id, t]));
  const all = SB().products.filter(p => !p.discontinued && themeOf.has(p.themeID)).map(p => ({ p, t: themeOf.get(p.themeID) }));
  const groups = [];
  const order = displayOrder();
  if (cid) for (const c of ranked(categoriesOfCoser(cid), order.categories)) { const list = ranked(all.filter(x => categoryOf(x.p) === c), order.products, x => x.p.id); if (list.length) groups.push({ id: 'cat-' + c, title: c, kind: list[0].p.kind, tint: categoryTintHex(c, cid), list, isCat: true }); }
  for (const k of ['photobook', 'goods']) { const list = all.filter(x => !categoryOf(x.p) && x.p.kind === k); if (list.length) groups.push({ id: 'kind-' + k, title: KIND[k].label, kind: k, tint: KIND_TINT[k], list, isCat: false }); }
  const body = groups.length ? `<div class="folders">${groups.map(g => categoryFolder(g)).join('')}</div>`
    : card(`<div class="stack center" style="padding:20px 0;gap:10px"><span style="color:var(--pink-light)">${icon('shopping-bag', 44)}</span><b style="font-size:18px">還沒有商品</b><button class="cbtn"${act('tab', 'inventory')}>去新增商品</button></div>`);
  const left = `<div class="stack g8" style="min-width:0">${compactDay()}${testNotice()}${body}</div>`;
  // 寬螢幕：購物車空的時候不顯示，加入商品後才出現
  // 外層固定不變，購物車出現時才放進右欄；格子用 FLIP 動畫平順地從 6 欄變 4 欄
  // 收款畫面開著時購物車先留著，關掉後才滑出去，看得到格子放大回 6 欄
  const showCart = U.cart.length > 0 || U.sheet?.type === 'payment';
  if (isWide()) return { title: '記帳', cls: 'fullw', html: `<div class="checkout-grid${showCart ? '' : ' nocart'}" id="checkout-grid">${left}${showCart ? cartPanel() : ''}</div>` };
  const after = cartCount() > 0 ? `<div class="cartbar"><button class="btn primary"${act('openPayment')}><span class="n num">${cartCount()} 件</span><span class="num grow" style="text-align:left">${mmoney(cartTotal(U.cart))}</span><span>前往收款</span>${icon('chevron-right', 20, 3)}</button></div>` : '';
  return { title: '記帳', html: left, after };
}
/** 記帳畫面的資料夾（2026-11-09 類型資料夾；2026-11-20 改大項目資料夾，照 iOS CheckoutKindFolder）：預設展開；點了收起、再點展開，開合狀態在登出前都記得。
 *  收起時長條上也看得到這個資料夾已選幾件。大項目資料夾的格子不標作品・角色小字；寫真集／周邊資料夾才標（照 iOS hint）。 */
const KIND_TINT = { photobook: 'F9C8DB', goods: 'C3D88E' };
/** 品名沒寫到作品・角色時（例如原創的「寫真書・單書」），格子上面小字標出是哪個作品・角色 */
const seriesHint = (p, t) => { const keys = [t.character, t.work].filter(Boolean).flatMap(k => k.split(/[／\/]/)).map(k => k.trim()).filter(Boolean); return keys.some(k => p.name.includes(k)) ? '' : themeName(t); };
function categoryFolder(g) {
  const id = g.id, open = folderOpen(id, true), ids = new Set(g.list.map(x => x.p.id));
  const picked = U.cart.reduce((n, i) => n + (ids.has(i.productID) ? i.quantity : 0), 0);
  const label = [g.title, `${g.list.length} 項`, picked ? `已選 ${picked} 件` : '', open ? '已展開' : '已收起'].filter(Boolean).join('，');
  return `<section class="folder${open ? ' open' : ''}" style="${tintVars(g.tint)}" data-flip="folder-${esc(id)}"><button class="folder-h" id="folder-${esc(id)}"${act('toggleFolder', id, 1)} aria-expanded="${open}" aria-label="${esc(label)}"><span style="display:flex">${icon(KIND[g.kind].icon, 22)}</span><span class="grow stack" style="min-width:0"><span class="c ellip">${esc(g.title)}</span></span>${picked ? `<span class="sel num">已選 ${picked}</span>` : ''}<span class="cnt">${g.list.length} 項</span><span class="chev">${icon('chevron-down', 22, 3)}</span></button>${open ? `<div class="folder-b${U.justOpened === id ? ' in' : ''}"><div class="tile-grid">${g.list.map(x => productTile(x.p, x.t, !g.isCat)).join('')}</div></div>` : ''}</section>`;
}
/** 記帳畫面的系列資料夾（2026-10-27；2026-11-09 起記帳改用類型資料夾，這個留著備用）：一條系列底色的長條，點了展開成商品格子、再點收起。
 *  一進來全部收起；只有一個系列時直接展開。可以同時開好幾個，開合狀態在登出前都記得。
 *  收起時長條上也看得到這個系列已選幾件。 */
const folderOpen = (id, only) => U.openFolders[id] ?? only;
function seriesFolder(t, list, only) {
  const open = folderOpen(t.id, only), ids = new Set(list.map(p => p.id));
  const picked = U.cart.reduce((n, i) => n + (ids.has(i.productID) ? i.quantity : 0), 0);
  const name = t.work && t.character ? `<span class="w ellip">${esc(t.work)}</span><span class="c ellip">${esc(t.character)}</span>` : `<span class="c ellip">${esc(themeName(t))}</span>`;
  const label = [themeName(t), `${list.length} 項`, picked ? `已選 ${picked} 件` : '', open ? '已展開' : '已收起'].filter(Boolean).join('，');
  return `<section class="folder${open ? ' open' : ''}" style="${tintVars(t.tintHex)}" data-flip="folder-${esc(t.id)}"><button class="folder-h" id="folder-${esc(t.id)}"${act('toggleFolder', t.id, only ? 1 : 0)} aria-expanded="${open}" aria-label="${esc(label)}"><span class="grow stack" style="min-width:0">${name}</span>${picked ? `<span class="sel num">已選 ${picked}</span>` : ''}<span class="cnt">${list.length} 項</span><span class="chev">${icon('chevron-down', 22, 3)}</span></button>${open ? `<div class="folder-b${U.justOpened === t.id ? ' in' : ''}"><div class="tile-grid">${list.map(p => productTile(p, t)).join('')}</div></div>` : ''}</section>`;
}
/** 一格商品：上面品名、下面深色條寫價格；點格子 +1，右上角數量圓點 -1 */
function productTile(p, t, withSeries) {
  const cur = menuCurrency(), unit = priceIn(p, cur);
  const qty = qtyInCart(p.id), sold = !p.digital && p.stock != null && p.stock <= 0, locked = unit == null || sold;
  const hex = locked ? 'CFC7BF' : t.tintHex, bar = shadeHex(hex);
  // 未盤點（庫存空白）不當成 0，也不當成有庫存，照實寫「未盤點」
  // 未盤點（庫存空白）不當成 0，也不顯示庫存數字；格子空間小，「未盤點」標在「我的商品」與提示裡
  const status = sold ? '已售完' : (isLowStock(p) && p.stock != null ? `剩 ${p.stock}` : '');
  const price = money(unit, cur);
  return `<div class="ptile-wrap${qty ? ' has' : ''}" id="tile-${esc(p.id)}" data-flip="${esc(p.id)}"><button class="ptile${qty ? ' has' : ''}" style="--pbg:#${hex};--pink-on:${readableInk(hex)};--pbar:#${bar};--pbar-on:${readableInk(bar)}"${act('addCart', p.id)}${locked ? ' disabled' : ''} aria-label="${esc([p.name, price, status].filter(Boolean).join('，'))}">${withSeries && seriesHint(p, t) ? `<span class="pser ellip">${esc(seriesHint(p, t))}</span>` : ''}<span class="pn">${esc(p.name)}</span><span class="pb">${status ? `<i>${status}</i>` : ''}<b>${price}</b></span></button>${qty ? `<button class="pbadge"${act('qty', p.id, -1)} aria-label="減少 1 件 ${esc(p.name)}，目前 ${qty} 件">${qty}</button>` : ''}</div>`;
}
function shadeHex(hex, f = 0.78) {
  const v = parseInt(hex, 16); const c = x => Math.round(x * f).toString(16).padStart(2, '0');
  return (c((v >> 16) & 255) + c((v >> 8) & 255) + c(v & 255)).toUpperCase();
}
/** 記帳畫面用的小日期列：只佔一行 */
/** 記帳畫面用的小日期列：只佔一行。2026-10-27 拿掉左右箭頭（點日期開月曆），旁邊是今日菜單幣別 */
function compactDay() {
  const d = selDay(), t = isToday(), label = dayInfo(d)?.label, cur = menuCurrency();
  return `<div class="cday"><button class="cmid${t ? '' : ' past'}"${act('openCalendar')}><span style="color:var(--pink);display:flex">${icon('calendar', 18)}</span><b>${esc(t ? `今天・${dayText(d)}` : `補記 ${dayText(d)}`)}</b>${label ? `<span class="lbl">${esc(label)}</span>` : ''}<span class="soft" style="display:flex">${icon('chevron-down', 14, 3)}</span></button><button class="cmid curbtn${cur === 'TWD' ? '' : ' cur'}" id="menu-currency"${act('openMenuCur')} aria-label="今日菜單幣別：${CUR[cur].label}" title="今日菜單幣別：${CUR[cur].label}"><span style="color:var(--pink);display:flex">${icon('coins', 18)}</span><b>${CUR[cur].symbol}</b><span class="soft" style="display:flex">${icon('chevron-down', 14, 3)}</span></button>${t ? '' : `<button class="link" style="color:var(--orange-deep);flex:none"${act('dayToday')}>回到今天</button>`}</div>`;
}
function cartLines(cur = menuCurrency(), prices = null) {
  return U.cart.map(i => { const p = productByID(i.productID); if (!p) return ''; return `<div class="row" style="min-height:44px"><div class="grow"><div class="bold sub">${esc(p.name)}</div><div class="cap soft num">${money(prices ? prices[p.id] : priceIn(p, cur), cur)}</div></div><button style="color:var(--ink-soft)"${act('qty', p.id, -1)} aria-label="減少 ${esc(p.name)}">${icon('circle-minus', 28)}</button><b class="num" style="min-width:24px;text-align:center">${i.quantity}</b><button style="color:var(--pink)"${act('addCart', p.id)} aria-label="增加 ${esc(p.name)}">${icon('circle-plus', 28)}</button></div>`; }).join('');
}
function cartPanel() {
  return `<aside class="cart-panel" id="cart-panel"><div class="row g8"><b class="grow t-title">本次結帳</b>${U.cart.length ? `<button class="bold soft sub" style="min-height:36px"${act('askClearCart')}>清空</button>` : ''}</div>
    ${U.cart.length ? `<div class="stack g8">${cartLines()}</div>${HR}<div class="row"><span class="grow bold">合計</span><b class="num" style="font-size:24px;color:var(--pink-deep)">${mmoney(cartTotal(U.cart))}</b></div>${btn('前往收款', 'openPayment', null, { ic: 'credit-card' })}`
      : `<div class="stack center" style="padding:40px 0;gap:8px"><span style="color:var(--pink-light)">${icon('shopping-bag', 40)}</span><span class="sub soft">點商品格子加入</span></div>`}</aside>`;
}


// ================= 收銀對帳（公司） =================
/** 收銀對帳的現金箱看哪位 Coser（錢箱每位 Coser 每天一個；沒選過就是第一位） */
function cashCoserID() { const l = sellerCosers(U.user); return (l.find(c => c.id === U.cashCoserID) || l[0])?.id ?? null; }
const cashCurrency = () => menuCurrencyOf(cashCoserID(), selDay());
function viewReconcile() {
  if (SB().awaitingSnapshot) return salesLoadingPage('收銀對帳');
  const u = U.user, day = selDay(), s = reconcile(day, u, null, reportCurrency()), daySales = visibleSales(u, day), out = outstandingSales(u), inf = dayInfo(day);
  const m = a => SB().cashReview ? '待核' : money(a, s.currency);
  // 錢箱：每位 Coser 每天一個（照 Notion「每日錢箱」），金額用那天的今日幣別
  const sellers = sellerCosers(u), ccid = cashCoserID(), ccur = cashCurrency();
  const cs = ccid ? reconcile(day, u, ccid, ccur) : null;
  const cm = a => money(a, ccur);
  const cashRow = (t, v, kind) => `<button class="row" style="padding:12px;min-height:50px;border-radius:12px;background:var(--cream);width:100%"${act('openCash', kind)}><span class="grow bold sub">${t}</span><b style="color:${v == null ? 'var(--pink)' : 'var(--ink)'}" class="num">${SB().cashReview ? '待核' : v == null ? '點一下輸入' : cm(v)}</b><span style="color:var(--pink)">${icon('pencil', 18)}</span></button>`;
  let vt, vfg, vbg;
  if (SB().cashReview) { vt = '交易資料不完整，實點僅供記錄。請重讀核對後再交班。'; vfg = 'var(--ink-soft)'; vbg = 'var(--gray-pale)'; }
  else if (cs?.variance == null) { vt = cs?.expectedCash == null ? '輸入起始現金和實點後，自動算差額' : '輸入收攤實點後，自動算差額'; vfg = 'var(--ink-soft)'; vbg = 'var(--gray-pale)'; }
  else { vt = cs.variance === 0 ? '✓ 現金完全相符' : cs.variance > 0 ? `多 ${cm(cs.variance)}` : `少 ${cm(-cs.variance)}`; vfg = cs.variance === 0 ? 'var(--green-deep)' : 'var(--orange-deep)'; vbg = cs.variance === 0 ? 'var(--green-pale)' : 'var(--orange-pale)'; }
  const tiles = [mtile('公司商品收入', m(s.companySales), 'var(--pink-deep)', 'var(--pink-pale)')];
  if (s.personalSales > 0) tiles.push(mtile('個人互動收入（不列公司損益）', m(s.personalSales), 'var(--ink-soft)'));
  for (const k of ['cash', 'transfer', 'linePay', 'jkoPay']) tiles.push(mtile(PAY[k].label, m(s.byMethod[k] || 0), PAY[k].fg));
  for (const label of Object.keys(s.byHistoricalLabel).sort()) tiles.push(mtile(label, m(s.byHistoricalLabel[label]), UNRECORDED.fg));
  if (s.outstanding > 0) tiles.push(mtile('賒帳（待收）', m(s.outstanding), PAY.credit.fg));
  if (s.unrecorded > 0) tiles.push(mtile(UNRECORDED.label, m(s.unrecorded), UNRECORDED.fg));
  const outCard = out.length ? card(stitle('待收款項', out.length) + joinRows(out, x => saleRow(x, true) + `<div class="row" style="justify-content:flex-end"><button class="cbtn" style="color:${PAY.credit.fg};font-weight:900"${collectionWaiting(x.id) ? ' disabled' : act('openSettle', x.id)}>${collectionWaiting(x.id) ? '待同步，勿重複收款' : '登記已收'}</button></div>`)) : '';
  const html = [
    dayPicker('', false) + currencySwitch(),
    card(stitle('現金箱') +
      (sellers.length > 1 ? `<div class="hscroll">${sellers.map(c => chip(c.shortName, c.id === ccid, 'cashCoser', c.id)).join('')}</div>` : '') +
      (cs ? cashRow('起始現金', cs.openingCash, 'opening') + `<div class="row"><span class="grow sub">＋ 現金銷售</span><b class="num">${SB().cashReview ? '待核' : cm(cs.cashSales)}</b></div>${HR}<div class="row"><b class="grow">預估錢箱</b><b class="num" id="expected-cash" style="font-size:19px;color:${cs.expectedCash == null ? 'var(--ink-soft)' : 'var(--green-deep)'}">${SB().cashReview ? '待核' : cs.expectedCash == null ? '先輸入起始現金' : cm(cs.expectedCash)}</b></div>` + cashRow('收攤實點', cs.actualCash, 'actual') + `<div style="min-height:48px;border-radius:12px;display:grid;place-items:center;font-weight:900;color:${vfg};background:${vbg};text-align:center;padding:8px">${esc(vt)}</div>` : empty('user', '還沒有 Coser 的商品，沒有錢箱'))),
    card(stitle(isToday() ? '今天收入' : '當天收入') + `<div class="tiles" style="gap:10px">${tiles.join('')}</div>` +
      (s.currency !== 'TWD' ? `<div class="notice">${icon('info', 14)}目前合計的是${CUR[s.currency].label}（${CUR[s.currency].symbol}）。</div>` : '') +
      (!SB().cashReview && s.otherCurrencyCount > 0 ? `<div class="notice">${icon('info', 14)}另有 ${s.otherCurrencyCount} 筆其他幣別的交易沒算進這個合計，可以在上面切換幣別。</div>` : '') +
      (inf && (inf.label || inf.note) ? `<div class="cap soft">${esc([inf.label, inf.note].filter(Boolean).join('：'))}</div>` : '')),
    outCard,
    card(stitle('當天交易明細', SB().cashReview ? null : daySales.length) + (daySales.length ? joinRows(daySales, x => saleRow(x)) : SB().cashReview ? '待核' : empty('inbox', '這天還沒有交易')))
  ].join('');
  return { title: '收銀對帳', html, cls: 'narrowcol' };
}

// ================= 我的銷售（Coser） =================
function viewSalesHistory() {
  if (SB().awaitingSnapshot) return salesLoadingPage('我的銷售');
  const u = U.user, day = selDay(), s = reconcile(day, u, null, reportCurrency()), list = visibleSales(u, day);
  const others = activeDays(u).filter(d => d !== day).slice(0, 14);
  // 我的抽成（2026-12-07 Yume 定案）：40% 方案實拿銷售額 60%、10% 方案實拿 90%（基數＝商品收入）；其他方案維持 App 售出件數
  const shareRate = { '40%方案': 0.6, '10%方案': 0.9 }[rosterProfile(u.coserID)?.plan] ?? null;
  const tiles = [mtile('商品收入', SB().cashReview ? '交易資料不完整，待核' : money(s.companySales, s.currency), 'var(--pink-deep)', 'var(--pink-pale)'), shareRate != null ? mtile('我的抽成', SB().cashReview ? '待核' : money(Math.round(s.companySales * shareRate), s.currency)) : mtile('App 售出件數', SB().cashReview ? '待核' : `${s.itemCount} 件`)];
  if (s.personalSales > 0) tiles.push(mtile('個人互動收入', SB().cashReview ? '待核' : money(s.personalSales, s.currency), 'var(--ink-soft)'));
  const html = [dayPicker() + currencySwitch(), `<div class="tiles">${tiles.join('')}</div>`,
    card(stitle('交易紀錄', SB().cashReview ? null : list.length) + (list.length ? joinRows(list, x => saleRow(x)) : SB().cashReview ? '待核' : empty('inbox', '這天還沒有你的交易'))),
    others.length ? card(stitle('其他有記帳的日子') + others.map(d => { const r = reconcile(d, u); return `<button class="row" style="min-height:48px;width:100%"${act('pickDay', d)}><span class="grow"><b class="sub" style="display:block">${esc(relDay(d))}</b><span class="cap soft">${SB().cashReview ? '待核' : `${r.transactionCount} 筆・${r.itemCount} 件`}</span></span><b class="sub num" style="color:var(--pink-deep)">${SB().cashReview ? '待核' : money(r.companySales + r.personalSales, r.currency)}</b><span class="soft">${icon('chevron-right', 16, 3)}</span></button>`; }).join(HR)) : ''
  ].join('');
  return { title: '我的銷售', html, cls: 'narrowcol' };
}

// ================= 服裝（公司，只看） =================
const COSTUME_FILTERS = [['all', '全部'], ['available', '可借用'], ['reserved', '已預約'], ['onLoan', '借用中'], ['overdue', '逾期'], ['suspended', '暫停借用']];
const filterMatch = (f, st) => f === 'all' || (f === 'onLoan' ? (st === 'onLoan' || st === 'overdue') : st === f);
function viewCostumes() {
  const kw = U.costumeSearch.trim().toLowerCase();
  const order = ['overdue', 'onLoan', 'reserved', 'available', 'suspended'];
  const list = S.costumes.filter(c => filterMatch(U.costumeFilter, costumeStatus(c)) && (U.locationFilter == null || c.location === U.locationFilter)
    && (!kw || [c.code, c.name, c.series, c.location || ''].some(x => x.toLowerCase().includes(kw))))
    .sort((a, b) => (order.indexOf(costumeStatus(a)) - order.indexOf(costumeStatus(b))) || a.code.localeCompare(b.code, undefined, { numeric: true }));
  const used = new Set(S.costumes.map(c => c.location).filter(Boolean));
  const locs = [...LOCATION_ORDER.filter(l => used.has(l)), ...[...used].filter(l => !LOCATION_ORDER.includes(l))];
  const holder = c => {
    const st = costumeStatus(c), l = activeLoan(c.id);
    if (!l) { if (st === 'suspended') return '需要整理'; const n = upcomingLoans(c.id)[0]; if (n) return `${dayText(n.lentDay)} 起 ${n.renter.name}`; return infoLine(c); }
    return `${l.renter.name}・${dueText(dueState(l))}`;
  };
  const grid = list.length ? `<div class="costume-grid">${list.map(c => { const st = costumeStatus(c); return `<button class="ccard"${act('pushCostume', c.id)}>${photo(c, { overlay: `<span class="corner">${statusBadge(st)}</span>` })}<span class="nm">${esc(costumeDisplay(c))}</span><span class="sb" style="${st === 'overdue' ? 'color:var(--danger)' : ''}">${esc(holder(c))}</span></button>`; }).join('')}</div>`
    : card(`<div class="stack center" style="padding:16px 0;gap:8px"><span class="soft">${icon('search', 36)}</span><b>沒有符合的服裝</b><span class="sub soft">試試其他關鍵字，或改選「全部」「全部位置」。</span><button class="cbtn"${act('costumeReset')}>顯示全部服裝</button></div>`);
  const html = `<div class="search">${icon('search', 18)}${inp('costumeSearch', { ph: '搜尋編號、角色、作品或位置' })}</div>
    <div class="hscroll">${COSTUME_FILTERS.map(([k, t]) => chip(t, U.costumeFilter === k, 'costumeFilter', k, S.costumes.filter(c => filterMatch(k, costumeStatus(c))).length)).join('')}</div>
    <div class="hscroll"><span class="soft" style="display:grid;place-items:center">${icon('archive', 18)}</span>${chip('全部位置', U.locationFilter == null, 'locFilter', '')}${locs.map(l => chip(l.length === 1 ? `${l} 區` : l, U.locationFilter === l, 'locFilter', l, S.costumes.filter(c => c.location === l).length)).join('')}</div>
    <div class="cap soft">服裝的借用、預約、歸還由 Coser 在「預約」裡操作，Coser 管理帳號這裡只看。</div>${grid}`;
  return { title: 'Cos服倉庫', html };
}
function viewCostumeDetail(id) {
  const c = costumeByID(id); if (!c) return { title: '服裝', html: empty('search', '找不到這套服裝') };
  const u = U.user, st = costumeStatus(c), a = activeLoan(c.id), up = upcomingLoans(c.id), hist = costumeHistory(c.id, u);
  let status;
  if (a) status = `<div class="row"><span style="color:var(--pink)">${icon('circle-user-round', 40, 1.8)}</span><div class="grow"><b style="font-size:17px">借給 ${esc(a.renter.name)}</b><div class="sub soft">應還 ${esc(dayText(a.dueDay))}・經手人 ${esc(accountName(handler(a) || ''))}</div></div>${dueBadge(dueState(a))}</div>${a.renter.phone ? `<div class="row g8 bold sub soft">${icon('phone', 16)}${esc(a.renter.phone)}</div>` : ''}`;
  else if (st === 'suspended') status = `<div class="row g8 heavy soft" style="font-size:17px">${icon('circle-pause', 20)}暫停借用</div>${c.suspendReason ? `<div class="sub">${esc(c.suspendReason)}</div>` : ''}`;
  else status = `<div class="row g8 heavy" style="font-size:17px;color:var(--green-deep)">${icon('circle-check', 20)}在公司，可以借用</div>`;
  if (up.length) status += HR + `<b class="sub">之後的預約</b>` + up.map(l => `<div class="row"><b class="grow sub">${esc(dayText(l.lentDay))}～${esc(dayText(l.dueDay))}</b><span class="sub soft">${esc(l.renter.name)}</span></div>`).join('');
  const tags = [sizeText(c) ? `<span class="tag">${icon('ruler', 14)}尺寸 ${esc(sizeText(c))}</span>` : '', locationText(c) ? `<span class="tag">${icon('archive', 14)}${esc(locationText(c))}</span>` : ''].join('');
  const html = [
    photo(c, { r: 22, overlay: `<span class="corner" style="top:12px;left:12px">${statusBadge(st)}</span>` }).replace('aspect-ratio:1;', 'aspect-ratio:auto;height:280px;'),
    `<div class="stack g8"><div class="t-big">${esc(costumeDisplay(c))}</div><div class="sub soft">${esc(c.series)}</div><div class="row g8 wrap">${tags}</div></div>`,
    card(status), itemsCard(c),
    card(stitle('借用紀錄', hist.length) + (hist.length ? hist.map(l => `<button style="width:100%"${act('pushLoan', l.id)}>${loanRow(l)}</button>`).join(HR) : empty('inbox', '還沒有借用過')))
  ].join('');
  return { title: c.code, html, cls: 'narrowcol' };
}
function itemsCard(c) {
  let inner = stitle('借用細項');
  if (!c.itemsText) inner += empty('pencil', 'Notion 還沒填借用細項');
  else {
    if (c.accessories.length) inner += `<div class="row g8 wrap">${c.accessories.map(a => `<span class="tag">${icon('check', 14, 3)}${esc(a)}</span>`).join('')}</div>`;
    if (c.itemRemarks.length) inner += `<div class="row g8 bold sub" style="color:var(--orange-deep);align-items:flex-start">${icon('info', 18)}<span>本來就沒有：${esc(c.itemRemarks.join('；'))}</span></div>`;
    inner += `<div class="cap soft">Notion 原文：${esc(c.itemsText)}</div>`;
  }
  return card(inner);
}
function viewLoanDetail(id) {
  const l = loanByID(id), c = l && costumeByID(l.costumeID);
  if (!l || !c) return { title: '借用明細', html: empty('search', '找不到這筆紀錄') };
  const u = U.user, mine = isCoserUser() && handler(l) === u.id, st = dueState(l);
  const same = S.loans.filter(x => x.orderID === l.orderID && x.id !== l.id);
  let actions = '';
  if (mine && loanActive(l)) actions = diffDays(today(), l.lentDay) > 0 ? btn('取消這筆預約', 'askCancelLoan', l.id, { kind: 'secondary', ic: 'circle-x', style: '--b:var(--danger)' }) : btn('登記歸還', 'openReturn', l.id, { ic: 'badge-check', cls: 'green' });
  if (l.status === 'returned' && mine && c.suspended) actions += `<div class="stack g8"><div class="row g8 bold sub" style="color:var(--orange-deep)">${icon('circle-pause', 18)}${esc(c.suspendReason || '暫停借用')}</div>${btn('整理完成，恢復可借用', 'askResume', c.id, { ic: 'rotate-ccw', cls: 'green' })}</div>`;
  const rows = [info('借用單號', l.orderID), info('借用日期', dayText(l.lentDay)), info('約定歸還日期', dayText(l.dueDay), isOverdue(st) ? 'var(--danger)' : null), info('狀態', LOAN_STATUS[l.status])];
  if (l.details.purpose) rows.push(info('借用用途', l.details.purpose));
  if (l.details.event) rows.push(info('活動名稱', l.details.event));
  if (handler(l)) rows.push(info('經手人', accountName(handler(l))));
  if (l.condition) rows.push(info('歸還狀況', CONDITION[l.condition].label, l.condition === 'normal' ? 'var(--green-deep)' : 'var(--danger)'));
  if (l.conditionNote) rows.push(info('狀況說明', l.conditionNote));
  const html = [
    card(`<div class="row" style="gap:14px">${photo(c, { w: 96 })}<div class="grow stack g8"><div class="t-title">${esc(costumeDisplay(c))}</div><div class="sub soft">${esc(infoLine(c))}</div><div>${dueBadge(st)}</div></div></div>`),
    card(`<div class="row"><span style="color:var(--pink)">${icon('circle-user-round', 32, 1.8)}</span><div class="grow"><b style="font-size:16px">${esc(l.renter.name)}</b>${l.renter.phone ? `<div class="sub soft">${esc(l.renter.phone)}</div>` : ''}</div></div>${HR}${rows.join('')}`),
    actions,
    same.length ? card(stitle('同一張單的其他服裝', same.length) + same.map(o => `<div class="stack g8"><button style="width:100%"${act('pushLoan', o.id)}>${loanRow(o, false)}</button>${loanActive(o) && handler(o) === u.id && diffDays(today(), o.lentDay) <= 0 ? `<button class="cbtn green" style="align-self:flex-end"${act('openReturn', o.id)}>登記這套歸還</button>` : ''}</div>`).join(HR)) : '',
    card(stitle('操作紀錄') + [...l.events].reverse().map(e => `<div class="timeline"><span class="dot" style="background:${e.kind === 'returnConfirmed' ? 'var(--green)' : 'var(--pink)'}"></span><div class="grow"><b class="sub">${EVENT_LABEL[e.kind]}</b><div class="cap soft">${timeText(e.at)}・${esc(accountName(e.by))}</div>${e.note ? `<div class="cap">${esc(e.note)}</div>` : ''}</div></div>`).join(''))
  ].join('');
  return { title: '借用明細', html, cls: 'narrowcol' };
}

// ================= 預約紀錄（公司，只看） =================
function viewRecords() {
  const u = U.user;
  const kind = `<div class="seg"><button class="${U.recordsKind === 'costume' ? 'on' : ''}"${act('recordsKind', 'costume')}>服裝借用</button><button class="${U.recordsKind === 'venue' ? 'on' : ''}"${act('recordsKind', 'venue')}>場地預約</button></div>`;
  if (U.recordsKind === 'venue') {
    const day = U.venueDay || today();
    const html = kind + `<div class="daypick"><button class="arrow"${act('venueDayShift', -1)} aria-label="前一天">${icon('chevron-left', 22, 3)}</button><div class="mid" style="justify-content:center;flex-direction:column;gap:0"><b style="font-size:17px">${esc(relDay(day))}</b>${day !== today() ? `<button class="cap bold" style="color:var(--pink)"${act('venueDayToday')}>回到今天</button>` : ''}</div><button class="arrow"${act('venueDayShift', 1)} aria-label="後一天">${icon('chevron-right', 22, 3)}</button></div>`
      + VENUE_KEYS.map(v => { const list = dayBookings(day, v); return card(stitle(VENUES[v].label, list.length, 'var(--blue)') + (list.length ? list.map(b => `<button style="width:100%"${act('venueDetail', b.id)}>${venueRow(b, true)}</button>`).join(HR) : empty('calendar', '這天沒有預約'))); }).join('')
     ;
    return { title: '預約紀錄', html, cls: 'narrowcol' };
  }
  const base = U.recordsTab === 'active' ? activeLoans(u) : finishedLoans(u);
  const kw = U.recordsSearch.trim().toLowerCase();
  const list = kw ? base.filter(l => { const c = costumeByID(l.costumeID); return l.renter.name.toLowerCase().includes(kw) || (l.renter.phone || '').includes(kw) || (c ? costumeDisplay(c).toLowerCase() : '').includes(kw); }) : base;
  const html = kind + `<div class="search">${icon('search', 18)}${inp('recordsSearch', { ph: '搜尋借用人、電話或服裝' })}</div><div class="seg"><button class="${U.recordsTab === 'active' ? 'on' : ''}"${act('recordsTab', 'active')}>預約／借用中</button><button class="${U.recordsTab === 'finished' ? 'on' : ''}"${act('recordsTab', 'finished')}>已結束</button></div>`
    + (list.length ? card(list.map(l => `<button style="width:100%;padding:6px 0"${act('pushLoan', l.id)}>${loanRow(l)}</button>`).join(HR), 'p10')
      : card(empty('inbox', kw ? '找不到符合的紀錄' : (U.recordsTab === 'active' ? '目前沒有預約或借用中的服裝' : '還沒有已結束的紀錄'))));
  return { title: '預約紀錄', html, cls: 'narrowcol' };
}

// ================= 預約（Coser） =================
function viewBookings() {
  const u = U.user;
  const sk = it => it.c ? it.c.lentDay + ' 00' : `${it.v.day} ${pad(it.v.startHour)}`;
  const up = [...activeLoans(u).map(c => ({ c })), ...upcomingBookings(u).map(v => ({ v }))].sort((a, b) => cmp(sk(a), sk(b)));
  const past = [...finishedLoans(u).map(c => ({ c })), ...visibleBookings(u).filter(b => !vActive(b) || bookingEnded(b)).map(v => ({ v }))].sort((a, b) => cmp(sk(b), sk(a))).slice(0, 30);
  const row = it => it.c ? `<button style="width:100%"${act('pushLoan', it.c.id)}>${loanRow(it.c)}</button>` : `<button style="width:100%"${act('venueDetail', it.v.id)}>${venueRow(it.v)}</button>`;
  const html = [
    // 女僕店排班：測試版 2026-11-12 起移到「女僕 › 排班」；接資料庫時女僕分頁還沒接，先留在這裡
    LIVE && LIVE.link !== true ? maidScheduleCard() : '',
    `<div class="bigbtns"><button class="bigbtn" style="--b:var(--pink)"${act('openLend')}>${icon('shirt', 32, 2.2)}預約服裝</button><button class="bigbtn" style="--b:var(--blue)"${act('openVenue')}>${icon('aperture', 32, 2.2)}預約場地</button></div>`,
    card(stitle('接下來', up.length) + (up.length ? up.map(row).join(HR) : empty('calendar', '目前沒有預約'))),
    past.length ? card(`<button class="row" style="width:100%"${act('togglePast')}>${stitle('已結束', past.length, 'var(--ink-soft)')}<span class="soft">${icon(U.showPast ? 'chevron-up' : 'chevron-down', 18, 3)}</span></button>` + (U.showPast ? past.map(row).join(HR) : '')) : ''
  ].join('');
  return { title: '預約', html, cls: 'narrowcol' };
}

// ================= 我的商品（Coser） =================
/* product-order-20261224 */
// 只排顯示用副本。建立順序仍決定大項目顏色，未排過的項目留在尾端。
function ranked(list, order, key = x => x) {
  if (!order.length || list.length < 2) return list.slice();
  const rank = new Map(order.map((id, i) => [id, i]));
  const pos = x => rank.get(key(x)) ?? order.length;
  return list.slice().sort((a, b) => pos(a) - pos(b));
}
function mergeProductOrder(base, change) {
  function trim(list, sent, limit) {
    let drop = list.length - limit;
    return drop <= 0 ? list : list.filter(x => sent.has(x) || drop-- <= 0);
  }
  const names = change.categories || [], sent = new Set(names);
  const categories = trim(names.concat(base.categories.filter(x => !sent.has(x))), sent, 1000);
  const groups = change.groups || [], slots = new Map(), next = groups.map(() => 0);
  groups.forEach((group, i) => group.forEach(id => slots.set(id, i)));
  const products = base.products.map(id => {
    const i = slots.get(id);
    return i == null ? id : groups[i][next[i]++];
  });
  groups.forEach((group, i) => products.push(...group.slice(next[i])));
  return { categories, products: trim(products, slots, 6000), rev: base.rev };
}
function pendingProductOrder(old, change) {
  const categories = change.categories ?? old?.categories, added = change.groups || [];
  const replaced = new Set(added.flat());
  const groups = (old?.groups || []).map(g => g.filter(id => !replaced.has(id))).filter(g => g.length).concat(added);
  return { ...(categories && { categories }), ...(groups.length && { groups }) };
}
const emptyProductOrder = { categories: [], products: [], rev: 0 };
const orderStrings = a => Array.isArray(a) && a.every(x => typeof x === 'string' && x && x.trim() === x) && new Set(a).size === a.length;
const validProductOrder = o => Number.isSafeInteger(o?.rev) && o.rev >= 0 && orderStrings(o.categories) &&
  orderStrings(o.products) && o.categories.length <= 1000 && o.products.length <= 6000 &&
  o.categories.every(x => Array.from(x).length <= 60) && o.products.every(x => Array.from(x).length <= 200);
const productOrderCoser = u => u?.role === 'coser' && !!u.id && u.id !== 'review:staff' &&
  typeof u.coserID === 'string' && !!u.coserID.trim() && u.maidAccount !== true;
const orderSessions = new WeakMap();
function productOrderState() {
  const user = U.user;
  if (!productOrderCoser(user) || (LIVE && (!LIVE.token || LIVE.mustChange || LIVE.token.startsWith('rs1_')))) return null;
  let s = orderSessions.get(user);
  if (!s || s.auth !== LIVE?.token) {
    const key = 'yv-product-order:' + JSON.stringify([LIVE?.api || 'local', user.id, user.coserID]);
    const saved = lsJSON(key), p = saved?.pending;
    const order = validProductOrder(saved?.order) ? saved.order : emptyProductOrder;
    const pending = LIVE && p && (p.categories || p.groups) && (!p.categories || orderStrings(p.categories)) &&
      (!p.groups || (Array.isArray(p.groups) && p.groups.every(orderStrings) && orderStrings(p.groups.flat()))) ? p : undefined;
    s = { key, auth: LIVE?.token, order, pending, token: saved?.token, base: pending ? null : order, enabled: !LIVE };
    orderSessions.set(user, s);
  }
  return s;
}
function storeProductOrder(s, order, pending, token) {
  const raw = JSON.stringify({ order, pending, token });
  lsSet(s.key, raw);
  if (lsGet(s.key) !== raw) return false;
  Object.assign(s, { order, pending, token });
  return true;
}
const displayOrder = () => productOrderState()?.order || emptyProductOrder;
const orderKey = p => p.id;
function receiveProductOrder(value) {
  const s = productOrderState();
  if (!s || !LIVE) return;
  s.enabled = validProductOrder(value);
  if (!s.enabled) { if (!s.missing) void sendProductOrder(); return; }
  s.missing = false;
  if (value.rev >= s.order.rev) {
    s.base = value;
    s.order = s.pending ? mergeProductOrder(value, s.pending) : value;
    storeProductOrder(s, s.order, s.pending, s.token);
  }
  void sendProductOrder();
}
const orderFailed = '順序沒有存成功，請再試一次。';
const orderOffline = '順序已存在這台，連上網路會自動上傳。';
// 每次登入一次只送一份，回應只能結清原本那一份。失敗不進入帳務佇列。
async function sendProductOrder() {
  const s = productOrderState();
  if (!LIVE || !s?.pending || s.sending || navigator.onLine === false) return;
  if (typeof ledgerTabChanged === 'function' && ledgerTabChanged()) return;
  const token = s.token;
  s.sending = true;
  try {
    const result = await liveFetch('/product-order', s.pending);
    if (s !== productOrderState()) return;
    const saved = result?.productOrder;
    if (!result?.ok || !validProductOrder(saved)) throw new Error(orderFailed);
    if (saved.rev >= s.order.rev) s.base = saved;
    s.missing = false;
    if (s.token !== token) {
      if (s.base) {
        s.order = mergeProductOrder(s.base, s.pending);
        storeProductOrder(s, s.order, s.pending, s.token);
      }
      return;
    }
    const order = s.base && s.base.rev >= s.order.rev ? s.base : s.order;
    if (!storeProductOrder(s, order)) throw new Error(orderFailed);
    if (s.notify) show('success', '順序已更新');
  } catch (e) {
    if (s !== productOrderState() || s.token !== token) return;
    if (e.status === 404) s.missing = true;
    if (e.status === 400 || e.status === 403) {
      // 還原最近一次後端版本。若剛重開、只剩離線草稿，另外讀取一次。
      const base = s.base || emptyProductOrder;
      if (!storeProductOrder(s, base)) {
        lsSet(s.key, null);
        Object.assign(s, { order: base, pending: undefined, token: undefined });
      }
      show('failure', orderFailed);
      if (!s.base) liveFetch('/snapshot').then(r => {
        if (s === productOrderState()) { receiveProductOrder(r?.productOrder); render(); }
      }).catch(() => {});
    } else if (s.notify) {
      if (e.status === 404) show('success', '順序已更新');
      else show('info', orderOffline);
    }
  } finally {
    s.sending = false;
    if (s === productOrderState()) {
      if (s.pending && s.token !== token) void sendProductOrder();
      else { s.notify = false; render(); }
    }
  }
}
function canSortProducts(cats, products) {
  return !!productOrderState()?.enabled && (cats.length > 1 ||
    (cats.length === 1 && products.filter(p => categoryOf(p) === cats[0]).length > 1));
}
function openProductOrder() {
  if (!productOrderState()?.enabled) return;
  const order = displayOrder(), products = visibleProducts(U.user);
  const cats = ranked(categoriesIn(products), order.categories);
  if (!canSortProducts(cats, products)) return;
  const sections = cats.map((name, index) => {
    const items = ranked(products.filter(p => categoryOf(p) === name), order.products, orderKey)
      .map(p => ({ name: p.name, id: p.id, stopped: p.discontinued, tint: themeByID(p.themeID)?.tintHex || 'CCCCCC' }));
    return { name, index, tint: categoryTintHex(name, U.user.coserID), items, initial: items.map(orderKey) };
  });
  U.sheet = { type: 'productOrder', key: productOrderState().key, sections };
}
function finishProductOrder() {
  const sh = U.sheet, s = productOrderState();
  if (!s || sh?.type !== 'productOrder' || sh.key !== s.key || orderDrag) return;
  const change = {}, groups = [];
  if (sh.sections.some((c, i) => c.index !== i)) change.categories = sh.sections.map(c => c.name);
  for (const c of sh.sections) if (c.items.some((p, i) => c.initial[i] !== p.id)) groups.push(c.items.map(orderKey));
  if (groups.length) change.groups = groups;
  if (!groups.length && !change.categories) { U.sheet = null; return; }
  const pending = LIVE ? pendingProductOrder(s.pending, change) : undefined;
  const next = s.base && pending ? mergeProductOrder(s.base, pending) : mergeProductOrder(s.order, change);
  if (!storeProductOrder(s, next, pending, LIVE ? Date.now() + '-' + rid() + rid() : undefined)) return show('failure', orderFailed);
  U.sheet = null;
  if (!LIVE) return show('success', '順序已更新');
  if (navigator.onLine === false) return show('info', orderOffline);
  s.notify = true;
  void sendProductOrder();
}

ICONS['order-grip'] = '<path d="M4 6h16M4 12h16M4 18h16"/>';
function sheetProductOrder(sh) {
  if (sh.key !== productOrderState()?.key) return '';
  const section = (title, group, list) => card(stitle(title) + `<div data-order-group="${group}">` +
    list.map((x, i) => {
      const cat = group < 0, detail = cat ? `${x.items.length} 項` : x.stopped ? '已停售' : '';
      const grip = list.length < 2 ? '' : `<button type="button" class="order-grip" aria-label="移動${esc(x.name)}，第 ${i + 1} 項，共 ${list.length} 項，使用上下鍵調整" aria-keyshortcuts="ArrowUp ArrowDown">${icon('order-grip', 22)}</button>`;
      const color = /^[a-f0-9]{6}$/i.test(x.tint) ? x.tint : 'CCCCCC';
      return `<div class="row g8 order-row"><i class="${cat ? 'swatch' : 'dot'}" style="background:#${color}"></i><span class="grow bold">${esc(x.name)}</span><span class="cap soft">${detail}</span>${grip}</div>`;
    }).join('') + '</div>', 'p12');
  const body = `<style>
    #sh-productOrder .sheet-b{overflow-anchor:none;overflow-wrap:anywhere}
    .order-row{min-height:52px;padding-left:4px;border-radius:10px;background:var(--card)}
    .order-row .swatch{width:24px;height:24px;border-radius:6px}
    .order-grip{width:48px;height:48px;flex:none;display:grid;place-items:center;touch-action:none;user-select:none;cursor:grab;color:var(--ink-soft)}
    .order-row.moving{position:relative;z-index:1;box-shadow:0 3px 14px var(--shadow);background:var(--pink-pale)}
    .order-row.moving .order-grip{cursor:grabbing;color:var(--pink-deep)}
    #order-live{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
  </style><div class="sub soft">按住右邊的握把拖動，記帳頁會跟著變。</div><div id="order-live" aria-live="polite" aria-atomic="true">${esc(sh.notice || '')}</div>`
    + section('大項目', -1, sh.sections)
    + `<div class="stack" id="order-sections">${sh.sections.map(c => section(c.name, c.index, c.items)).join('')}</div>`;
  return sheetFrame({ title: '調整順序', left: tb('取消', 'closeSheet'), right: tb('完成', 'finishProductOrder'), body, cls: 'tall' });
}
let orderDrag = null;
function orderTarget(e) {
  const grip = e.target.closest?.('#sh-productOrder .order-grip'), sh = U.sheet;
  if (!grip || orderDrag || sh?.type !== 'productOrder' || sh.key !== productOrderState()?.key) return;
  const row = grip.parentElement, rows = [...row.parentElement.children], from = rows.indexOf(row);
  const group = Number(row.parentElement.dataset.orderGroup);
  const list = group < 0 ? sh.sections : sh.sections.find(c => c.index === group).items;
  return { sh, grip, row, rows, from, to: from, group, list, scroller: grip.closest('.sheet-b') };
}
function commitOrderMove(d, keyboard) {
  const { sh, list, from, to, group } = d;
  if (to === from) return;
  list.splice(to, 0, list.splice(from, 1)[0]);
  sh.notice = `${list[to].name} 已移至第 ${to + 1} 項，共 ${list.length} 項`;
  const top = d.scroller.scrollTop;
  render();
  const grip = document.querySelector(`[data-order-group="${group}"]`)?.children[to]?.querySelector('.order-grip');
  if (grip) {
    grip.closest('.sheet-b').scrollTop = top;
    grip.focus({ preventScroll: true });
    if (keyboard) grip.scrollIntoView({ block: 'nearest' });
  }
}
document.addEventListener('keydown', e => {
  if (!['ArrowUp', 'ArrowDown'].includes(e.key)) return;
  const d = orderTarget(e);
  if (!d) return;
  e.preventDefault();
  d.to += e.key === 'ArrowUp' ? -1 : 1;
  if (d.to >= 0 && d.to < d.list.length) commitOrderMove(d, true);
});
function positionOrderDrag(d) {
  const { scroller, y, start, from, rows, boxes, height } = d;
  const dy = Math.max(boxes[0].top - boxes[from].top, Math.min(y - start + scroller.scrollTop - d.top,
    boxes.at(-1).bottom - boxes[from].bottom));
  d.row.style.transform = `translateY(${dy}px)`;
  // 品名換行後列高可能不同，讓移動方向的前緣越過相鄰列中點就換位。
  const top = boxes[from].top + dy, middle = b => (b.top + b.bottom) / 2;
  let to = from;
  if (dy < 0) while (to > 0 && top < middle(boxes[to - 1])) to--;
  else while (to + 1 < boxes.length && top + height > middle(boxes[to + 1])) to++;
  if (to === d.to) return;
  d.to = to;
  rows.forEach((row, i) => {
    if (i === from) return;
    const shift = i >= to && i < from ? height : i <= to && i > from ? -height : 0;
    row.style.transform = shift ? `translateY(${shift}px)` : '';
  });
  if (d.sections) {
    const preview = d.sections.slice();
    preview.splice(to, 0, preview.splice(from, 1)[0]);
    document.getElementById('order-sections').append(...preview);
  }
}
function scrollOrderDrag() {
  const d = orderDrag;
  if (!d) return;
  if (U.sheet !== d.sh || !d.grip.isConnected) return stopOrderDrag(false);
  const { top, bottom } = d.scroller.getBoundingClientRect();
  const area = d.row.parentElement.getBoundingClientRect();
  const up = d.y < top + 48 && area.top < top, down = d.y > bottom - 48 && area.bottom > bottom;
  if (up || down) d.scroller.scrollTop += up ? -Math.min(12, top - area.top) : Math.min(12, area.bottom - bottom);
  positionOrderDrag(d);
  d.frame = requestAnimationFrame(scrollOrderDrag);
}
function stopOrderDrag(save, redraw = true) {
  const d = orderDrag;
  if (!d) return;
  orderDrag = null;
  cancelAnimationFrame(d.frame);
  if (d.grip.hasPointerCapture(d.pointer)) d.grip.releasePointerCapture(d.pointer);
  d.row.classList.remove('moving');
  d.rows.forEach(r => r.style.transform = '');
  if (d.sections && d.grip.isConnected) document.getElementById('order-sections')?.append(...d.sections);
  if (!redraw) return;
  if (save && U.sheet === d.sh && d.to !== d.from) commitOrderMove(d, false);
  else {
    const top = d.scroller.scrollTop;
    render();
    const body = document.querySelector('#sh-productOrder .sheet-b');
    if (body) body.scrollTop = top;
  }
}
document.addEventListener('pointerdown', e => {
  if (e.button !== 0 || !e.isPrimary) return;
  const d = orderTarget(e);
  if (!d) return;
  e.preventDefault();
  d.grip.setPointerCapture(e.pointerId);
  d.pointer = e.pointerId;
  d.start = d.y = e.clientY;
  d.top = d.scroller.scrollTop;
  d.boxes = d.rows.map(r => r.getBoundingClientRect());
  d.height = d.boxes[d.from].height;
  if (d.group < 0) d.sections = [...document.getElementById('order-sections').children];
  orderDrag = d;
});
document.addEventListener('pointermove', e => {
  const d = orderDrag;
  if (!d || d.pointer !== e.pointerId) return;
  d.y = e.clientY;
  if (!d.frame && Math.abs(d.y - d.start) >= 4) {
    d.row.classList.add('moving');
    scrollOrderDrag();
  }
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) document.addEventListener(type, e => {
  const d = orderDrag;
  if (!d || d.pointer !== e.pointerId) return;
  if (type === 'pointerup' && d.frame) { d.y = e.clientY; positionOrderDrag(d); }
  stopOrderDrag(type === 'pointerup');
});
window.addEventListener('blur', () => stopOrderDrag(false));


function viewProducts() {
  const u = U.user, themes = visibleThemes(u), low = lowStockProducts(u), products = visibleProducts(u), total = products.length;
  const order = displayOrder(), cats = ranked(categoriesIn(products), order.categories);
  let html = btn('新增商品', 'openProduct', '', { ic: 'plus' });
  if (canSortProducts(cats, products)) html += btn('調整順序', 'openProductOrder', null, { kind: 'secondary', ic: 'order-grip' });
  if (!products.length) html += card(`<div class="stack center" style="gap:10px"><span style="color:var(--pink-light)">${icon('book', 40)}</span><b style="font-size:17px">還沒有商品</b><span class="sub soft">按上面的「新增商品」：大項目填 寫真、套組、明信片之類，小項目填完整品名，再填數量和售價就好。</span></div>`, 'p24');
  else {
    const unpriced = unpricedProducts('TWD', u), uncounted = uncountedProducts(u);
    if (unpriced.length || uncounted.length) html += card((unpriced.length ? `<div class="row g8 cap bold" id="unpriced-twd" style="color:var(--danger);align-items:flex-start">${icon('info', 16)}<span>待補台幣售價 ${unpriced.length} 項：${esc(unpriced.map(p => p.name).join('、'))}</span></div>` : '')
      + (uncounted.length ? `<div class="row g8 cap bold soft" id="uncounted" style="align-items:flex-start">${icon('package', 16)}<span>未盤點 ${uncounted.length} 項：庫存空白不是 0，盤點後才知道實際數量。</span></div>` : ''), 'p12');
    html += `<div class="row g8 wrap"><span class="bold sub soft">共 ${cats.length} 個大項目、${total} 項商品</span>${low.length ? pill(`${low.length} 項庫存偏低`, 'var(--orange-deep)', 'var(--orange-pale)') : ''}</div>`;
    if (cats.length) html += `<div class="series-grid">${cats.map(c => categoryCard(c, ranked(products.filter(p => categoryOf(p) === c), order.products, orderKey))).join('')}</div>`;
    // 之前建、還沒有大項目的商品：照作品・角色分卡
    const oldThemes = themes.filter(t => products.some(p => p.themeID === t.id && !categoryOf(p)));
    if (oldThemes.length) {
      if (cats.length) html += `<div class="stack" style="gap:2px;padding-top:6px"><b style="font-size:17px">之前建的商品</b></div>`;
      html += `<div class="series-grid">${oldThemes.map(seriesCard).join('')}</div>`;
    }
    // 還沒有商品的作品・角色：可以改名、換色、刪除
    const bare = themes.filter(t => !products.some(p => p.themeID === t.id));
    if (bare.length) html += card(`<b class="sub">還沒有商品的小項目</b><div class="row g8 wrap">${bare.map(t => seriesChip(t, false, 'openSeries', t.id)).join('')}</div>`);
  }
  return { title: '我的商品', html };
}
/** 一個大項目的卡片（2026-11-20，照 iOS CategoryCard）：大項目底色長條，裡面每列一個商品（前面的圓點是作品・角色的顏色），下面「在這裡加商品」 */
function categoryCard(c, list) {
  const tint = categoryTintHex(c, coserOfProduct(list[0]) ?? U.user.coserID);
  const kind = list[0]?.kind || 'photobook';
  let body = list.filter(p => !p.discontinued).map(p => ownerRow(p, themeByID(p.themeID)?.tintHex)).join('');
  const stopped = list.filter(p => p.discontinued);
  if (stopped.length) body += `<div class="row g8 heavy sub soft" style="padding:10px 6px 0">${icon('circle-pause', 16)}已停售（記帳畫面看不到）</div>` + stopped.map(p => `<div class="prow"><button class="grow" style="text-align:left"${act('openProduct', p.id)}><div class="heavy sub soft" style="text-decoration:line-through">${esc(p.name)}</div><div class="cap soft">${p.stock != null ? `停售中・剩 ${p.stock} 件` : '停售中'}</div></button><button class="cbtn ghost"${act('resumeSale', p.id)}>恢復販售</button></div>`).join('');
  body += `<button class="row g8" style="justify-content:center;width:100%;min-height:44px;font-weight:800;font-size:14px;color:var(--pink-deep)"${act('openProductCat', c)}>${icon('circle-plus', 18)}在這裡加商品</button>`;
  const head = `<div class="series-h"><span style="display:flex">${icon(KIND[kind].icon, 22)}</span><div class="grow"><div class="c ellip">${esc(c)}</div></div><span class="cnt">${list.length} 項</span></div>`;
  return `<section class="series" style="${tintVars(tint)}">${head}<div class="series-b">${body}</div></section>`;
}
function seriesCard(t) {
  const all = productsIn(t.id).filter(p => !categoryOf(p)); // 有大項目的商品在大項目卡片裡，這裡只放還沒有大項目的
  const edit = `<button class="icon-btn" style="color:inherit"${act('openSeries', t.id)} aria-label="改名或換顏色">${icon('palette', 22)}</button>`;
  let body = ['photobook', 'goods'].map(k => { const list = all.filter(p => p.kind === k && !p.discontinued); return list.length ? kindLabel(k) + list.map(ownerRow).join('') : ''; }).join('');
  const stopped = all.filter(p => p.discontinued);
  if (stopped.length) body += `<div class="row g8 heavy sub soft" style="padding:10px 6px 0">${icon('circle-pause', 16)}已停售（記帳畫面看不到）</div>` + stopped.map(p => `<div class="prow"><button class="grow" style="text-align:left"${act('openProduct', p.id)}><div class="heavy sub soft" style="text-decoration:line-through">${esc(p.name)}</div><div class="cap soft">${p.stock != null ? `停售中・剩 ${p.stock} 件` : '停售中'}</div></button><button class="cbtn ghost"${act('resumeSale', p.id)}>恢復販售</button></div>`).join('');
  if (!all.length) body += `<div class="cap soft" style="padding:8px 0">這個作品・角色還沒有商品。不需要的話，點右上角的調色盤可以刪除。</div>`;
  body += `<button class="row g8" style="justify-content:center;width:100%;min-height:44px;font-weight:800;font-size:14px;color:var(--pink-deep)"${act('openProduct', '', t.id)}>${icon('circle-plus', 18)}在這裡加商品</button>`;
  return `<section class="series" style="${tintVars(t.tintHex)}">${seriesHeader(t, all.length, edit)}<div class="series-b">${body}</div></section>`;
}
// 商品的各幣別售價：台幣沒定價用紅字「台幣未定價」，其他幣別有定價才列（2026-10-27）
function priceSummary(p) {
  const parts = [];
  if (priceIn(p, 'TWD') == null) parts.push(`<span style="color:var(--danger)">台幣未定價</span>`);
  for (const c of pricedCurrencies(p)) parts.push(`<span style="color:${c === 'TWD' ? 'var(--pink-deep)' : 'var(--ink-soft)'}">${money(priceIn(p, c), c)}</span>`);
  if (!pricedCurrencies(p).length) parts.push(`<span class="soft">點這裡補售價</span>`);
  return `<span class="cap bold row g8 wrap" style="gap:2px 8px">${parts.join('')}</span>`;
}
function ownerRow(p, dotHex) {
  const low = isLowStock(p);
  return `<div class="prow"><button class="grow row g8" style="text-align:left"${act('openProduct', p.id)}>${dotHex ? `<i class="dot" style="background:#${dotHex};flex:none"></i>` : ''}<span class="grow"><span class="heavy sub" style="display:block">${esc(p.name)}</span>${priceSummary(p)}</span><span class="soft">${icon('pencil', 14)}</span></button>
    ${p.digital ? `<span class="cap bold soft" style="width:84px;text-align:center">電子檔</span>` : `<div style="width:84px;display:flex;flex-direction:column;align-items:center;gap:4px"><b class="sub num" style="color:${p.stock == null ? 'var(--ink-soft)' : low ? 'var(--orange-deep)' : 'var(--ink)'}">${stockLabel(p)}</b><button class="cbtn green"${act('openRestock', p.id)}>進貨</button></div>`}</div>`;
}

// ================= Coser 名冊（公司，2026-10-27） =================
function viewRoster() {
  const u = U.user, list = rosterFor(u), inRoster = new Set(list.map(r => r.id));
  const missing = COSERS.filter(c => !inRoster.has(c.id) && SB().themes.some(t => t.coserID === c.id));
  let html = ''; // 2026-12-05：不在 App 裡登記新 Coser（後台直接建立名冊與帳號）
  if (list.length) html += card(stitle('已登記', list.length) + list.map(r => `<button class="row" style="width:100%;min-height:64px;gap:12px"${act('openProfile', r.id)} id="roster-${esc(r.id)}">${avatar(coser(r.id), 44)}<span class="grow" style="text-align:left"><b style="display:block;font-size:16px">${esc(r.cosName)}</b><span class="cap soft">${esc([r.status !== '合作中' ? r.status : null, r.plan ? planLabel(r.plan) : null, r.contractDate ? `簽約 ${r.contractDate}` : null, `CoserID ${r.id}`].filter(Boolean).join('・'))}</span>${r.hasLogin ? '' : `<br>${pill('登入帳號未建立', 'var(--orange-deep)', 'var(--orange-pale)')}`}</span><span class="cap bold soft">${r.photos.length} 頁</span><span class="soft">${icon('chevron-right', 16, 3)}</span></button>`).join(HR), 'p10');
  if (missing.length) html += card(stitle('名冊資料待補', missing.length) + missing.map(c => `<div class="row" style="min-height:52px;gap:12px">${avatar(c, 40)}<span class="grow"><b class="sub" style="display:block">${esc(c.name)}</b><span class="cap soft">CoserID ${esc(c.id)}・本名、方案、簽約日、合約照片還沒填</span></span></div>`).join(HR));
  return { title: '名冊', html, cls: 'narrowcol' };
}

// ================= 會員（Coser） =================
function viewMembers() {
  const u = U.user, mine = membersFor(u), kw = normalizeFan(U.memberSearch);
  const list = mine.filter(m => !kw || m.fanID.includes(kw) || m.nickname.toUpperCase().includes(kw)).sort((a, b) => b.createdAt - a.createdAt);
  let body;
  if (!memberCardOn()) body = card(empty('heart-off', '會員卡已關閉。到「更多」打開後才能使用。'));
  else if (!mine.length) body = card(`<div class="stack center" style="gap:12px"><span style="color:var(--pink-light)">${icon('heart', 40)}</span><b style="font-size:17px">還沒有會員</b>${btn('新增會員', 'openMember', '', { ic: 'plus', cls: 'member-add-big' })}</div>`, 'p24');
  else if (!list.length) body = card(empty('search', '找不到符合的會員'));
  else body = card(list.map(m => { const out = memberSales(m).filter(s => s.status === 'outstanding'); return `<button class="row" style="width:100%;padding:10px 0"${act('pushMember', m.id)}><span style="width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--pink-pale);color:var(--pink)">${icon('heart', 20)}</span><span class="grow"><b style="display:block;font-size:16px">${esc(memberName(m))}${contactBadge(m.fanID)}</b><span class="cap soft">${esc(spendText(memberSpend(m)))}</span></span>${out.length ? pill(`待收 ${out.length}`, 'var(--orange-deep)', 'var(--orange-pale)') : ''}<span class="soft">${icon('chevron-right', 16, 3)}</span></button>`; }).join(HR), 'p10');
  const addBtn = memberCardOn() && mine.length ? btn('新增會員', 'openMember', '', { ic: 'plus', cls: 'member-add-big' }) : '';
  return { title: '會員', html: addBtn + `<div class="search">${icon('search', 18)}${inp('memberSearch', { ph: '搜尋會員編號或暱稱' })}</div>${body}`, cls: 'narrowcol' };
}
function viewMemberDetail(id) {
  const m = SB().members.find(x => x.id === id); if (!m) return { title: '會員', html: empty('search', '找不到這位會員') };
  const hist = memberSales(m);
  return { title: '會員', cls: 'narrowcol', html: card(`<div class="t-big">${esc(memberName(m))}${contactBadge(m.fanID)}</div>${info('會員編號', memberNoText(m.fanID))}${info('加入日期', dayText(dayKey(new Date(m.createdAt))))}${info('累積消費', spendText(memberSpend(m)))}${m.note ? info('備註', m.note) : ''}${btn('編輯資料', 'openMember', m.id, { kind: 'secondary', ic: 'pencil' })}`) + card(stitle('消費紀錄', hist.length) + (hist.length ? joinRows(hist, s => saleRow(s, true)) : empty('inbox', '還沒有消費紀錄'))) };
}

// ================= 會員消費（Coser 管理帳號，2026-11-10） =================
// 一位客人在店裡（座位結帳）和每位 Coser 身上各花多少。只能看；登記、修改會員是店鋪管理帳號的事。
function viewMemberSpend() {
  const kw = (U.memberSpendSearch || '').trim(), digits = normalizeMemberNo(kw);
  const rows = shopMembers().filter(m => !kw || (digits && (m.id.includes(digits) || (m.phone || '').includes(digits))) || (m.name || '').includes(kw))
    .map(m => ({ m, o: memberOverview(m.id) })).sort((a, b) => b.o.total - a.o.total || cmp(a.m.id, b.m.id));
  let body;
  if (!shopMembers().length) body = card(empty('heart', '還沒有店鋪會員（店鋪管理帳號在店裡登記）'));
  else if (!rows.length) body = card(empty('search', '找不到符合的會員'));
  else body = card(rows.map(({ m, o }) => `<button class="row" id="member-spend-${m.id}" style="width:100%;padding:10px 0"${act('pushMemberSpend', m.id)}><span style="width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--pink-pale);color:var(--pink)">${icon('heart', 20)}</span><span class="grow"><b style="display:block;font-size:16px">${esc(m.name || '（沒有稱呼）')}${contactBadge(m.id)}</b><span class="cap soft num">${esc(memberNoText(m.id))}・店裡 ${money(o.shop.total)}・Coser ${money(o.coserTotal)}</span></span><b class="num">${money(o.total)}</b><span class="soft">${icon('chevron-right', 16, 3)}</span></button>`).join(HR), 'p10');
  return { title: '會員消費', html: `<div class="search">${icon('search', 18)}${inp('memberSpendSearch', { ph: '搜尋電話、會員編號或稱呼' })}</div>${body}`, cls: 'narrowcol' };
}
function viewMemberSpendDetail(id) {
  const m = shopMemberByID(id); if (!m) return { title: '會員消費', html: empty('search', '找不到這位會員') };
  const o = memberOverview(id);
  const head = card(`<div class="cap heavy soft">會員編號</div><div class="num" style="font-size:28px;font-weight:900;letter-spacing:2px;color:var(--pink-deep)">${esc(memberNoText(m.id))}</div>
    ${contactInfo('稱呼', m.name || '（沒有）', m.id)}${info('生日', birthdayText(m.birthday))}${info('電話', m.phone || '')}
    <div class="row" id="member-spend-total" style="padding-top:6px"><b class="grow" style="font-size:17px">消費合計</b><b class="num" style="font-size:26px;color:var(--pink-deep)">${money(o.total)}</b></div>`);
  const shop = card(stitle('店裡（座位結帳）') + `<div id="member-spend-shop">${info('合計', money(o.shop.total))}${info('來店次數', `${o.shop.count} 次`)}${o.shop.outstanding ? info('其中待收', money(o.shop.outstanding)) : ''}</div>`);
  const coserRows = o.cosers.length ? o.cosers.map(r => { const c = coser(r.coserID); return `<div class="row" id="member-spend-coser-${esc(r.coserID)}" style="padding:8px 0">${c ? avatar(c, 36) : ''}<div class="grow"><div class="bold">${esc(c?.shortName || r.coserID)}</div><div class="cap soft">${r.count} 筆${r.outstanding ? `・待收 ${money(r.outstanding)}` : ''}${r.noRate ? `・${r.noRate} 筆外幣沒有匯率沒算` : ''}</div></div><b class="num">${money(r.twd)}</b></div>`; }).join(HR) : empty('inbox', '還沒有在 Coser 身上的消費');
  const cosers = card(stitle('各 Coser', o.cosers.length) + coserRows + (o.cosers.length ? HR + info('Coser 合計', money(o.coserTotal)) : ''));
  return { title: '會員消費', cls: 'narrowcol', html: head + shop + cosers };
}

// ================= 店鋪會員（店鋪管理帳號，2026-11-10） =================
/** 輸入會員編號時的提示（showName：店鋪看得到稱呼；Coser 只看到編號） */
function memberNoHint(raw, showName) {
  const st = memberNoState(raw), n = normalizeMemberNo(raw), m = st === 'ok' ? shopMemberByID(n) : null;
  if (st === 'ok') return `<div class="row g8 cap bold" id="member-no-ok" style="color:var(--green-deep)">${icon('heart', 14)}店鋪會員 ${esc(memberNoText(n))}${showName && m.name ? `・${esc(m.name)}${contactBadge(n)}` : ''}</div>`;
  if (st === 'bad') return `<div class="cap bold" id="member-no-bad" style="color:var(--danger)">找不到這個會員編號，請再確認（要先在店裡登記會員）。</div>`;
  if (st === 'typing') return `<div class="cap soft">會員編號是 8 個數字。</div>`;
  return '';
}
const maskPhone = p => p && p.length > 6 ? `${p.slice(0, 4)}••${p.slice(-3)}` : (p || '');
// ================= 客人 App 連動：兌換道具、客人預約（2026-11-13；店鋪管理、女僕管理、女僕個人） =================
const liveOnly = (title, what) => ({ title, html: card(`<div class="stack center" style="gap:10px"><span style="color:var(--pink)">${icon('info', 36)}</span><b>${esc(what)}要接後端才能用</b><span class="cap soft">資料在希恩絲學院 App 那邊，網址加上 ?api= 接後端再試。</span></div>`, 'p24'), cls: 'narrowcol' });
// 本桌已核銷明細只供收款時核對。跟著這次視窗存活，不進桌單、快照或待送佇列。
const paidItemsBySheet = new WeakMap();
function isDeliveryItem(name) {
  // seat-redemptions、redeem-list 未帶商品代碼。未分組待辦的 label 可能另附指名。
  return /^(?:線上拍立得|線上實體拍立得|數位拍立得獨照)(?:$|（指名 |（已付|・已付)/.test(String(name || '').trim());
}
async function readPaidItems(sh, state) {
  const { seatID, recordID, memberID, login } = state;
  const current = () => U.sheet === sh && U.user === login && !!LIVE?.token && !LIVE.mustChange &&
    !sh.finished && !sh.checkoutPending && paidItemsBySheet.get(sh) === state &&
    seatSession(seatID)?.id === recordID && seatSession(seatID)?.memberID === memberID;
  try {
    const d = await liveFetch('/link/shop/seat-redemptions?seatID=' + encodeURIComponent(seatID) + '&recordID=' + encodeURIComponent(recordID));
    if (!current()) return;
    if (d?.seatID !== seatID || d.recordID !== recordID || d.memberID !== memberID || !Array.isArray(d.items) ||
        !d.items.every(x => typeof x?.name === 'string' && x.quantity === 1 &&
          (x.paidAmount === null || (Number.isSafeInteger(x.paidAmount) && x.paidAmount > 0)))) {
      state.error = '明細與桌單不符或資料不完整，請重新核對。';
    } else {
      state.items = d.items.filter(x => !isDeliveryItem(x.name) && !isDeliveryItem(x.itemName));
    }
  } catch (e) {
    if (!current()) return;
    state.error = e.status === 404 ? '無法確認這張使用中的桌單，請返回核對座位。' : '已付道具讀取失敗，請重試。';
  }
  if (current()) render();
}
function seatPaidItemsHTML(sh, ss) {
  if (!LIVE?.token || LIVE.mustChange || !U.user || U.user.id === 'review:staff' || !ss.id) return '';
  let state = paidItemsBySheet.get(sh);
  if (state && (state.changed || state.login !== U.user || state.seatID !== sh.id || state.recordID !== ss.id || state.memberID !== ss.memberID)) {
    // 換客或改綁後，舊視窗不能自動接上新客人的明細。
    paidItemsBySheet.set(sh, { changed: true });
    return card('桌單或綁定會員已變動，請返回座位圖重新核對已付道具。');
  }
  if (!state || state.reload) {
    state = { login: U.user, seatID: sh.id, recordID: ss.id, memberID: ss.memberID };
    paidItemsBySheet.set(sh, state);
    if (ss.memberID) void readPaidItems(sh, state);
  }
  if (!ss.memberID) return '';
  const { items, error } = state;
  const reload = items || error ? `<button class="cbtn ghost"${act('seatPaidReload')}>${error ? '重試' : '更新'}</button>` : '';
  const rows = error ? `<div class="sub" style="color:var(--danger)">${esc(error)}</div>`
    : !items ? '讀取中…' : !items.length ? '本桌目前沒有已核銷道具。'
    : items.map(x => {
      const maid = x.maidName || x.maidID || '未記錄';
      const label = x.itemName && x.paidLabel ? x.itemName + '・' + x.paidLabel : x.name;
      return `<div class="row g8 wrap"><span class="grow stack" style="min-width:0;overflow-wrap:anywhere"><b class="sub">${esc(label)} × ${x.quantity}</b><span class="cap soft">核銷女僕　${esc(maid)}</span></span><span class="num sub">${x.paidAmount == null ? '無實付金額紀錄' : money(x.paidAmount)}</span></div>`;
    }).join(HR);
  return card(`<div id="seat-paid-items" class="stack g8" aria-live="polite"><div class="row g8"><b class="grow">已付道具</b>${reload}</div><span class="cap bold" style="color:var(--green-deep)">僅供核對，不計入本次應收</span>${rows}</div>`);
}

function viewRedeem() {
  if (!LIVE) return liveOnly('兌換道具', '兌換');
  const r = U.redeem || (U.redeem = { code: '', busy: false, last: null, scanning: false, list: null, listBusy: false, listError: null, redeemingID: null });
  const ex = dayExtrasOf(today());
  let html = ex.itemRedemptions.count ? card(`<div class="stack g8" id="redeem-today">${stitle('今日道具核銷', ex.itemRedemptions.count)}${info('核銷金額（有定價的）', money(ex.itemRedemptions.amount))}${ex.itemRedemptions.unpricedCount ? `<span class="cap soft">另有 ${ex.itemRedemptions.unpricedCount} 件沒有定價，只計件數</span>` : ''}</div>`) : '';
  // 待核銷清單（2026-12-07 改制）：客人入座後使用道具就轉待兌換、不指名女僕，核銷當下才決定歸屬；女僕個人帳號後端只回未指名＋指名她自己的。清單是空的就不顯示卡（同今日彙總的慣例）。
  if (!r.list && !r.listBusy && !r.listError) liveRedeemList();
  const pending = r.list?.filter(x => !isDeliveryItem(x.name));
  if (r.listError) html += card(`<div class="stack g8" id="redeem-list">${stitle('待核銷清單')}<div class="cap" style="color:var(--danger)">${esc(r.listError)}</div>${btn('重新讀取', 'redeemListReload', null, { kind: 'secondary', ic: 'history' })}</div>`);
  else if (!r.list) html += card(`<div class="stack g8" id="redeem-list">${stitle('待核銷清單')}<div class="cap soft">讀取中…</div></div>`);
  else if (pending.length) html += card(`<div id="redeem-list">${stitle('待核銷清單', pending.length)}${pending.map(x => `<div class="row g8" id="redeem-item-${esc(x.itemID)}"><span class="grow stack" style="gap:2px"><b>${esc(x.name || '')}</b><span class="cap soft">${esc(x.memberName || '')}${contactBadge(x.memberCode, x.contactReported)}${x.memberCode ? `・會員 ${esc(memberNoText(x.memberCode))}` : ''}・${x.maidName ? `指定 ${esc(x.maidName)}` : '未指定女僕（核銷時決定歸屬）'}</span><span class="cap soft num">${x.requiresQr ? '需掃描限時使用碼' : '兌換碼 ' + esc(x.code || '')}${x.at ? `・使用 ${esc(x.at)}` : ''}</span></span>${btn(r.redeemingID === x.itemID ? '核銷中…' : x.requiresQr ? '掃碼' : '核銷', 'redeemItem', x.itemID, { ic: x.requiresQr ? 'camera' : 'check', cls: 'redeem-item-btn', dis: !redeemReady(r) })}</div>`).join(HR)}</div>`);
  html += card(`<div class="stack g8"><b class="sub">對方出示的兌換碼</b>${inp('redeem.code', { ph: '例如 AB12CD34', enter: 'redeemSubmit' })}
    <div class="row g8 wrap">${btn(r.busy ? '兌換中…' : '兌換', 'redeemSubmit', null, { ic: 'check', dis: !redeemReady(r) || (r.code || '').replace(/[^A-Za-z0-9]/g, '').length < 6 })}<button class="cbtn ghost"${act('redeemScan')}>${icon('camera', 16)}${r.scanning ? '停止掃描' : '用相機掃描'}</button></div>
    ${r.scanning ? '<video id="redeem-video" playsinline muted style="width:100%;max-height:280px;border-radius:12px;background:#000"></video>' : ''}
    </div>`);
  if (r.last) {
    const x = r.last, ok = x.result === 'redeemed';
    html += card(`<div class="row g8" id="redeem-result"><span style="color:${ok ? 'var(--green-deep)' : 'var(--danger)'}">${icon(ok ? 'circle-check' : 'circle-x', 28)}</span><div class="grow stack" style="gap:2px"><b>${esc(x.message)}</b>${x.name ? `<span class="cap soft">${esc(x.name)}・${esc(x.memberName || '')}${contactBadge(x.memberCode, x.contactReported)}</span>` : ''}${x.redeemedAt ? `<span class="cap soft">兌換時間 ${esc(timeText(Date.parse(x.redeemedAt)))}</span>` : ''}</div></div>`);
  }
  return { title: '兌換道具', html: maidDutyBanner() + html, cls: 'narrowcol' };
}
function viewGuestBookings() {
  if (!LIVE) return liveOnly('來賓預約', '來賓預約');
  const g = U.guestBk || (U.guestBk = { day: today(), data: null, busy: false, error: null });
  if (!g.data && !g.busy && !g.error) liveGuestBookings();
  const d = g.data;
  let html = card(`<div class="row g8"><button class="cbtn ghost"${act('guestBkDay', -1)}>${icon('chevron-left', 16)}</button><b class="grow" style="text-align:center">${esc(g.day)}</b><button class="cbtn ghost"${act('guestBkDay', 1)}>${icon('chevron-right', 16)}</button><button class="cbtn ghost"${act('guestBkDay', 0)}>今天</button></div>`);
  if (g.error) html += card(`<div class="cap" style="color:var(--danger)">${esc(g.error)}</div>`);
  if (!d) return { title: '來賓預約', html: html + card('<div class="cap soft">讀取中…</div>'), cls: 'narrowcol' };
  html += card(stitle('各時段人數') + d.slots.map(sl => { const n = d.counts?.[sl] || 0; return `<div class="row"><span class="grow">${esc(sl)}</span><b class="num"${n >= d.capacity ? ' style="color:var(--danger)"' : ''}>${n} / ${d.capacity}${n >= d.capacity ? '（已滿）' : ''}</b></div>`; }).join(HR));
  html += card(stitle('預約', d.reservations.length) + (d.reservations.length ? d.reservations.map(x => `<div class="row" id="gbk-${esc(x.reservationID)}"><span class="grow stack" style="gap:2px"><b>${esc(x.name)}${contactBadge(x.memberCode, x.contactReported)}</b><span class="cap soft">${esc(x.slot)}・${x.party} 位・會員 ${esc(memberNoText(x.memberCode))}</span></span><span class="cap soft">${esc(x.status)}</span></div>`).join(HR) : empty('calendar-clock', '這天還沒有來賓預約')));
  return { title: '來賓預約', html, cls: 'narrowcol' };
}
async function liveRedeemList() {
  const r = U.redeem; if (!r || r.listBusy) return;
  r.listBusy = true; r.listError = null;
  try { const d = await liveFetch('/link/shop/redeem-list'); if (U.redeem === r) r.list = Array.isArray(d.items) ? d.items : []; }
  catch (e) { if (U.redeem === r) r.listError = liveMessage(e); }
  r.listBusy = false;
  if (r.reloadAfterRead && U.redeem === r) { r.reloadAfterRead = false; r.list = null; return liveRedeemList(); }
  render();
}
// 核銷選人（2026-12-07 改制）：當下在班的女僕＝今日班表已報到、未下班（跟後端 onDutyMaidIDs 同口徑）；名字以名冊為準
const onDutyMaidsForRedeem = () => {
  const seen = new Map();
  for (const x of schedule().shifts) {
    if (x.day === today() && x.status === '已報到' && !x.checkOutAt && x.maidID && !seen.has(x.maidID)) {
      const m = seatBoard().maids.find(m => m.id === x.maidID);
      seen.set(x.maidID, { id: x.maidID, name: m?.name || x.maidName || x.maidID });
    }
  }
  return [...seen.values()];
};
// 店鋪／女僕管理核銷前先選在班女僕（女僕個人不走這裡：後端以核銷人本人為歸屬並驗她在班）；沒人在班就擋下
function pickRedeemMaid(run, item) {
  const duty = onDutyMaidsForRedeem();
  if (!duty.length) { show('failure', '目前沒有在班女僕，不能核銷。等女僕報到後再試。'); return; }
  const assigned = item?.maidName ? `原指名 ${item.maidName}。` : '';
  const owner = U.user;
  ask('這張算哪位女僕的？', assigned + '核銷後業績與分潤算給她，請選當下在班的女僕。', duty.map(m => ({ label: m.name, run: () => {
    if (owner !== U.user) return;
    if (!onDutyMaidsForRedeem().some(x => x.id === m.id)) return show('failure', '請重新選擇當班女僕。');
    run(m.id);
  } })), '取消');
}
// 核銷前的候選與確認都不入帳。業績日期和實付價由後端核銷紀錄決定。
function refreshAfterRedemption() {
  loadSeatRedeems(true);
  const day = today(), month = day.slice(0, 7);
  delete dayExtrasCache[day];
  liveDayExtras(day, true);
  invalidateStats(month);
  if (maidOf(U.user)) {
    delete MAID_INCOME.byMonth[month];
    delete MAID_INCOME.error[month];
    delete MAID_INCOME.loading[month];
    refreshMaidTodos();
  }
  const paid = paidItemsBySheet.get(U.sheet);
  if (paid) paid.reload = true;
}
const redeemReady = r => !!LIVE?.token && !LIVE.mustChange && !!U.user && !!r && !r.busy && !r.redeemingID;
async function submitRedemption(r, path, body) {
  if (!redeemReady(r) || U.redeem !== r) return;
  if (r.scanning) stopRedeemScan();
  const login = U.user, current = () => U.user === login && U.redeem === r;
  if (body.code) { r.busy = true; r.last = null; }
  else r.redeemingID = body.itemId;
  render();
  try {
    const x = await liveFetch(path, body);
    if (!current()) return;
    if (body.code) { r.last = x; r.code = ''; }
    if (x?.result === 'redeemed') {
      const item = body.itemId && r.list?.find(i => i.itemID === body.itemId);
      show('success', trimOrNull(x.message) || (body.code && x.name ? `已兌換 ${x.name}` : `已核銷 ${x.name || item?.name || '道具'}`));
      refreshAfterRedemption();
    } else if (x?.result === 'alreadyRedeemed') show('info', trimOrNull(x.message) || '這件道具已經核銷過了');
    else show('failure', trimOrNull(x?.message) || (body.itemId ? '找不到這件待核銷道具' : '無法確認核銷結果，請核對明細。'));
    if (r.listBusy) r.reloadAfterRead = true;
    else { r.list = null; liveRedeemList(); }
    if (isScheduleManager(U.user) && !isReviewStaff()) refreshShopTodos();
  } catch (e) {
    if (!current()) return;
    const message = !e.status ? '尚未確認核銷結果，請先核對座位明細。'
      : e.status === 404 && (!e.message || e.message === '後端回應 404')
        ? (body.code ? '找不到這個兌換碼' : '找不到這件待核銷道具') : liveMessage(e);
    if (body.code) r.last = { message };
    show('failure', message);
  } finally {
    if (current()) { r.busy = false; r.redeemingID = null; render(); }
  }
}
// 一般兌換碼沿用既有格式。限時碼含連字號及小寫字元，須原樣傳送。
function doRedeemCode(code, maidId) {
  return submitRedemption(U.redeem, '/link/shop/redeem', maidId ? { code, maidId } : { code });
}
function doRedeemItem(itemId, maidId) {
  return submitRedemption(U.redeem, '/link/shop/redeem-item', maidId ? { itemId, maidId } : { itemId });
}
async function previewRedeemCode(r, code, expectedId) {
  const login = U.user, me = maidOf(login);
  if (!me && role() !== 'shopManager') return show('failure', '請用店鋪管理或當班女僕帳號掃描使用碼。');
  if (!/^LSQ-[a-f0-9]{32}$/.test(code)) return show('failure', '使用碼格式不符，請重新掃描。');
  const current = () => U.user === login && U.redeem === r && currentSectionName() === 'redeem' && r.code.trim() === code;
  r.busy = true; r.last = null; render();
  try {
    const d = await liveFetch('/link/shop/redeem-preview', { code });
    if (!current() || U.confirm || U.sheet) return;
    if (!d?.ok || !d.itemID || !d.name || isDeliveryItem(d.name) || !d.seat || !d.seatRecordId ||
        !d.memberCode || !Number.isSafeInteger(d.amount) || d.amount <= 0 || !Number.isFinite(d.expiresAt) ||
        (expectedId && d.itemID !== expectedId)) {
      show('failure', '使用碼與待核銷道具不符，請重新核對。'); return;
    }
    // 候選人已由後端依當班、原指名、會員關係及操作者篩選。沒有候選人就停止核銷。
    const maids = Array.isArray(d.eligibleMaids) ? d.eligibleMaids.filter(m => m?.maidID && (!me || m.maidID === me.id)) : [];
    if (Date.now() >= d.expiresAt) { show('failure', '使用碼已失效，請重新掃描。'); return; }
    if (!maids.length) { show('failure', '目前沒有符合這件道具核銷條件的當班女僕。'); return; }
    ask(me ? '確認由本人核銷？' : '選核銷的當班女僕',
      `${d.seat}・${d.memberName || memberNoText(d.memberCode)}・${d.name} ${money(d.amount)}。確認核銷後才認列業績。`,
      maids.map(m => ({ label: m.name || m.maidID, run: () => {
        if (!current() || !redeemReady(r) || Date.now() >= d.expiresAt) {
          show('failure', '使用碼已失效或資料已變更，請重新掃描。'); return;
        }
        doRedeemCode(code, me ? null : m.maidID);
      } })), '取消');
  } catch (e) {
    if (current()) r.last = { message: liveMessage(e) };
  } finally {
    if (U.redeem === r && U.user === login) { r.busy = false; render(); }
  }
}
async function liveGuestBookings() {
  const g = U.guestBk; g.busy = true; g.error = null;
  try { const d = await liveFetch(`/link/shop/reservations?day=${g.day}`); if (U.guestBk === g && d.day === g.day) g.data = d; }
  catch (e) { g.error = liveMessage(e); }
  g.busy = false; render();
}
// 掃描開相機（2026-12-14，桌面相容）：先試後鏡頭；桌面機沒有後鏡頭或 constraints 被拒（OverconstrainedError／NotFoundError）時退回任一可用攝影機。
// 權限被拒（NotAllowedError）不退回、直接往外丟，由各掃描的 catch 用 scanFailText 給明確提示＋手打備援。
async function openScanCamera() {
  try { return await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); }
  catch (e) { if (e && (e.name === 'OverconstrainedError' || e.name === 'NotFoundError')) return navigator.mediaDevices.getUserMedia({ video: true }); throw e; }
}
const scanFailText = (e, manual) => e && e.name === 'NotAllowedError' ? `相機權限被拒絕了：請點瀏覽器網址列旁的相機圖示，允許這個網站使用相機，再按一次掃描；也可以${manual}` : `打不開相機，${manual}`;
const _scanCanvas = document.createElement('canvas');
let _zxReader = null, _zxHints = null;
// 掃描解碼（2026-12-14 改版，Yume 裁示換庫）：內嵌 ZXing 逐幀解碼，QR 與一維條碼都能掃
// （Code 39 載具／Code 128／EAN／UPC／Codabar／ITF），不依賴 BarcodeDetector（Windows 版 Chrome 支援不完整）。
// 回傳形狀比照 BarcodeDetector 的 [{rawValue}]，各掃描沿用原本的挑碼邏輯。
function detectFrameCodes(v) {
  if (!v || v.readyState < 2 || typeof ZXing === 'undefined' || !v.videoWidth) return [];
  if (!_zxReader) {
    const F = ZXing.BarcodeFormat;
    _zxHints = new Map();
    _zxHints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS, [F.QR_CODE, F.CODE_39, F.CODE_128, F.EAN_13, F.EAN_8, F.UPC_A, F.UPC_E, F.CODABAR, F.ITF]);
    _zxHints.set(ZXing.DecodeHintType.TRY_HARDER, true);
    _zxReader = new ZXing.MultiFormatReader();
  }
  const scale = Math.min(1, 1280 / v.videoWidth);
  _scanCanvas.width = Math.max(1, Math.round(v.videoWidth * scale));
  _scanCanvas.height = Math.max(1, Math.round(v.videoHeight * scale));
  const cx = _scanCanvas.getContext('2d', { willReadFrequently: true });
  if (!cx) return [];
  cx.drawImage(v, 0, 0, _scanCanvas.width, _scanCanvas.height);
  let img;
  try { img = cx.getImageData(0, 0, _scanCanvas.width, _scanCanvas.height); } catch (e) { return []; }
  const d = img.data, ints = new Int32Array(img.width * img.height);
  for (let i = 0, j = 0; i < ints.length; i++, j += 4) ints[i] = (d[j] << 16) | (d[j + 1] << 8) | d[j + 2];
  try {
    const bmp = new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(new ZXing.RGBLuminanceSource(ints, img.width, img.height)));
    const r = _zxReader.decode(bmp, _zxHints);
    const t = r && r.getText ? r.getText() : '';
    return t ? [{ rawValue: t, qr: r.getBarcodeFormat?.() === ZXing.BarcodeFormat.QR_CODE }] : [];
  } catch (e) { return []; }
}
let redeemStream = null;
function stopRedeemScan() { if (redeemStream) { redeemStream.getTracks().forEach(t => t.stop()); redeemStream = null; } if (U.redeem) U.redeem.scanning = false; }
async function startRedeemScan(expectedId) {
  if (!navigator.mediaDevices?.getUserMedia || typeof ZXing === 'undefined') { show('info', '這個瀏覽器不能掃描，請直接輸入兌換碼。'); render(); return; }
  const login = U.user;
  try {
    const stream = await openScanCamera();
    if (login !== U.user || currentSectionName() !== 'redeem') { stream.getTracks().forEach(t => t.stop()); return; }
    redeemStream = stream;
    U.redeem.scanning = true; render();
    const tick = async () => {
      if (login !== U.user || stream !== redeemStream) return;
      const v = document.getElementById('redeem-video'); if (!redeemStream) return;
      if (v && !v.srcObject) { v.srcObject = redeemStream; v.play().catch(() => {}); }
      try {
        const found = v && v.readyState >= 2 ? await detectFrameCodes(v) : [];
        if (login !== U.user || stream !== redeemStream) return;
        const code = found.map(x => x.rawValue).find(t => /[A-Za-z0-9]{6,}/.test(t || ''));
        if (code) { stopRedeemScan(); U.redeem.code = code.replace(/^.*[:=]/, '').trim(); A.redeemSubmit(expectedId); render(); return; }
      } catch (e) { /* 這張畫面讀不到，下一張再試 */ }
      setTimeout(tick, 300);
    };
    tick();
  } catch (e) { if (login !== U.user) return; stopRedeemScan(); show('failure', scanFailText(e, '直接輸入兌換碼。')); render(); }
}

// ----- 櫃檯 QR 儲值（2026-12-10 Yume 定案；只有店鋪管理帳號看得到這頁，後端也只放行店鋪管理帳號） -----
// 客人 App 出 30 秒動態碼（金額發碼時綁定、單次有效）：掃描 → 後端預覽回客人與金額 → 店員確認已收款才入帳。
// 跟會員儲值（掃會員 QR＋手輸金額）是兩條路，互不影響。
let qrTopupStream = null, qrTopupRun = null;
function releaseQrTopupTracks(stream) {
  for (const track of stream.getTracks()) { try { track.stop(); } catch { /* 其餘軌仍須停止 */ } }
}
function stopQrTopupScan() {
  qrTopupRun = null;
  const stream = qrTopupStream;
  qrTopupStream = null;
  if (U.qrTopup) U.qrTopup.scanning = false;
  if (stream) {
    releaseQrTopupTracks(stream);
    const v = document.getElementById('qrtopup-video');
    if (v?.srcObject === stream) v.srcObject = null;
  }
}
function suspendQrTopup() {
  if (!qrTopupRun && !qrTopupStream) return;
  stopQrTopupScan();
  render();
}
window.addEventListener('pagehide', suspendQrTopup);
document.addEventListener('pause', suspendQrTopup);
document.addEventListener('visibilitychange', () => { if (document.hidden) suspendQrTopup(); });
async function startQrTopupScan() {
  const r = U.qrTopup, login = U.user;
  if (!r || !login || qrTopupRun || document.hidden || currentSectionName() !== 'qrTopup') return;
  if (!navigator.mediaDevices?.getUserMedia || typeof ZXing === 'undefined') { show('info', '這個瀏覽器不能掃描，請把客人 QR 裡的碼貼到輸入框。'); render(); return; }
  // 退頁再回同一頁也必須換一次請求，防止先前的權限或辨識結果接管新串流。
  const run = qrTopupRun = {};
  const active = () => run === qrTopupRun && login === U.user && U.qrTopup === r &&
    !document.hidden && currentSectionName() === 'qrTopup' && !r.busy && !r.preview && !r.result;
  const stopMine = () => { if (run === qrTopupRun) stopQrTopupScan(); };
  try {
    const stream = await openScanCamera();
    if (!active()) { releaseQrTopupTracks(stream); stopMine(); return; }
    qrTopupStream = stream;
    r.scanning = true; render();
    const tick = async () => {
      if (!active() || !r.scanning || stream !== qrTopupStream) { stopMine(); return; }
      const v = document.getElementById('qrtopup-video');
      if (!v) { stopMine(); return; }
      if (!v.srcObject) { v.srcObject = stream; v.play().catch(() => {}); }
      try {
        const found = v.readyState >= 2 ? await detectFrameCodes(v) : [];
        if (!active() || stream !== qrTopupStream) { stopMine(); return; }
        const raw = found.map(x => String(x.rawValue || '').trim()).find(t => t.startsWith('SCI-TOPUP|'));
        if (raw) { stopMine(); r.code = raw; render(); A.qrTopupPreview(); return; }
      } catch (e) { /* 這張畫面讀不到，下一張再試 */ }
      if (active()) setTimeout(tick, 300);
      else stopMine();
    };
    tick().catch(stopMine);
  } catch (e) {
    const notify = active();
    stopMine();
    if (notify) { show('failure', scanFailText(e, '把客人 QR 裡的碼貼到輸入框。')); render(); }
  }
}
function viewQrTopup() {
  if (!LIVE) return liveOnly('儲值', '儲值');
  const r = U.qrTopup || (U.qrTopup = { code: '', preview: null, method: '現金', busy: false, error: null, result: null, scanning: false });
  let html = '';
  if (r.result) {
    const d = r.result;
    html += card(`<div class="success" id="qrtopup-done"><span class="mark" style="--b:var(--green)">${icon('check', 40, 3)}</span><div class="t-big" style="font-size:28px">儲值完成</div><div class="num" style="font-size:40px;font-weight:900;color:var(--pink-deep)">+${money(d.amount)}</div><div class="sub bold soft">${esc(d.name)}${contactBadge(d.memberCode, d.contactReported)}・會員 ${esc(memberNoText(d.memberCode))}・目前餘額 ${money(d.balance)}${d.duplicate ? '・這枚碼已經入帳過了，沒有重複入帳' : ''}</div></div>`, 'p24')
      + btn('再儲值一筆', 'qrTopupReset', null, { kind: 'secondary', ic: 'coins', cls: 'qrtopup-again' });
    return { title: '儲值', html, cls: 'narrowcol' };
  }
  if (r.preview) {
    const p = r.preview;
    html += card(`<div class="stack" style="gap:2px"><b style="font-size:20px">${esc(p.name)}${contactBadge(p.memberCode, p.contactReported)}</b><span class="cap soft num">會員 ${esc(memberNoText(p.memberCode))}</span><span class="sub bold">目前餘額 ${money(p.balance)}</span></div>`, 'p16');
    html += card(`<div class="row"><b class="grow">儲值金額（照客人選的，改不了）</b><b class="num" style="font-size:28px;font-weight:900;color:var(--pink-deep)">${money(p.amount)}</b></div>`);
    html += `<div class="stack g8"><b class="sub">收款方式</b><div class="paygrid">${['現金', '轉帳', 'LINE Pay', '街口支付'].map(k => `<button class="paybtn${r.method === k ? ' on' : ''}" style="--fg:var(--pink-deep)"${act('qrTopupMethod', k)}${r.busy ? ' disabled' : ''} aria-pressed="${r.method === k}">${k}</button>`).join('')}</div></div>`;
    if (r.error) html += `<div class="cap bold" style="color:var(--danger)">${esc(r.error)}</div>`;
    html += btn(r.busy ? '入帳中…' : `已收款 ${money(p.amount)}，確認入帳`, 'qrTopupSubmit', null, { ic: 'check', dis: r.busy, cls: 'qrtopup-confirm' })
      + btn('重新掃描', 'qrTopupReset', null, { kind: 'secondary', ic: 'camera', dis: r.busy });
    return { title: '儲值', html, cls: 'narrowcol' };
  }
  if (r.busy) return { title: '儲值', html: card('<p role="status">正在讀取儲值碼…</p>'), cls: 'narrowcol' };
  html += card(`<div class="stack g8"><b class="sub">客人 App 的儲值專用 QR</b><span class="cap soft">請客人先在 App 裡選金額、打開儲值 QR，再掃描。QR 30 秒換一碼、只能用一次；金額照客人選的，這邊改不了。</span>${inp('qrTopup.code', { ph: '掃不到時，把 QR 裡的碼貼在這裡（SCI-TOPUP|…）' })}
    <div class="row g8 wrap">${btn(r.busy ? '讀取中…' : '讀取這枚碼', 'qrTopupPreview', null, { ic: 'search', dis: r.busy || !(r.code || '').trim(), cls: 'qrtopup-read' })}<button class="cbtn ghost"${act('qrTopupScan')}>${icon('camera', 16)}${r.scanning ? '停止掃描' : '用相機掃描'}</button></div>
    ${r.scanning ? '<video id="qrtopup-video" playsinline muted style="width:100%;max-height:280px;border-radius:12px;background:#000"></video>' : ''}
    ${r.error ? `<div class="cap bold" style="color:var(--danger)">${esc(r.error)}</div>` : ''}</div>`);
  return { title: '儲值', html, cls: 'narrowcol' };
}

function viewShopMembers() {
  const kw = (U.shopMemberSearch || '').trim(), digits = normalizeMemberNo(kw);
  const all = shopMembers().slice().sort((a, b) => (b.registeredAt ?? 0) - (a.registeredAt ?? 0));
  const list = all.filter(m => !kw || (digits && (m.id.includes(digits) || (m.phone || '').endsWith(digits))) || (m.name || '').includes(kw));
  let body;
  if (!all.length) body = card(`<div class="stack center" style="gap:12px"><span style="color:var(--pink-light)">${icon('heart', 40)}</span><b style="font-size:17px">還沒有會員</b>${btn('登記會員', 'openShopMember', '', { ic: 'user-plus', cls: 'shop-member-add-big' })}${btn('會員儲值', 'openShopTopup', '', { kind: 'secondary', ic: 'coins', cls: 'shop-topup-open' })}</div>`, 'p24');
  else if (!list.length) body = card(empty('search', '找不到符合的會員'));
  else body = card(list.map(m => { const v = shopMemberVisits(m.id); return `<button class="row" id="shop-member-${m.id}" style="width:100%;padding:10px 0"${act('pushShopMember', m.id)}><span style="width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--pink-pale);color:var(--pink)">${icon('heart', 20)}</span><span class="grow"><b style="display:block;font-size:16px">${esc(m.name || '（沒有稱呼）')}${contactBadge(m.id)}</b><span class="cap soft num">${esc(memberNoText(m.id))}・${esc(maskPhone(m.phone))}</span></span><span class="stack" style="align-items:flex-end;gap:2px"><b class="num">${money(shopMemberSpend(m.id))}</b><span class="cap soft">來店 ${v.length} 次</span></span><span class="soft">${icon('chevron-right', 16, 3)}</span></button>`; }).join(HR), 'p10');
  // 2026-11-10：登記按鈕放在頁面上（右上角的小圖示拿掉）
  const addBtn = all.length ? btn('登記會員', 'openShopMember', '', { ic: 'user-plus', cls: 'shop-member-add-big' }) + btn('會員儲值', 'openShopTopup', '', { kind: 'secondary', ic: 'coins', cls: 'shop-topup-open' }) : '';
  return { title: '會員管理', html: offlineBanner() + addBtn + `<div class="search">${icon('search', 18)}${inp('shopMemberSearch', { ph: '搜尋編號、稱呼或電話末碼' })}</div>${body}`, cls: 'narrowcol' };
}
function viewShopMemberDetail(id) {
  const m = shopMemberByID(id); if (!m) return { title: '會員', html: empty('search', '找不到這位會員') };
  const v = shopMemberVisits(id);
  const head = card(`<div class="cap heavy soft">會員編號</div><div class="num" id="shop-member-no" style="font-size:32px;font-weight:900;letter-spacing:2px;color:var(--pink-deep)">${esc(memberNoText(m.id))}</div>
    ${contactInfo('稱呼', m.name || '（沒有）', m.id)}${info('生日', birthdayText(m.birthday))}${info('電話', m.phone || '')}${info('登記', m.registeredAt ? `${dayText(dayKey(new Date(m.registeredAt)))}・${m.registeredBy || ''}` : '')}
    ${info('店內累積消費', money(shopMemberSpend(id)))}${info('來店次數', `${v.length} 次`)}${m.note ? info('備註', m.note) : ''}
    ${btn('編輯資料', 'openShopMember', m.id, { kind: 'secondary', ic: 'pencil' })}`);
  const rows = v.length ? v.map(r => `<div class="row" style="padding:8px 0"><div class="grow"><div class="bold sub">${esc(dayText(scDay(r)))} ${esc(clockText(r.closedAt))}・座位 ${esc(r.seatID)}</div><div class="cap soft">${esc(scPaymentLabel(r))}${r.payment === 'credit' ? (r.settledAt ? '・已收' : '・待收') : ''}</div></div><b class="num">${money(r.total)}</b></div>`).join(HR) : empty('inbox', '還沒有店內消費紀錄');
  return { title: '會員', cls: 'narrowcol', html: head + card(stitle('店內消費紀錄', v.length) + rows) };
}
function sheetShopMember(sh) {
  const editing = !!sh.id;
  let preview = '', can = true;
  try {
    const b = parseBirthday(sh.birthday), ph = parsePhone(sh.phone), dup = sameShopMember(b, ph, sh.id);
    if (dup && (editing || !LIVE?.token || !canResumeRegistration(U.user?.id, b, ph))) { preview = `<div class="cap bold" id="shop-member-dup" style="color:var(--danger)">這位來賓已經是會員了：${esc(memberNoText(dup.id))}${dup.name ? `（${esc(dup.name)}${contactBadge(dup.id)}）` : ''}</div>`; can = false; }
    else if (!editing && !LIVE?.token) preview = `<div class="row g8 bold" id="shop-member-preview" style="color:var(--green-deep)">${icon('heart', 16)}會員編號會是 <span class="num" style="font-size:20px">${esc(memberNoText(nextMemberNo(b, ph)))}</span></div>`;
  } catch (e) { if (!(e instanceof AppError)) throw e; can = false; if ((sh.birthday || '').length >= 4 || (sh.phone || '').length >= 8) preview = `<div class="cap bold" style="color:var(--danger)">${esc(e.message)}</div>`; }
  if (!(sh.name || '').trim()) can = false; // 稱呼必填（2026-12-05 定案：只有備註選填）
  const no = editing ? `<div class="field"><label>會員編號</label><div class="input num" style="display:flex;align-items:center;opacity:.7">${esc(memberNoText(sh.id))}</div></div>` : '';
  const lineBind = editing ? '' : `<div class="field"><label for="f-sheet-lineTemp">LINE 臨時編號（選填）</label>${inp('sheet.lineTemp', { ph: '例如 L0482136', upper: true })}
    <div class="row g8 wrap"><button class="cbtn ghost line-temp-scan"${act('lineTempScan')}>${icon('camera', 16)}${sh.lineTempScan ? '停止掃描' : '掃會員卡 QR'}</button></div>
    ${sh.lineTempScan ? '<video id="line-temp-video" playsinline muted style="width:100%;max-height:280px;border-radius:12px;background:#000"></video>' : ''}
    </div>`;
  const body = no + `<div class="field"><label for="f-sheet-name">稱呼（必填）${contactBadge(sh.id)}</label>${inp('sheet.name', { ph: '例如 阿明' })}</div>
    <div class="field"><label for="f-sheet-birthday">生日（月日 4 碼，必填）</label>${inp('sheet.birthday', { ph: '例如 3 月 1 日 → 0301', num: true, cls: 'num' })}</div>
    <div class="field"><label for="f-sheet-phone">電話（完整號碼，必填）</label>${inp('sheet.phone', { ph: '例如 0912345089', num: true, cls: 'num' })}</div>
    <div class="field"><label for="f-sheet-note">備註（選填）</label>${inp('sheet.note', { ph: '例如 喜歡芙莉蓮' })}</div>${lineBind}${preview}
    ${btn(editing ? '儲存' : '登記會員', 'saveShopMember', null, { ic: 'check', dis: !can, cls: 'shop-member-save' })}`;
  return sheetFrame({ title: editing ? '編輯會員' : '登記會員', left: tb('取消', 'closeSheet'), body });
}

// ================= 女僕管理、店鋪管理帳號（2026-11-02） =================
function viewStaffHome() {
  const r = ROLE[role()];
  return { title: '首頁', cls: 'narrowcol', html: card(`<div class="stack center" style="padding:24px 0;gap:10px" id="staff-placeholder"><span style="color:var(--pink-light)">${icon(r.icon, 44)}</span><b style="font-size:18px">${esc(r.label)}功能待補充</b></div>`) };
}
/** 店鋪座位圖（2026-12-05 定案版面）：直式 3 直欄（A、B、C）× 4 橫列（1～4），最上方黑板、最下方門口；點空位入座、點已入座的座位加購／續座／結帳 */
// ===== 座位表即時響應（2026-12-23）=====
// 開桌／綁定會員／換位／一鍵清座：按下去畫面先變，背景送後端；後端受理就換成後端回的內容，沒受理就退回原狀並說明原因。
// 這四個動作不碰錢。結帳仍然要等後端核對金額、受理收款，這裡不改那條規則，只把核對用的讀取換成不必整份重讀 Notion 的那一種。
// 暫定狀態（開桌中）只放在 SEAT_FAST，不放進 seatBoard()：liveTrack 的前後比對只看 seatBoard()，放進去會被當成本機改動再送一筆 /ops。
// 綁定、換位、清座對 seatBoard() 的暫改一律放在 await 之後（已離開 liveTrack 的比對視窗），理由相同。
const SEAT_FAST = { opening: {}, busy: 0, chain: Promise.resolve() };
const seatOpening = id => SEAT_FAST.opening[id] || null;
const seatFastBusy = () => SEAT_FAST.busy > 0;
/** 一個座位操作結束：操作途中抓的快照不能套用（可能不含這一筆），另外抓一次。不強制重讀 Notion——剛受理的寫入後端會疊在快照上。 */
function seatFastSettle() {
  if (!LIVE?.token || !U.user) return;
  if (LIVE.refreshing?.owner === U.user) LIVE.refreshing.outdated = true;
  else liveRefresh(false);
}
/** 座位操作一個一個送：開桌、換位、綁定在後端共用一把鎖，同時送會被回「正在處理其他入座」 */
function seatFastRun(task) {
  const login = U.user;
  SEAT_FAST.busy++;
  if (LIVE?.refreshing?.owner === login) LIVE.refreshing.outdated = true;
  const run = SEAT_FAST.chain.then(() => {
    if (login !== U.user || !LIVE?.token) throw new Error('登入帳號已變更');
    return task();
  });
  SEAT_FAST.chain = run.catch(() => {});
  return run.finally(() => { SEAT_FAST.busy = Math.max(0, SEAT_FAST.busy - 1); });
}
/** 後端的入座鎖正被別台占用時回 409 busy：這時什麼都還沒寫，隔一下自動再送，最多再送兩次 */
async function seatFastFetch(path, body) {
  for (let i = 0; ; i++) {
    try { return await liveFetch(path, body); }
    catch (e) {
      if (!(e && e.status === 409 && e.code === 'busy') || i >= 2) throw e;
      await new Promise(r => setTimeout(r, 400 + 300 * i));
    }
  }
}
/** 開桌中的座位磚：樣子跟剛入座一樣，下面一行寫「開桌中…」；還不能點、不能拖 */
function seatOpeningTile(id, now, tapAction) {
  const op = seatOpening(id), slow = now - op.at > 5000;
  return `<button class="seat lv-plenty" id="seat-${id}"${act(tapAction, id)} aria-busy="true" aria-label="座位 ${id}，${slow ? '還在連線' : '開桌中'}"><span class="row g4">${icon('armchair', 18)}<b>${id}</b></span><span class="tm num">${seatClock(op.endsAt - now)}</span><span class="st">${slow ? '還在連線…' : '開桌中…'}</span></button>`;
}
/**
 * 開桌：視窗馬上關、座位磚馬上變「開桌中」，背景送 /link/shop/seat-open。
 * 後端受理：照後端回的入座編號、時間、方案把這一桌放上座位圖，再抓一次後端最新資料。
 * 後端沒受理（座位已有人、會員已入座、核銷碼不對、連不上）：磚退回空位，原本的開桌視窗帶著原因開回來。
 */
async function seatFastOpen(sh, body, check) {
  const id = sh.id, login = U.user;
  if (seatOpening(id) || seatSession(id)) return;
  if (body.memberCode) {
    const other = Object.values(seatBoard().sessions).find(x => x.memberID === body.memberCode);
    if (other) { sh.error = `這位會員已經在 ${other.seatID} 入座了。`; return; }
  }
  const at = nowMs();
  SEAT_FAST.opening[id] = { at, endsAt: at + SEAT_LEN, plan: body.plan };
  sh.busy = true; sh.error = null;
  if (U.sheet === sh) U.sheet = null;
  render();
  let r = null, failed = null, taken = false;
  try {
    r = await seatFastRun(() => seatFastFetch('/link/shop/seat-open', body));
    if (!r?.ok || r.seat?.seatId !== id || !r.seat.recordId || (check && !check(r))) failed = '開桌結果未能確認，請先核對座位圖。';
  } catch (e) { failed = liveMessage(e); taken = e?.status === 409 && e.code === 'seat_occupied'; }
  finally { delete SEAT_FAST.opening[id]; sh.busy = false; }
  if (U.user !== login) return;
  if (failed) {
    // 座位被別台先開走：開桌視窗不用再開回來（那一格馬上會換成別台開的那一桌），上方提示原因就好
    if (!taken && !U.sheet && !U.confirm && !seatSession(id)) { sh.error = failed; U.sheet = sh; }
    else show('failure', `${id} 沒有開成：${failed}`);
    render(); seatFastSettle();
    return;
  }
  if (!seatSession(id)) {
    const startedAt = parseTime(r.seat.startedAt) ?? at;
    const fee = Number.isFinite(r.seat.fee) ? r.seat.fee : (SEAT_PLANS.find(p => p.id === String(r.seat.plan)) || SEAT_PLANS[0]).fee;
    if (seatBoard().leaving) delete seatBoard().leaving[id];
    seatBoard().sessions[id] = { id: r.seat.recordId, seatID: id, startedAt, endsAt: parseTime(r.seat.endsAt) ?? startedAt + SEAT_LEN, openFee: fee,
      plan: fee >= 520 ? '520' : fee >= 300 ? '300' : '200', extensions: [], addOns: [], openedBy: login.id, memberID: memberCodeFromDb(r.memberCode) || null };
  }
  show('success', r.memberCode ? `${id} 已入座並綁定會員，開始計時 90 分鐘` : `${id} 已入座，開始計時 90 分鐘`);
  render(); seatFastSettle();
}
/**
 * 綁定會員：視窗馬上關、這一桌馬上顯示會員，背景送 /link/shop/seat-bind。
 * 後端沒受理（會員已在別桌、這桌已綁別人、連不上）：把會員拿掉，綁定視窗帶著原因開回來。
 */
async function seatFastBind(sh, ss, memberID) {
  const login = U.user, id = sh.id;
  if (sh.busy) return;
  sh.busy = true; sh.error = null;
  await null;
  const had = ss.memberID;
  if (!had) ss.memberID = memberID;
  if (U.sheet === sh) U.sheet = null;
  render();
  let failed = null, r = null;
  try { r = await seatFastRun(() => seatFastFetch('/link/shop/seat-bind', { recordId: ss.id, memberCode: memberID })); }
  catch (e) { failed = liveMessage(e); }
  finally { sh.busy = false; }
  if (U.user !== login) return;
  if (failed) {
    if (!had && seatSession(id) === ss && ss.memberID === memberID) ss.memberID = null;
    if (!U.sheet && !U.confirm && seatSession(id) === ss) { sh.error = failed; U.sheet = sh; }
    else show('failure', `${id} 會員沒有綁成：${failed}`);
  } else show('success', r?.already ? `${id} 本來就綁著這位會員` : `${id} 已綁定會員 ${memberNoText(memberID)}`);
  render(); seatFastSettle();
}
/** 換位：兩格馬上換，背景送 /link/shop/seat-move；後端沒受理就換回去並說明原因 */
async function seatFastMove(from, to, ss) {
  const login = U.user;
  await null;
  if (seatSession(from) !== ss) return;
  if (seatOpening(from) || seatOpening(to)) { show('info', '這個座位還在開桌，等一下再換。'); render(); return; }
  if (seatLeaving(to)) { show('failure', '這個座位有人已結帳還沒離店，先請他離店再換座位。'); render(); return; }
  const b = seatBoard(), other = b.sessions[to] || null;
  delete b.sessions[from];
  if (other) { other.seatID = from; b.sessions[from] = other; }
  ss.seatID = to; b.sessions[to] = ss;
  render();
  let failed = null, r = null;
  try { r = await seatFastRun(() => seatFastFetch('/link/shop/seat-move', { recordId: ss.id, toSeat: to })); }
  catch (e) { failed = liveMessage(e); }
  if (U.user !== login) return;
  if (failed) {
    const cur = seatBoard();
    if (cur.sessions[to] === ss && (other ? cur.sessions[from] === other : !cur.sessions[from])) {
      delete cur.sessions[to];
      if (other) { other.seatID = to; cur.sessions[to] = other; }
      ss.seatID = from; cur.sessions[from] = ss;
    }
    show('failure', `沒有換成，已退回原位：${failed}`);
  } else show('success', r?.swapped ? `${from} 和 ${to} 已交換座位` : `已換到 ${to}`);
  render(); seatFastSettle();
}
/** 一鍵清座：已結帳且時間到的座位磚馬上收掉，背景送 /link/shop/seats-clear-expired；後端沒受理就放回來 */
async function seatFastClear() {
  const login = U.user;
  await null;
  const now = nowMs(), lv = seatBoard().leaving || {}, hidden = [];
  for (const id of Object.keys(lv)) if ((lv[id].endsAt ?? Infinity) <= now) { hidden.push([id, lv[id]]); delete lv[id]; }
  render();
  let failed = null, r = null;
  try { r = await seatFastRun(() => liveFetch('/link/shop/seats-clear-expired', {})); }
  catch (e) { failed = e.message || '清座失敗，請再試一次'; }
  if (U.user !== login) return;
  if (failed) {
    for (const [id, rec] of hidden) if (!seatSession(id) && !seatBoard().leaving?.[id]) (seatBoard().leaving ||= {})[id] = rec;
    show('failure', failed);
  } else show('success', r.cleared > 0 ? `已清除 ${r.cleared} 張座位` : '目前沒有可清除的座位');
  render(); seatFastSettle();
}
// ===== 座位表即時響應結束 =====

function seatTile(id, now) {
  const ss = seatSession(id);
  if (!ss) {
    if (seatOpening(id)) return seatOpeningTile(id, now, 'tapSeat');
    // 已結帳、還沒離店（2026-12-04；2026-12-05 流程定案）：結帳 ≠ 離店 — 座位不釋放，計時照跑到原到期時間，磚上顯示已結帳＋剩餘時間；時間到顯示可清座，店員手動清（拖到門口或點磚），不自動釋放
    const lv = seatLeaving(id);
    if (lv) { const remain = (lv.endsAt ?? now) - now, expired = remain <= 0; return `<button class="seat lv-left${expired ? ' lv-left-over' : ''} seat-drag" id="seat-${id}"${act('tapSeat', id)} aria-label="座位 ${id}，已結帳，${expired ? '時間到，可以清座' : `使用中，剩 ${seatClock(remain)}`}"><span class="row g4">${icon('circle-check', 18)}<b>${id}</b></span><span class="st">已結帳</span><span class="tm num">${expired ? '時間到・可清座' : `剩 ${seatClock(remain)}`}</span></button>`; }
    return `<button class="seat" id="seat-${id}"${act('tapSeat', id)} aria-label="座位 ${id}，空位"><span class="row g4">${icon('armchair', 18)}<b>${id}</b></span><span class="st soft">空位</span></button>`;
  }
  const r = seatRemain(ss, now), lv = seatLevel(r);
  const time = seatClock(r); // 超時是「+MM:SS」，下面一行寫「超時」
  return `<button class="seat lv-${lv} seat-drag" id="seat-${id}"${act('tapSeat', id)} aria-label="座位 ${id}，${lv === 'overtime' ? `超時 ${time}` : `${SEAT_LEVEL[lv]}，剩 ${time}`}"><span class="row g4">${icon('armchair', 18)}<b>${id}</b></span><span class="tm num">${time}</span><span class="st">${SEAT_LEVEL[lv]}${ss.openedBy === 'guest-app' ? '・App' : ''}</span></button>`;
}
/** 現在畫面是座位圖嗎（店鋪管理自動更新用） */
const seatMapOpen = () => { const top = U.stack[U.stack.length - 1]; return top ? top.type === 'section' && top.section === 'seats' : U.section === 'seats'; };
function viewSeats() {
  const review = isReviewStaff();
  const t1Used = seatSession('T1') ? 1 : 0, t1Leaving = seatLeaving('T1') ? 1 : 0; // 測試座 T1 不占對外 12 席（裁示第 16 項）
  const now = nowMs(), used = seatsOccupied() - t1Used, leavingN = Object.keys(seatBoard().leaving || {}).length - t1Leaving, all = review ? 1 : SEAT_LAYOUT.flat().length;
  // 直式 3×4（2026-12-05 定案）：第 n 列是 A{n}、B{n}、C{n}（座位 ID 對應不變，只是轉置顯示）；欄名列在最上面
  const colHeads = review ? '' : `<div class="seat-row portrait">${SEAT_ROWS.map(c => `<span class="seat-colhead">${c}</span>`).join('')}</div>`;
  const rows = review ? `<div class="seat-row">${seatTile('A1', now)}</div>` : Array.from({ length: SEATS_PER_ROW }, (_, i) => `<div class="seat-row portrait">${SEAT_ROWS.map(c => seatTile(`${c}${i + 1}`, now)).join('')}</div>`).join('');
  const blackboard = `<div class="seat-blackboard" id="seat-blackboard"${act('seatClearExpired')} role="button" style="cursor:pointer" title="點一下清除已結帳且時間已到的座位" aria-label="黑板，教室前方。點一下清除已結帳且時間已到的座位"><b>黑板</b><span class="cap">教室前方</span></div>`;
  const legend = `<div class="seat-legend">${[['empty', '空位'], ['plenty', '30 分鐘以上'], ['half', '30 分鐘內'], ['low', '5 分鐘內／超時'], ['left', '已結帳']].map(([k, t]) => `<span><i class="lv-${k}"></i>${t}</span>`).join('')}<span style="flex-basis:100%">已結帳座位到期後亦轉紅色</span></div>`;
  // 門口投放區（2026-12-04）：平常低調，拖東西靠近時亮起來（.hot 由拖放程式切換）
  const door = role() === 'maidManager' ? '' : `<div class="seat-door" id="seat-door">${icon('log-out', 20)}<div class="grow" style="text-align:left"><b>門口</b><div class="cap">結帳後把座位拖到這裡離店</div></div></div>`;
  const html = card(`${blackboard}<div class="row"><span class="grow">${stitle(review ? '審查桌' : '座位圖', all)}</span><span class="cap bold soft" id="seat-summary">使用中 ${used}${leavingN ? `・待離店 ${leavingN}` : ''}・空位 ${all - used - leavingN}</span>${review ? '' : btn('掃碼兌換道具', 'openItemRedeemScan', null, { kind: 'secondary', ic: 'qr-code', cls: 'seat-item-redeem-open' })}</div><div class="seat-map">${colHeads}${rows}</div>${door}${legend}`);
  // 隱形第 13 座 T1（裁示第 16 項）：只有真的有 T1 入座、且是管理帳號才顯示；一般帳號看不到
  const t1html = t1Used && ['shopManager', 'maidManager', 'company'].includes(role()) ? card(`<div class="row"><span class="grow">${stitle('測試座')}</span><span class="cap bold soft">不占對外座位</span></div><div class="seat-row">${seatTile('T1', now)}</div>`) : '';
  if (LIVE && (role() === 'shopManager' || role() === 'maidManager')) {
    if (!SHOP_TODOS.data && !SHOP_TODOS.loading && nowMs() - SHOP_TODOS.lastTry > 4000) loadShopTodos();
    if (review) return { title: '座位圖', cls: 'narrowcol', html: offlineBanner() + html +
      card('審查示範・A1' + (seatSession('A1')?.reviewMemberBound ? ' 已綁定測試會員' : '')) + shopTodosPanelHTML() };
    // 2026-12-14 Yume 定案（雙路徑同一份內容）：快捷打卡／待辦事項／帳務明細三個區塊本體都嵌在座位頁下方，
    // 側欄的同名入口只是跳到座位頁捲到對應區塊（錨點 id），不是獨立頁面、不是另一份內容
    return { title: '座位圖', cls: 'narrowcol', html: offlineBanner() + html + (review ? '' : t1html + `<div id="seat-block-checkin">${shopQuickCheckInHTML()}</div>`) + `<div id="seat-block-todos">${shopTodosPanelHTML()}</div><div id="seat-block-ledger">${seatLedgerDetailHTML()}</div>` };
  }
  return { title: '座位圖', cls: 'narrowcol', html: offlineBanner() + html + t1html };
}

// ================= 女僕個人帳號座位圖（2026-12-09，Yume 新授權） =================
// 僅使用個人帳號可呼叫的核銷介面，不開放店鋪專用的核銷入座。
// 點空位開桌（200／520、90 分鐘、會員選填，接後端走 POST /link/shop/seat-open）、點已開座位開店家同款操作視窗
// （加購／續座／結帳／綁定／明細／客人資訊）、拖放換位、已結帳拖到門口離店，全對齊店家座位圖。
// 不做打卡：打卡照舊只能在 iPad 座位表點名＋生日，這裡不放任何打卡入口。
// 全店待核銷只供座位頁查看。獨立於待辦總數、U.redeem 與掃碼流程，不存進快照或裝置。
// 名單每次載入都以目前登入和這次進入的頁面為準，換人或離頁時放棄舊回覆。
let seatRedeems = null;
function seatRedeemsActive() {
  return !!LIVE?.token && !LIVE.mustChange && isMaidUser() && !isReviewStaff() && seatMapOpen() && !!myMaid();
}
function seatRedeemsCurrent(view) {
  return !!view && view === seatRedeems && view.owner === U.user && view.token === LIVE?.token &&
    seatRedeemsActive() && view.maidID === myMaid().id;
}
const seatRedeemClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Taipei', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});
function seatRedeemRows(res) {
  if (res?.ok !== true || res.scope !== 'all' || !Array.isArray(res.items)) throw new Error();
  const ids = new Set();
  return res.items.map(({ itemID, name, maidName, at }) => {
    if (typeof itemID !== 'string' || !itemID.trim() || ids.has(itemID) ||
        typeof name !== 'string' || !name.trim() || typeof maidName !== 'string' || typeof at !== 'string') throw new Error();
    ids.add(itemID);
    let time = '';
    const ms = Date.parse(at);
    if (Number.isFinite(ms)) {
      const p = Object.fromEntries(seatRedeemClock.formatToParts(ms).map(x => [x.type, x.value]));
      time = +p.month + '/' + +p.day + ' ' + p.hour + ':' + p.minute;
    }
    // 即使連到舊版後端，也不保留道具編號、兌換碼或會員資料。
    return { name: name.trim(), maidName: maidName.trim(), time };
  });
}
async function loadSeatRedeems(force = false) {
  const view = seatRedeems;
  if (!seatRedeemsCurrent(view) || (view.loading && !force)) return;
  const revision = ++view.revision;
  const current = () => seatRedeemsCurrent(view) && view.revision === revision;
  view.loading = true;
  view.failed = false;
  let timer;
  try {
    const data = await Promise.race([
      liveFetch('/link/shop/redeem-list?scope=all'),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error()), 15000); })
    ]);
    if (current()) view.rows = seatRedeemRows(data);
  } catch {
    if (current()) { view.failed = true; view.rows = null; }
  } finally {
    clearTimeout(timer);
    if (current()) { view.loading = false; render(); }
  }
}
function seatRedeemsHTML() {
  if (!seatRedeemsActive()) return '';
  if (!seatRedeemsCurrent(seatRedeems)) {
    seatRedeems = { owner: U.user, token: LIVE.token, maidID: myMaid().id, revision: 0, expanded: false };
    loadSeatRedeems();
  }
  const { rows, expanded, loading, failed } = seatRedeems;
  const count = rows ? rows.length + ' 件' : failed ? '讀取失敗' : '… 件';
  const bar = `<button type="button" class="seat-pending-bar" id="maid-seat-redeem-bar" aria-expanded="${expanded}"${act('toggleSeatRedeems')}><span class="row g8">${icon('qr-code', 18)}<b>待核銷道具 ${count}</b></span>${icon(expanded ? 'chevron-up' : 'chevron-down', 18)}</button>`;
  if (!expanded) return bar;
  const body = failed ? '<div class="sub" role="alert" style="color:var(--danger)">暫時讀不到待核銷道具，請重試。</div>'
    : !rows ? '<div class="sub soft">讀取中…</div>'
    : !rows.length ? '<div class="sub soft">目前沒有待核銷的道具</div>'
    : rows.map(row => `<div class="stack" style="gap:3px;overflow-wrap:anywhere"><b>${esc(row.name)}</b><span class="cap soft">${row.maidName ? '指名 ' + esc(row.maidName) : '未指名'}${row.time ? '・' + esc(row.time) : ''}</span></div>`).join(HR);
  return bar + card(`<div id="maid-seat-redeem-list" class="stack g8" aria-busy="${loading}"><div class="row g8 wrap"><b class="grow">全店待核銷道具（僅供查看）</b><button type="button" class="cbtn ghost"${act('refreshSeatRedeems')}${loading ? ' disabled' : ''}>${loading ? '讀取中…' : '重新整理'}</button></div>${body}</div>`);
}

function maidSeatTile(id, now) {
  const ss = seatSession(id);
  if (!ss) {
    if (seatOpening(id)) return seatOpeningTile(id, now, 'tapMaidSeat');
    const lv = seatLeaving(id);
    if (lv) { const remain = (lv.endsAt ?? now) - now, expired = remain <= 0; return `<button class="seat lv-left${expired ? ' lv-left-over' : ''} seat-drag" id="seat-${id}"${act('tapMaidSeat', id)} aria-label="座位 ${id}，已結帳，使用中"><span class="row g4">${icon('circle-check', 18)}<b>${id}</b></span><span class="st">已結帳</span><span class="tm num">${expired ? '時間到・可清座' : `剩 ${seatClock(remain)}`}</span></button>`; }
    return `<button class="seat" id="seat-${id}"${act('tapMaidSeat', id)} aria-label="座位 ${id}，空位"><span class="row g4">${icon('armchair', 18)}<b>${id}</b></span><span class="st soft">空位</span></button>`;
  }
  const r = seatRemain(ss, now), lv = seatLevel(r), time = seatClock(r);
  return `<button class="seat lv-${lv} seat-drag" id="seat-${id}"${act('tapMaidSeat', id)} aria-label="座位 ${id}，${lv === 'overtime' ? `超時 ${time}` : `${SEAT_LEVEL[lv]}，剩 ${time}`}"><span class="row g4">${icon('armchair', 18)}<b>${id}</b></span><span class="tm num">${time}</span><span class="st">${SEAT_LEVEL[lv]}</span></button>`;
}
function viewMaidSeats() {
  const now = nowMs(), used = seatsOccupied(), leavingN = Object.keys(seatBoard().leaving || {}).length, all = SEAT_LAYOUT.flat().length;
  // 待辦事項狀態列（2026-12-10；筆數口徑同日 Yume 更正）：數字＝「全店」待辦總筆數（全體女僕合計），
  // 不是她本人的——用意是女僕看到有待辦可以通知同事去做（待辦分頁徽章 maidBadge 仍是她本人的，不動）。
  // LIVE：後端 GET /link/maid/store-todo-count 彙總（店內區只算一次＋互動區逐位女僕加總，跟個人總覽
  // 同一套組裝、只回數字不回明細）；還沒抓到先顯示 …，loadStoreTodoCount 抓到會自動重畫。
  // 本機：店內區是全店共用同一份（localMaidTodos 的 seats 不分女僕）只算一次，互動區逐位女僕加總。
  const m = myMaid();
  let todoCount = null;
  if (LIVE) {
    todoCount = STORE_TODO_COUNT.total;
    if (todoCount === null && !STORE_TODO_COUNT.loading && nowMs() - STORE_TODO_COUNT.lastTry > 4000) loadStoreTodoCount();
  } else if (m) {
    todoCount = (localMaidTodos(m.id).seats?.length || 0)
      + seatBoard().maids.filter(x => x.active !== false).reduce((n, x) => n + (localMaidTodos(x.id).services?.length || 0), 0);
  } else todoCount = 0;
  const pending = `<button class="seat-pending-bar" id="maid-seat-todo-bar"${act('jump', 'mHome')}><span class="row g8">${icon('clipboard-list', 18)}<b>待辦事項 ${todoCount === null ? '…' : `${todoCount} 件`}</b></span>${icon('chevron-right', 18)}</button>`;
  const colHeads = `<div class="seat-row portrait">${SEAT_ROWS.map(c => `<span class="seat-colhead">${c}</span>`).join('')}</div>`;
  const rows = Array.from({ length: SEATS_PER_ROW }, (_, i) => `<div class="seat-row portrait">${SEAT_ROWS.map(c => maidSeatTile(`${c}${i + 1}`, now)).join('')}</div>`).join('');
  const blackboard = `<div class="seat-blackboard" id="seat-blackboard"${act('seatClearExpired')} role="button" style="cursor:pointer" title="點一下清除已結帳且時間已到的座位" aria-label="黑板，教室前方。點一下清除已結帳且時間已到的座位"><b>黑板</b><span class="cap">教室前方</span></div>`;
  const legend = `<div class="seat-legend">${[['empty', '空位'], ['plenty', '30 分鐘以上'], ['half', '30 分鐘內'], ['low', '5 分鐘內／超時'], ['left', '已結帳']].map(([k, t]) => `<span><i class="lv-${k}"></i>${t}</span>`).join('')}<span style="flex-basis:100%">已結帳座位到期後亦轉紅色</span></div>`;
  const door = `<div class="seat-door" id="seat-door">${icon('log-out', 20)}<div class="grow" style="text-align:left"><b>門口</b><div class="cap">結帳後把座位拖到這裡離店</div></div></div>`;
  const html = pending + seatRedeemsHTML() + card(`${blackboard}<div class="row"><span class="grow">${stitle('座位圖', all)}</span><span class="cap bold soft" id="seat-summary">使用中 ${used}${leavingN ? `・待離店 ${leavingN}` : ''}・空位 ${all - used - leavingN}</span>${btn('掃碼兌換道具', 'openItemRedeemScan', null, { kind: 'secondary', ic: 'qr-code', cls: 'seat-item-redeem-open' })}</div><div class="seat-map">${colHeads}${rows}</div>${door}${legend}`);
  return { title: '座位圖', cls: 'narrowcol', html: maidDutyBanner() + offlineBanner() + html };
}

// ================= 座位圖拖動（2026-12-04）：Pointer Events，滑鼠＋觸控都可拖 =================
// 按住有人的座位、移動超過 10px 才開始拖：被拖的客人浮起（clone 跟著手指／滑鼠）、目標座位或門口高亮，放開才生效；
// 放到無效位置就彈回（原格子從頭到尾沒動）。拖完緊接著的 click 要吞掉，不然放開會順手把座位視窗打開。
let seatDrag = null, seatDragMovedAt = 0;
function seatDragTargetAt(x, y) {
  const el = document.elementFromPoint(x, y);
  if (el?.closest?.('#seat-door')) return { door: true };
  const seat = el?.closest?.('.seat');
  return seat?.id?.startsWith('seat-') ? { seat: seat.id.slice(5) } : {};
}
function seatDragClearHot() {
  document.querySelectorAll('.seat.drop-hot').forEach(e => e.classList.remove('drop-hot'));
  document.getElementById('seat-door')?.classList.remove('hot');
}
// 現場回報 2026-12-20（巧巧「座位太容易被拖動了」）：拖到別的座位先問一次，按了才換；按「不換」什麼都不動。
function seatDropSeatAsk(from, to) {
  if (!seatSession(from)) return;
  if (seatLeaving(to)) { seatDropSeat(from, to); return; } // 目標有已結帳還沒離店的客人：照原本的檢查顯示原因
  const swap = !!seatSession(to);
  ask(swap ? `${from} 和 ${to} 要交換座位嗎？` : `把 ${from} 換到 ${to} 嗎？`,
    swap ? '兩桌的入座時間、方案、加購和金額都跟著人走，只有座位號互換。' : '入座時間、方案、加購和金額都不變，只有座位號改。',
    [{ label: swap ? '交換座位' : '換座位', run: () => seatDropSeat(from, to) }], '不換');
}
function seatDropSeat(from, to) {
  if (!maidDutyGuard()) return;
  if (LIVE?.token) { // 接後端：走專用端點（交換要兩筆一起改），成功後刷新座位圖
    const ss = seatSession(from); if (!ss) return;
    seatFastMove(from, to, ss);
    return;
  }
  const swapped = !!seatSession(to);
  perform(() => seatMove(from, to, U.user), swapped ? `${from} 和 ${to} 已交換座位` : `已換到 ${to}`);
}
function seatDropDoor(src) {
  if (!maidDutyGuard()) return;
  // 2026-12-10 修復（修復時新發現）：拖放不是從動作表 A 進來的，原本離店時間不會送到後端（點座位再按「離店」才會）。用 liveTrack 包起來
  if (seatLeaving(src)) { liveTrack(() => perform(() => seatLeave(src, U.user), '已離店')); return; }
  if (seatSession(src)) show('failure', `${src} 還沒結帳，請先結帳，結完帳再拖到門口離店。`); // 不讓拖放繞過結帳
}
function seatDragFinish(commit, x, y) {
  const d = seatDrag; seatDrag = null; if (!d) return;
  seatDragClearHot(); d.clone?.remove(); d.tile?.classList.remove('seat-src');
  if (!commit || !d.active) return;
  seatDragMovedAt = Date.now();
  const t = seatDragTargetAt(x, y);
  if (t.door) seatDropDoor(d.src);
  else if (t.seat && t.seat !== d.src) seatDropSeatAsk(d.src, t.seat);
  render();
}
document.addEventListener('pointerdown', e => {
  if (seatDrag || e.button > 0 || maidDutyBlocked()) return;
  const tile = e.target.closest?.('.seat.seat-drag');
  if (role() === 'maidManager' || !tile || !seatMapOpen() || U.sheet || U.confirm) return;
  seatDrag = { src: tile.id.slice(5), x: e.clientX, y: e.clientY, active: false, clone: null, tile };
});
document.addEventListener('pointermove', e => {
  const d = seatDrag; if (!d) return;
  if (!d.active) {
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 10) return;
    d.active = true;
    const r = d.tile.getBoundingClientRect(), c = d.tile.cloneNode(true);
    c.removeAttribute('id'); c.classList.add('seat-clone');
    c.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:999;pointer-events:none;margin:0`;
    document.body.appendChild(c); d.clone = c; d.tile.classList.add('seat-src');
  }
  d.clone.style.left = `${e.clientX - d.clone.offsetWidth / 2}px`;
  d.clone.style.top = `${e.clientY - d.clone.offsetHeight / 2}px`;
  seatDragClearHot();
  const t = seatDragTargetAt(e.clientX, e.clientY);
  if (t.door) document.getElementById('seat-door')?.classList.add('hot');
  else if (t.seat && t.seat !== d.src) document.getElementById(`seat-${t.seat}`)?.classList.add('drop-hot');
});
document.addEventListener('pointerup', e => seatDragFinish(true, e.clientX, e.clientY));
document.addEventListener('pointercancel', () => seatDragFinish(false, 0, 0));
document.addEventListener('click', e => { if (Date.now() - seatDragMovedAt < 350) { e.stopPropagation(); e.preventDefault(); } }, true);

// ================= 女僕管理帳號：營業額、收銀對帳、女僕名冊（2026-11-05） =================
const scPayText = r => r.payment === 'credit' ? (r.settledPayment ? `賒帳（已收：${PAY[r.settledPayment].label}）` : '賒帳（未收）') : scPaymentLabel(r);
const scItemsText = r => [...(r.seatFee ? [`座位費 ${money(r.seatFee)}${r.extensions?.length ? `（開桌 ${money(r.openFee ?? 0)}＋續座 ${money(r.extensions.reduce((n, e) => n + e.price, 0))}）` : ''}`] : []), ...r.addOns.map(a => `${a.maidName}・${a.name}${a.quantity > 1 ? ` ×${a.quantity}` : ''} ${money(a.unitPrice * a.quantity)}`)].join('、') || '沒有加購';
// 完整欄位（2026-12-14）：入座／結帳時間、收款方式、賒帳客人、客人段落、載具（有值才列）
// 客人段落（2026-12-14 Yume 裁示，三面共用組裝）：取代舊「會員 {編號}」與「經手 {帳號}」兩段。
// 賒帳客人是收款聯絡名、獨立顯示照舊保留（有綁會員時）；客人段落已是「來賓 {同名}」時不重複列第二次
// 有綁會員→「會員 {稱呼}」（以會員編號查稱呼；查不到或稱呼空白才退回顯示編號）；沒綁會員但有賒帳客人→「來賓 {賒帳客人}」；都沒有→「陌生來賓」
const scGuestText = r => {
  if (r.memberID) return `會員 ${trimOrNull(shopMemberByID(r.memberID)?.name) || r.memberID}`;
  if (r.debtor) return `來賓 ${r.debtor}`;
  return '陌生來賓';
};
const scMetaText = r => [`入座 ${clockText(r.startedAt)}`, `結帳 ${clockText(r.closedAt)}`, scPayText(r), ...(r.debtor && r.memberID ? [r.debtor] : []), scGuestText(r), ...(r.carrier ? [`載具 ${r.carrier}`] : [])].join('・');
const scRow = (r, turnover = false) => `<div class="row" id="seat-record-${esc(r.id)}" style="align-items:flex-start;padding:6px 0"><span class="sc-seat">${esc(r.seatID)}</span><div class="grow stack" style="gap:2px;min-width:0"><b class="sub">${turnover === true ? esc(scItemsText(r)).replace(/NT\$ [\d,]+/g, '<span class="amount" style="white-space:nowrap;color:var(--pink-deep);font-weight:900">$&</span>') : esc(scItemsText(r))}</b><span class="cap" style="color:${scOutstanding(r) ? 'var(--orange-deep)' : 'var(--ink-soft)'}">${esc(scMetaText(r))}</span></div><b class="num">${money(r.total)}</b></div>`;
/** 座位結帳清單的列組裝（營業額頁「最近座位結帳」與座位頁「帳務明細」區塊共用同一份，不要分家） */
const scListHTML = (list, emptyText, turnover = false) => list.length ? list.map(r => scRow(r, turnover)).join(HR) : empty('armchair', emptyText);
/** 座位頁下方「帳務明細」區塊（2026-12-14 Yume 定案）：帳務明細＝今天的最近座位結帳（消費）紀錄，全部完整紀錄；
 * 側欄「帳務明細」點了是捲到這個區塊（雙路徑同一份內容） */
function seatLedgerDetailHTML() {
  const list = shopCheckoutsOn(today());
  return card(stitle('帳務明細', list.length) + scListHTML(list, '今天還沒有座位結帳'));
}
// 依實際字型與卡片寬度縮放過長的單筆大額，其他文字保留系統字級。
let maidTotalObserver;
function fitMaidTotal() {
  const label = document.getElementById('maid-home-total');
  if (!label?.firstElementChild) return;
  const amount = label.firstElementChild;
  const fit = () => {
    if (!label.isConnected || !label.clientWidth) return;
    const natural = amount.getBoundingClientRect().width / (parseFloat(amount.style.fontSize) || 1);
    const scale = Math.min(1, (label.clientWidth - 2) / natural);
    if (Math.abs(scale - (parseFloat(amount.style.fontSize) || 1)) > 0.001) amount.style.fontSize = scale + 'em';
  };
  fit();
  if (typeof ResizeObserver !== 'function') return;
  maidTotalObserver = new ResizeObserver(() => requestAnimationFrame(fit));
  maidTotalObserver.observe(label);
  maidTotalObserver.observe(amount);
}
function viewMaidHome() {
  const day = selDay(), s = shopSummary(day), ex = dayExtrasOf(day);
  // 座位道具由座位明細列一次，其餘書信與核銷由後端額外彙總。
  const redemptionTotal = s.itemAddOns + ex.letters.amount + ex.itemRedemptions.amount, onlineTotal = ex.paidMessages.amount;
  let html = dayPicker('', false);
  html += card(`<span class="sub heavy soft">${isToday() ? '今天營業額' : '當天營業額'}</span><b class="num" id="maid-home-total" style="font-size:40px;font-weight:900;color:var(--pink-deep)"><span style="display:inline-block;white-space:nowrap">${money(s.total)}</span></b><span class="sub bold soft">座位結帳 ${s.list.length} 筆・加購 ${s.items} 件</span>${info('座位費', money(s.seatFees))}${info('基礎加購', money(s.basicAddOns))}${info('個人互動', money(s.personalAddOns))}<span id="maid-home-online">${info('線上服務', money(onlineTotal))}</span><span id="maid-home-redemption">${info('道具核銷', money(redemptionTotal))}</span>${ex.itemRedemptions.unpricedCount ? `<span class="cap soft">道具核銷另有 ${ex.itemRedemptions.unpricedCount} 件沒有定價，只計件數、未計金額</span>` : ''}${HR}<div class="row" id="maid-home-paid"><b class="sub grow">已收款</b><b class="sub num">${money(s.paid)}</b></div>${s.received.map(x => info(PAY[x.payment].label, money(x.amount))).join('')}`);
  html += card('<div class="cap soft">當日銷售按加購日列帳。女僕分潤另計，一般信紙和專屬互動看付款日，其他座位道具看核銷日。寄存、領取不重複計算。</div>');
  html += card(stitle(isToday() ? '各女僕今天業績' : '各女僕當天業績', s.maids.length) + (s.maids.length ? joinRows(s.maids, r => `<button class="row" id="maid-row-${esc(r.maidID)}" style="width:100%;min-height:52px;text-align:left"${act('statsOpenDay', r.maidID)}><i class="dot" style="background:#${r.colorHex}"></i><div class="grow stack" style="gap:2px"><span class="row g8"><b>${esc(r.name)}</b>${creditPill(maidCoserOf(r.maidID))}</span><span class="cap soft">${SHOP_KINDS.map(([k, l]) => `${l} ${r.q[k] || 0}`).join('・')}</span></div><b class="num">${money(r.amount)}</b>${icon('chevron-right', 16, 3)}</button>`) : empty('user-round', '這天還沒有加購')));
  // 2026-12-05：原「收款方式」卡併入上方總覽（已收款底下三列）；原「待處理／待收款項」卡隨賒帳廢除移除
  // 2026-12-14 Yume 指示：最近座位結帳顯示全部完整紀錄，不再只列前 5 筆
  html += card(stitle('最近座位結帳', s.list.length) + scListHTML(s.list, '這天還沒有座位結帳', true));
  return { title: '營業額', cls: 'narrowcol maid-turnover', html: html + testNotice() };
}
function viewShopReconcile() {
  const day = selDay(), box = shopCashBox(day), income = shopCashIncome(day), exp = shopExpected(day), diff = shopDiff(day), list = shopCheckoutsOn(day);
  const cashRow = (t, v, kind, registrar) => `<button class="row" id="shop-cash-${kind}" style="padding:12px;min-height:50px;border-radius:12px;background:var(--cream);width:100%"${act('openShopCash', kind)}><span class="grow bold sub" style="text-align:left">${t}${registrar ? `<span class="cap soft" style="display:block">登記人：${esc(registrar)}</span>` : ''}</span><b style="color:${v == null ? 'var(--pink)' : 'var(--ink)'}">${v == null ? '（未填）' : money(v)}</b>${icon('chevron-right', 16, 3)}</button>`;
  let vt, vfg, vbg;
  if (diff == null) { vt = exp == null ? '輸入起始現金和實點後，自動算差額' : '輸入下班前清點後，自動算差額'; vfg = 'var(--ink-soft)'; vbg = 'var(--gray-pale)'; }
  else { vt = diff === 0 ? '✓ 現金完全相符' : diff > 0 ? `多 ${money(diff)}` : `少 ${money(-diff)}`; vfg = diff === 0 ? 'var(--green-deep)' : 'var(--orange-deep)'; vbg = diff === 0 ? 'var(--green-pale)' : 'var(--orange-pale)'; }
  let html = dayPicker('', false);
  const reviewCount = LIVE ? dayExtrasOf(day).shopTopups?.reviewCount : 0;
  html += card(stitle('現金箱') +
    (Number.isSafeInteger(reviewCount) && reviewCount > 0 ? '<div class="cap soft">儲值待查 ' + reviewCount + ' 筆，請核對原收據。</div>' : '') +
    cashRow('起始現金', box.opening, 'opening', box.openingRegistrar)
    + `<div class="row"><span class="grow sub">＋ 當天現金收入</span><b class="num">${money(income)}</b></div>${HR}<div class="row"><b class="grow">應有現金</b><b class="num" id="shop-expected">${exp == null ? '先填起始現金' : money(exp)}</b></div>`
    + cashRow('下班前清點', box.actual, 'actual', box.actualRegistrar) + `<div class="row" id="shop-cash-diff" style="padding:12px;border-radius:12px;background:${vbg};color:${vfg};font-weight:900;justify-content:center">${vt}</div>`
    + (LIVE && diff != null && !dayExtrasCache[day] ? '<div class="cap" style="color:var(--orange-deep);text-align:center">現金儲值還沒讀到，差額先別採用。</div>' : ''));
  // 2026-12-05：原「待收款項」卡隨賒帳廢除整項移除（歷史賒帳資料保留在後端）
  html += card(stitle('當天座位結帳', list.length) + (list.length ? list.map(scRow).join(HR) : empty('armchair', '這天還沒有座位結帳')));
  return { title: '收銀對帳', cls: 'narrowcol', html: maidDutyBanner() + offlineBanner() + html + testNotice() };
}
// ================= 女僕業績統計／結算／發薪交接（女僕管理，2026-12-05 Yume 定案；同日追加定案由店家管理搬來） =================
// 入口：女僕管理「更多」的「業績排名」（本頁）＋女僕名冊點人進個人頁看個人業績（viewMaidRoster 的個人頁）
// 數字口徑跟女僕個人側同一套：本機模式用 maidIncome()（LIVE 模式改打後端 /link/shop/maid-stats，同一個 incomeFor）。
// 組成照營業分類顯示：座位費（入場費）／基礎加購／個人互動／道具核銷／線上服務；
// 「賣了什麼」另列座位加購全部品項的件數與金額（跟後端口徑一致）；其中基礎加購（拍立得、畫盤、施魔法、表演）的分潤已經在上面的組成裡，
// 這一段只是品項清單、不重複計（2026-12-10 修正，審查 X-04：原本寫「店內加購不在分潤組成內」，2026-12-07 基礎加購分潤定案後已經不對）。
const STATS_GROUP_DEFS = [['seatFee', '座位費'], ['basic', '基礎加購'], ['personal', '個人互動'], ['redeem', '道具核銷'], ['online', '線上服務']];
const statsGroupKeyOf = l => l.kind === '入場費' ? 'seatFee' : l.category === '道具核銷' ? 'redeem' : l.category === '線上服務' ? 'online' : l.category === '個人互動' ? 'personal' : 'basic';
function localMaidMonthStats(maidID, mk) {
  const m = seatBoard().maids.find(x => x.id === maidID);
  const inc = maidIncome(maidID, mk);
  const dayMap = new Map();
  const dayOf = d => { if (!dayMap.has(d)) dayMap.set(d, { day: d, gross: 0, share: 0, groups: new Map(), sold: new Map() }); return dayMap.get(d); };
  for (const l of inc.lines) {
    const d = dayOf(dayKey(new Date(l.at)));
    d.gross += l.gross; d.share += l.share;
    const gk = statsGroupKeyOf(l);
    const g = d.groups.get(gk) || { key: gk, label: STATS_GROUP_DEFS.find(x => x[0] === gk)[1], gross: 0, share: 0, kinds: new Map() };
    g.gross += l.gross; g.share += l.share;
    const k = g.kinds.get(l.kind) || { kind: l.kind, count: 0, gross: 0, share: 0 };
    k.count += 1; k.gross += l.gross; k.share += l.share; g.kinds.set(l.kind, k); d.groups.set(gk, g);
  }
  for (const r of seatBoard().history.filter(r => monthOf(r.closedAt) === mk)) for (const a of r.addOns.filter(a => a.maidID === maidID)) {
    const d = dayOf(dayKey(new Date(r.closedAt)));
    const s = d.sold.get(a.name) || { kind: a.name, qty: 0, gross: 0 };
    s.qty += a.quantity; s.gross += a.unitPrice * a.quantity; d.sold.set(a.name, s);
  }
  const days = [...dayMap.values()].sort((a, b) => cmp(b.day, a.day)).map(d => ({ ...d, groups: STATS_GROUP_DEFS.filter(([k]) => d.groups.has(k)).map(([k]) => { const g = d.groups.get(k); return { ...g, kinds: [...g.kinds.values()] }; }), sold: [...d.sold.values()].sort((a, b) => b.gross - a.gross) }));
  return { maidID, name: m?.name || maidID, color: m?.colorHex || null, month: mk, gross: inc.lines.reduce((n, l) => n + l.gross, 0), share: inc.total, days };
}
const statsSettlements = () => { try { return JSON.parse(localStorage.getItem('yv-maid-settlements') || '{}'); } catch (e) { return {}; } };
const statsSaveSettlements = v => localStorage.setItem('yv-maid-settlements', JSON.stringify(v));
const statsSettlementOf = (maidID, mk) => statsSettlements()[`${maidID}|${mk}`] || null;
// LIVE：排名／明細／發薪清單走後端端點（需部署才生效），快取後 render
const statsLiveCache = {};
// 明細／發薪快取也要有時效（2026-12-14 修復）：原本只有排名帶 loadedAt、且只有名冊頁會檢查過期，
// 明細與發薪清單第一次讀到後整場工作階段都不再更新——早上先點開某位女僕的明細，她整天就只看到
// 那一刻的數字（實例：coco 的明細在今天業績進帳前被點開，之後一直停在舊資料，排名卻是新的）。
// 比照排名既有口徑：一般 300 秒、錯誤 30 秒後視為過期；讀取端一律經 statsLiveFresh。
const statsLiveFresh = ck => {
  if (LIVE && isMaidUser()) return undefined;
  const d = statsLiveCache[ck];
  if (!d) return undefined;
  if (!d.loadedAt || Date.now() - d.loadedAt >= (d.error ? 30000 : 300000)) { delete statsLiveCache[ck]; return undefined; }
  return d;
};
const rankRequests = new Map();
let statsRevision = 0;
function invalidateStats(month) {
  ++statsRevision;
  rankRequests.clear();
  for (const key of Object.keys(statsLiveCache))
    if (!month || key.endsWith('|' + month)) delete statsLiveCache[key];
  if (!month && typeof MAID_INCOME !== 'undefined')
    Object.assign(MAID_INCOME, { byMonth: {}, loading: {}, error: {} });
  // 只有後端允許的管理帳號能查排名。切換月份或登入後的過期回應由 statsLiveLoad 擋下。
  if (!LIVE?.token || LIVE.mustChange || !['maidManager', 'company'].includes(role()) || isReviewStaff()) return;
  const mk = month || U.stats?.month || today().slice(0, 7);
  statsLiveLoad('rank', mk, `/link/shop/maid-stats?month=${mk}`);
}
async function statsLiveLoad(kind, key, path) {
  if (LIVE && isMaidUser()) return;
  const ck = `${kind}|${key}`;
  if (statsLiveCache[ck]) return statsLiveCache[ck];
  const login = U.user, revision = statsRevision;
  if (kind === 'rank' && rankRequests.get(ck) === login) return;
  if (kind === 'rank') rankRequests.set(ck, login);
  try {
    const d = await liveFetch(path);
    if (login !== U.user || revision !== statsRevision) return;
    if (kind === 'detail' && (key !== d?.maidID + '|' + d?.month || !Array.isArray(d.days))) throw new Error('業績明細不符');
    if (kind === 'rank' && (d?.month !== key || !Array.isArray(d?.maids))) throw new Error('業績月份不符');
    statsLiveCache[ck] = { ...d, loadedAt: Date.now() };
    render();
    return d;
  } catch (e) {
    if (login !== U.user || revision !== statsRevision) return;
    statsLiveCache[ck] = { error: liveMessage(e), loadedAt: Date.now() };
    if (kind === 'rank') render();
    return statsLiveCache[ck];
  } finally {
    if (kind === 'rank' && revision === statsRevision && rankRequests.get(ck) === login) rankRequests.delete(ck);
  }
}
function canSubmitMaidStats(id, month, settling = false) {
  const d = LIVE && statsLiveFresh(`detail|${id}|${month}`);
  const ok = !!id && !!month && U.stats?.maidID === id && U.stats?.month === month &&
    (!LIVE || (d?.maidID === id && d?.month === month && !d.error && Array.isArray(d.days) && (!settling || !d.settled)));
  if (!ok) show('info', '業績資料尚未確認或已變更，請重讀明細。');
  return ok;
}
function statsData(maidID, mk) {
  if (LIVE) { const d = statsLiveFresh(`detail|${maidID}|${mk}`); if (d && !d.error) { const s = d.settled ? { share: d.settled.share, at: d.settled.at, by: d.settled.by, payrollStatus: d.settled.payrollStatus } : null; return { stats: d, settled: s }; } statsLiveLoad('detail', `${maidID}|${mk}`, `/link/shop/maid-stats/detail?maidID=${encodeURIComponent(maidID)}&month=${mk}`); return { stats: null, settled: null, loading: !d }; }
  const s = statsSettlementOf(maidID, mk);
  if (s) return { stats: s.snapshot, settled: s };
  return { stats: localMaidMonthStats(maidID, mk), settled: null };
}
// 逐日業績呈現口徑（2026-12-14 Yume 定案）：業績總額只計女僕自己的加購業績、不列座位費；
// 提成拆兩行——座位提成（入場費照班別時間比例分到她頭上的 share）＋加購提成（其餘 share），合計＝提成總額。
// 後端彙總與排名／名冊排序用的營業額（含座位費）口徑不動，這裡只用 detail 的 groups 分項重組呈現。
const statsDaySeatShare = d => (d.groups || []).filter(g => g.key === 'seatFee').reduce((n, g) => n + g.share, 0);
const statsDayAddonGross = d => (d.groups || []).filter(g => g.key !== 'seatFee').reduce((n, g) => n + g.gross, 0);
const statsDayAddonShare = d => d.share - statsDaySeatShare(d);
/* rosterrank-20261223 */
// 業績排名五種排法（2026-12-23 使用者指示）。數字都由後端 /link/shop/maid-stats 給，這裡只換排序和顯示。
// 沒有上班時段（或沒有接客）的人算不出平均，顯示「—」排最後；同分照總業績的次序。
const STATS_RANK_MODES = {
  gross: { label: '總業績', note: '這個月的業績總額，含座位費' },
  perShift: { label: '單位時段業績', note: '總業績 ÷ 上班時段數' },
  perGuest: { label: '客單價', note: '總業績 ÷ 接客人數（她上班時在店裡的客人，加上有跟她加購的客人；同一位客人同一天算一位）' },
  seat: { label: '座位抽成', note: '這個月從座位費分到的抽成；分得多，代表上到的時段客人比較多' },
  shifts: { label: '上班時段數', note: '這個月有報到的班數，早、中、晚班各算一個時段' },
};
const statsRankMode = () => { const k = U.stats?.rank; return Object.hasOwn(STATS_RANK_MODES, k ?? '') ? k : 'gross'; };
function statsRankValue(r, mode) {
  const n = v => (typeof v === 'number' && Number.isFinite(v) ? v : null);
  const gross = n(r.gross), shifts = n(r.shifts), guests = n(r.guests);
  if (mode === 'perShift') return shifts > 0 ? gross / shifts : null;
  if (mode === 'perGuest') return guests > 0 ? gross / guests : null;
  if (mode === 'seat') return n(r.seatShare);
  if (mode === 'shifts') return shifts;
  return gross;
}
function statsRanked(rows, mode) {
  if (mode === 'gross') return rows;
  return rows.map(r => ({ r, v: statsRankValue(r, mode) }))
    .sort((a, b) => (a.v == null || b.v == null ? (a.v == null) - (b.v == null) : b.v - a.v)).map(x => x.r);
}
function statsRankFigure(r, mode) {
  const v = statsRankValue(r, mode);
  const main = v == null ? '—' : mode === 'shifts' ? `${v} 時段` : money(Math.round(v));
  const sub = mode === 'gross' ? `提成 ${money(r.share)}` : mode === 'shifts' ? money(r.gross)
    : mode === 'perGuest' ? (r.guests == null ? '' : `${r.guests} 位客人`) : (r.shifts == null ? '' : `${r.shifts} 時段`);
  return `<b class="num">${main}</b><span class="cap soft">${sub}</span>`;
}
function statsRankPicker(rows, mode) {
  const missing = mode !== 'gross' && rows?.length && rows.every(r => r.shifts === undefined);
  return `<div class="row g8 wrap" id="stats-rank-modes" style="margin:10px 0 6px">${Object.entries(STATS_RANK_MODES).map(([k, m]) => chip(m.label, k === mode, 'statsRankMode', k)).join('')}</div>`
    + `<div class="cap soft" id="stats-rank-note" style="margin-bottom:8px">${esc(missing ? '這個排法的資料還沒準備好，請稍後再看。' : STATS_RANK_MODES[mode].note)}</div>`;
}
function statsRankRows(mk) {
  if (LIVE) { const d = statsLiveFresh(`rank|${mk}`); if (d && !d.error) return d.maids.map(r => ({ maidID: r.maidID, name: r.name, color: r.color, photo: r.photo, gross: r.gross, share: r.share, seatShare: r.seatShare, shifts: r.shifts, guests: r.guests, settled: r.settled })); statsLiveLoad('rank', mk, `/link/shop/maid-stats?month=${mk}`); return null; }
  return seatBoard().maids.filter(m => m.active !== false).map(m => { const s = statsSettlementOf(m.id, mk); const live = s ? null : localMaidMonthStats(m.id, mk); return { maidID: m.id, name: m.name, color: m.colorHex, gross: s ? s.gross : live.gross, share: s ? s.share : live.share, settled: s }; }).sort((a, b) => b.gross - a.gross);
}
const PAYROLL_FLOW = ['待交接', '已交接', '已放行', '已匯出'];
function payrollRows(mk) {
  if (LIVE) { const d = statsLiveFresh(`payroll|${mk}`); if (d && !d.error) return d.rows; statsLiveLoad('payroll', mk, `/link/shop/payroll?month=${mk}`); return null; }
  return seatBoard().maids.filter(m => m.active !== false).map(m => { const s = statsSettlementOf(m.id, mk); const live = s ? null : localMaidMonthStats(m.id, mk); return { maidID: m.id, name: m.name, gross: s ? s.gross : live.gross, share: s ? s.share : live.share, settled: s ? { at: s.at, by: s.by } : null, payrollStatus: s ? s.payrollStatus : null, bank: null, bankMissing: true, note: `${mk} 業績提成` }; }).filter(r => r.share > 0 || r.gross > 0 || r.settled).sort((a, b) => b.share - a.share);
}
// ================= 下拉刷新（2026-12-14 Yume 指示：營業額頁下拉即強制重抓；與記帳端鏡像版同包同步） =================
// 範圍：營業額頁（home，店鋪／女僕管理）與女僕業績頁（maidStats：排名／明細／發薪清單）。
// 放開後一次把該頁資料全部換新：主快照 liveRefresh(true)（強制後端重抓）、業績快取 statsLiveCache
// 整包失效（排名／明細／發薪，連 statsLiveFresh 的 300 秒時效一起繞過）、當日分類彙總 dayExtrasCache 失效。
// 快取本身的時效邏輯（300 秒／錯誤 30 秒）不動，這裡是額外的強制失效路徑；重抓完成放開指示自動收起。
// 店鋪座位圖同樣可下拉刷新，放開後重抓主快照與店鋪待辦。
// 樣式不進 ledger-styles.css（Vercel 側），由 JS 注入一份同規格的 style（與鏡像版 .ptr-ind 同一份規則）。
const PTR_CSS = 'body{overscroll-behavior-y:none}.ptr-ind{position:fixed;left:50%;top:calc(10px + var(--sat,env(safe-area-inset-top,0px)));transform:translate(-50%,-76px);z-index:1200;display:flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);border-radius:999px;padding:8px 16px;box-shadow:0 6px 20px rgba(90,40,60,.16);font-size:13px;font-weight:800;color:var(--ink-soft);opacity:0;pointer-events:none;transition:transform .18s ease,opacity .18s ease}.ptr-ind.on{opacity:1}.ptr-ind .ptr-spin{width:16px;height:16px;flex:none;border-radius:50%;border:2px solid var(--pink-pale);border-top-color:var(--pink-deep)}.ptr-ind.busy .ptr-spin{animation:ptr-rot .7s linear infinite}@keyframes ptr-rot{to{transform:rotate(360deg)}}';
// 已結帳座位磚改藍色（2026-12-14 Yume 指示，與記帳端鏡像版同包同步）：原本淺灰虛線太像空位，
// 改藍底＋藍虛線框＋深藍字。樣式不進 ledger-styles.css（Vercel 側），由 JS 注入覆寫（同下拉刷新先例）；
// 注入的 style 在 head 最後、同特異度後者勝，蓋掉 ledger-styles.css 的 .seat.lv-left 灰色定義。其他狀態不動。
// 已結帳逾時轉紅（2026-12-14 Yume 指示，同批）：.seat.lv-left-over 一併注入——到期自動轉紅＋閃爍
// （seatBlink 與 --danger 系列變數本來就在 ledger-styles.css，注入規則只引用）；保留虛線框與「已結帳」字樣。
{ const st = document.createElement('style'); st.id = 'lv-left-blue-style'; st.textContent = '.seat.lv-left{background:var(--blue-pale);border:1.5px dashed color-mix(in srgb,var(--blue-deep) 60%,transparent);color:var(--blue-deep)}.lv-left{--sf:var(--blue-pale);--sb:color-mix(in srgb,var(--blue-deep) 60%,transparent)}.seat-legend i.lv-left{border-style:dashed}.seat.lv-left-over{background:var(--danger-pale);border:2.5px dashed var(--danger);color:#9E2F2F;animation:seatBlink 1s steps(1) infinite}@media (prefers-reduced-motion:reduce){.seat.lv-left-over{animation:none}}.day-date{display:flex;flex-direction:column;gap:1px;flex:none;text-align:left;white-space:nowrap}.day-gross{flex:none;white-space:nowrap}.day-share{display:flex;flex-direction:column;gap:1px;flex:none;margin-left:auto;text-align:right;white-space:nowrap}.day-share b{font-size:14px}'; document.head.appendChild(st); }
let ptrPull = null, ptrBusy = false;
const PTR_MAX = 76, PTR_NEED = 58;
function ptrEl() {
  let el = document.getElementById('ptr-ind');
  if (!el) {
    if (!document.getElementById('ptr-style')) { const st = document.createElement('style'); st.id = 'ptr-style'; st.textContent = PTR_CSS; document.head.appendChild(st); }
    el = document.createElement('div'); el.id = 'ptr-ind'; el.className = 'ptr-ind'; el.innerHTML = '<span class="ptr-spin"></span><span class="ptr-txt">下拉刷新</span>'; document.body.appendChild(el);
  }
  return el;
}
function ptrShow(px, busy) {
  const el = ptrEl();
  el.classList.add('on'); el.classList.toggle('busy', !!busy);
  el.style.transition = busy ? '' : 'none';
  el.style.transform = `translate(-50%, ${-76 + (busy ? PTR_MAX : px)}px)`;
  el.querySelector('.ptr-txt').textContent = busy ? '更新中…' : (px >= PTR_NEED ? '放開刷新' : '下拉刷新');
}
function ptrHide() { const el = document.getElementById('ptr-ind'); if (!el) return; el.style.transition = ''; el.style.transform = 'translate(-50%, -76px)'; el.classList.remove('on', 'busy'); }
// 下拉目標頁：'revenue'＝營業額／女僕業績頁；'seats'＝店鋪座位圖。
const ptrTarget = () => {
  if (HOST_MODE || !U.user || U.sheet || U.confirm || U.stack.length) return null;
  if (U.section === 'maidStats' || (U.section === 'home' && (role() === 'shopManager' || role() === 'maidManager'))) return 'revenue';
  if (U.section === 'seats' && (role() === 'shopManager' || isMaidUser())) return 'seats';
  return null;
};
const ptrArmed = () => !!ptrTarget();
async function revenueForceRefresh() {
  invalidateStats();
  for (const k of Object.keys(dayExtrasCache)) delete dayExtrasCache[k];
  if (LIVE) await liveRefresh(true);
  render();
}
// 座位圖強制重抓（2026-12-14 Yume 指示）：放開後把座位圖連帶讀的資料全部換新，繞過所有快取——
// 主快照 liveRefresh(true)（/snapshot?refresh=1，連後端快照快取一起繞過；座位圖本身、快捷打卡名單
// 的班別狀態與下方帳務明細都由快照組裝）。店鋪待辦另行重抓。
// 定期輪詢（20 秒）的節奏與守衛不動，這裡是額外的強制路徑。
async function seatForceRefresh() {
  const login = U.user;
  if (LIVE && login?.role === 'shopManager') {
    await liveRefresh(true);
    if (login === U.user) await loadShopTodos();
  } else if (LIVE && ledgerPersonal(login)) {
    await liveRefresh(false);
    if (login === U.user) await Promise.all([loadStoreTodoCount(), loadSeatRedeems(true)]);
  }
  render();
}
document.addEventListener('touchstart', e => {
  const mode = (!ptrBusy && window.scrollY <= 0 && e.touches.length === 1) ? ptrTarget() : null;
  ptrPull = mode ? { x: e.touches[0].clientX, y: e.touches[0].clientY, px: 0, mode } : null;
}, { passive: true });
document.addEventListener('touchmove', e => {
  if (!ptrPull || ptrBusy) return;
  const dy = e.touches[0].clientY - ptrPull.y, dx = e.touches[0].clientX - ptrPull.x;
  if (window.scrollY > 0 || dy <= 0 || (dy < 24 && Math.abs(dx) > dy)) { ptrPull.px = 0; ptrHide(); if (Math.abs(dx) > dy) ptrPull = null; return; }
  // 座位圖的手勢若從座位磚上開始，同一個下拉會同時被座位拖放（Pointer Events）接走：下拉確定成形
  // （超過拖放的 10px 啟動門檻）就先取消拖放，讓這一拉專心做刷新，不要把座位拖著走。
  if (ptrPull.mode === 'seats' && dy > 10 && seatDrag) seatDragFinish(false, 0, 0);
  ptrPull.px = Math.min(dy * 0.55, PTR_MAX);
  ptrShow(ptrPull.px, false);
  if (dy > 6 && e.cancelable) e.preventDefault();
}, { passive: false });
const ptrFinish = fire => {
  if (!ptrPull) return;
  const go = fire && ptrPull.px >= PTR_NEED && !ptrBusy;
  const mode = ptrPull.mode;
  ptrPull = null;
  if (!go) { ptrHide(); return; }
  ptrBusy = true; ptrShow(0, true);
  (mode === 'seats' ? seatForceRefresh() : revenueForceRefresh()).finally(() => { ptrBusy = false; ptrHide(); });
};
document.addEventListener('touchend', () => ptrFinish(true));
document.addEventListener('touchcancel', () => ptrFinish(false));
function viewShopMaidStats() {
  const st = (U.stats ||= { month: today().slice(0, 7), maidID: null, day: null, payroll: false });
  const mk = st.month;
  const monthBar = `<div class="row"><button class="cbtn ghost" id="stats-prev"${act('statsMonth', '-1')}>‹ 上個月</button><b class="grow" style="text-align:center">${esc(monthLabel(mk))}</b><button class="cbtn ghost" id="stats-next"${act('statsMonth', '1')}>下個月 ›</button></div>`;
  if (st.payroll) {
    const rows = payrollRows(mk);
    let html = monthBar + `<div class="cap soft">這份清單交給財務小精靈在永豐系統預先登記；每月 10 號由主管在銀行端統一放行。這裡只記錄交接進度，放行與匯出以銀行端完成為準。</div>`;
    if (rows == null) html += card(empty('history', '讀取中…'));
    else if (!rows.length) html += card(empty('clipboard-list', '這個月還沒有要發的提成'));
    else html += rows.map(r => card(`<div class="row"><b class="grow">${esc(r.name)}</b><b class="num">應匯 ${money(r.share)}</b></div>${info('月份／備註', r.note)}${r.bank ? info('銀行代碼', r.bank.bankCode) + info('戶名', r.bank.accountName) + info('收款帳號', r.bank.accountNo) : `<div class="info"><span>銀行資料</span><b style="color:var(--danger,#C62828)">待問卷回覆（尚未登記）</b></div>`}<div class="row"><span class="pill" style="background:var(--gray-pale)">${esc(r.payrollStatus || (r.settled ? '待交接' : '尚未結算'))}</span><span class="grow"></span>${(() => { const i = PAYROLL_FLOW.indexOf(r.payrollStatus || ''); return r.settled && i >= 0 && i < PAYROLL_FLOW.length - 1 ? `<button class="cbtn" id="payroll-adv-${esc(r.maidID)}"${act('payrollAdvance', r.maidID)}>標記${PAYROLL_FLOW[i + 1]}</button>` : ''; })()}</div>`)).join('');
    html += btn('回業績排名', 'statsPayrollBack', null, { ic: 'chevron-left' });
    return { title: '發薪清單', cls: 'narrowcol', html: html + testNotice() };
  }
  if (st.maidID) {
    const { stats, settled, loading } = statsData(st.maidID, mk);
    /* 「回排名」置頂（2026-12-14 Yume 追加指示）：一進明細頁就看得到；編輯資料入口（名冊直達後由個人頁改掛這裡，保持可達不當落點） */
    let html = `<div class="row g8" style="margin-bottom:10px">${btn('回排名', 'statsBack', null, { kind: 'secondary', ic: 'chevron-left' })}<span class="grow"></span>${btn('編輯資料', 'openMaidForm', st.maidID, { kind: 'secondary', ic: 'pencil', cls: 'maid-profile-edit', dis: loading || !stats || !seatBoard().maids.some(m => m.id === st.maidID) })}</div>` + monthBar;
    if (loading || !stats) html += card(empty('history', '讀取中…'));
    else {
      const mSeatShare = stats.days.reduce((n, d) => n + statsDaySeatShare(d), 0);
      const mAddonGross = stats.days.reduce((n, d) => n + statsDayAddonGross(d), 0);
      html += card(`${stitle(`${stats.name}・${monthLabel(mk)} 總覽`)}${info('業績總額', money(mAddonGross))}${info('座位提成', money(mSeatShare))}${info('加購提成', money(stats.share - mSeatShare))}${info('提成總額', money(stats.share))}${settled ? info('結算狀態', '已結算') + info('結算時間', esc(String(settled.at).slice(0, 16).replace('T', ' '))) + info('結算操作帳號', esc(settled.by)) + (settled.payrollStatus ? info('發薪狀態', esc(settled.payrollStatus)) : '') : ''}`);
      if (!settled) html += btn('立即結算', 'statsSettleAsk', st.maidID, { ic: 'lock', cls: 'maid-settle' });
      html += card(stitle('逐日業績', stats.days.length) + (stats.days.length ? joinRows(stats.days, d => `<button class="row g8" style="width:100%;min-height:50px" id="stats-day-${d.day}"${act('statsDay', d.day)}><span class="day-date"><b>${esc(dayDateText(d.day))}</b><span class="cap soft">${esc(dayWeekText(d.day))}</span></span><b class="num day-gross">${money(statsDayAddonGross(d))}</b><span class="day-share"><b>提成 ${money(d.share)}</b><span class="cap soft">座位 ${money(statsDaySeatShare(d))}</span><span class="cap soft">加購 ${money(statsDayAddonShare(d))}</span></span>${icon(st.day === d.day ? 'chevron-up' : 'chevron-down', 16, 3)}</button>${st.day === d.day ? statsDayBreakdown(d) : ''}`) : empty('calendar', '這個月還沒有業績')));
      /* 深跳定位：focusDay 的那列存在時，把既有 scrollAnchorID 指過去（render 畫完會捲入畫面並清掉）；資料還在載入（沒有該列）時不消耗，等下一輪 render */
      if (st.focusDay && stats.days.some(d => d.day === st.focusDay)) { scrollAnchorID = 'stats-day-' + st.focusDay; st.focusDay = null; }
    }
    return { title: stats?.name || '女僕業績', cls: 'narrowcol', html: html + testNotice() };
  }
  const rows = statsRankRows(mk);
  let html = monthBar;
  if (rows == null) html += card(empty('history', '讀取中…'));
  else html += card(stitle('女僕業績排名', rows.length) + (rows.length ? statsRankPicker(rows, statsRankMode()) + joinRows(statsRanked(rows, statsRankMode()), (r, i) => `<button class="row" style="width:100%;min-height:54px" id="stats-maid-${esc(r.maidID)}"${act('statsOpen', r.maidID)}><b style="width:26px;color:var(--ink-soft)">${i + 1}</b>${maidAvatar({ id: r.maidID, name: r.name, colorHex: r.color, photo: r.photo }, 34)}<b class="grow" style="text-align:left">${esc(r.name)}${r.settled ? ' <span class="pill" style="background:var(--green-pale);color:var(--green-deep)">已結算</span>' : ''}</b><span class="stack" style="gap:1px;text-align:right">${statsRankFigure(r, statsRankMode())}</span>${icon('chevron-right', 16, 3)}</button>`) : empty('chart-column', '這個月還沒有業績')));
  // 個人業績可能重複計入同桌入場費。缺全店合計時，排名加總只供暫估。
  if (rows) { const t = LIVE ? statsLiveCache[`rank|${mk}`]?.totals : null; const tg = t ? t.totalGross : rows.reduce((n, r) => n + r.gross, 0); const ts = t ? t.totalShare : rows.reduce((n, r) => n + r.share, 0); html += card(`${stitle(t ? '全店合計' : '全店合計（暫估）')}${t ? '' : '<div class="cap soft">暫以個人業績加總，同桌入場費可能重複計入。</div>'}${info('總營業額', money(tg))}${info('應付女僕抽成', money(ts))}${info('毛利潤', money(t ? t.grossProfit : tg - ts))}`); }
  html += btn('發薪清單（交接財務小精靈）', 'statsPayroll', null, { ic: 'clipboard-list', cls: 'payroll-open' });
  return { title: '女僕業績', cls: 'narrowcol', html: html + testNotice() };
}
function statsDayBreakdown(d) {
  const groups = (d.groups || []).map(g => `<div style="padding:6px 0"><div class="row"><b class="grow sub">${esc(g.label)}</b><b class="num">${money(g.gross)}</b><span class="cap soft">提成 ${money(g.share)}</span></div>${(g.kinds || []).map(k => `<div class="row"><span class="cap soft grow">・${esc(k.kind)}×${k.count}</span><span class="cap num">${money(k.gross)}</span></div>`).join('')}</div>`).join(HR);
  const sold = (d.sold || []).length ? `${HR}<div style="padding:6px 0"><b class="sub">當天賣出</b>${d.sold.map(s => `<div class="row"><span class="cap soft grow">・${esc(s.kind)}×${s.qty}</span><span class="cap num">${money(s.gross)}</span></div>`).join('')}<div class="cap soft">這裡列出座位加購的件數與金額。一般拍立得、畫盤、施魔法、表演的分潤（60%）已計入基礎加購，不重複計。</div></div>` : '';
  return `<div style="padding:4px 12px 10px;background:var(--cream);border-radius:12px">${groups || '<div class="cap soft">這天沒有分潤組成。</div>'}${sold}</div>`;
}

// ================= Coser 業績排名（Coser 管理帳號，2026-12-07 Yume 指示：yume.coser 的「更多」也要有業績排名） =================
// 入口：Coser 管理帳號「更多」的「業績排名」（本頁）；點一位 Coser 看她整月的逐日營業額。
// 口徑跟 Coser 首頁／公司首頁同一套：只算「已收」＋「歸屬＝公司」的交易，個人互動不算；
// 排名金額統一折台幣（本機模式照 total×匯率、台幣沒匯率以 1 計；LIVE 模式改打後端 /link/shop/coser-stats，
// 台幣金額以 Notion「台幣金額」公式欄為準，同一套計算）。權限比照女僕業績架構：只有管理帳號看全體排名。
const cstatsLiveCache = {};
async function cstatsLiveLoad(key, path) {
  if (LIVE && isMaidUser()) return;
  if (cstatsLiveCache[key]) return cstatsLiveCache[key];
  const login = U.user;
  try { const d = await liveFetch(path); if (login !== U.user) return; cstatsLiveCache[key] = d; render(); return d; } catch (e) { if (login !== U.user) return; cstatsLiveCache[key] = { error: liveMessage(e) }; return cstatsLiveCache[key]; }
}
const cSaleTWD = s => s.total * (s.rate != null ? s.rate : (s.currency === 'TWD' ? 1 : 0));
const saleDayOf = s => s.settledAt ? dayKey(new Date(s.settledAt)) : s.day; // 業績歸屬日：收款日優先（2026-12-10 裁示第 15 項）
function localCoserRankRows(period) {
  const counted = visibleSales(U.user).filter(s => s.status === 'paid' && s.scope === 'company' && (period.day ? saleDayOf(s) === period.day : saleDayOf(s).startsWith(period.month)));
  const byID = new Map(COSERS.map(c => [c.id, { coserID: c.id, name: c.shortName, color: c.colorHex, gross: 0, count: 0, items: 0 }]));
  for (const s of counted) {
    if (!byID.has(s.coserID)) byID.set(s.coserID, { coserID: s.coserID, name: s.coserID, color: null, gross: 0, count: 0, items: 0 });
    const r = byID.get(s.coserID); r.gross += cSaleTWD(s); r.count += 1; r.items += saleItems(s);
  }
  return [...byID.values()].map(r => ({ ...r, gross: Math.round(r.gross) })).sort((a, b) => b.gross - a.gross);
}
function coserRankRows(period) {
  if (LIVE) {
    const key = period.day ? `day|${period.day}` : `month|${period.month}`;
    const d = cstatsLiveCache[key];
    if (d && !d.error) return d.cosers;
    cstatsLiveLoad(key, period.day ? `/link/shop/coser-stats?day=${period.day}` : `/link/shop/coser-stats?month=${period.month}`);
    return null;
  }
  return localCoserRankRows(period);
}
function coserDetailData(coserID, mk) {
  if (LIVE) {
    const key = `detail|${coserID}|${mk}`;
    const d = cstatsLiveCache[key];
    if (d && !d.error) return { detail: d, loading: false };
    cstatsLiveLoad(key, `/link/shop/coser-stats/detail?coserID=${encodeURIComponent(coserID)}&month=${mk}`);
    return { detail: null, loading: !d };
  }
  const byDay = new Map();
  for (const s of visibleSales(U.user).filter(s => s.coserID === coserID && s.status === 'paid' && s.scope === 'company' && s.day.startsWith(mk))) {
    const d = byDay.get(s.day) || { day: s.day, gross: 0, count: 0, items: 0 };
    d.gross += cSaleTWD(s); d.count += 1; d.items += saleItems(s); byDay.set(s.day, d);
  }
  const days = [...byDay.values()].map(d => ({ ...d, gross: Math.round(d.gross) })).sort((a, b) => cmp(b.day, a.day));
  const c = COSERS.find(x => x.id === coserID);
  return { detail: { coserID, name: c?.shortName || coserID, month: mk, gross: days.reduce((n, d) => n + d.gross, 0), count: days.reduce((n, d) => n + d.count, 0), items: days.reduce((n, d) => n + d.items, 0), days }, loading: false };
}
function viewCoserStats() {
  const st = (U.cstats ||= { mode: 'month', month: today().slice(0, 7), coserID: null });
  const mk = st.month;
  const modeBar = `<div class="row g8"><button class="cbtn ${st.mode === 'today' ? '' : 'ghost'}" id="cstats-mode-today"${act('cstatsMode', 'today')}>今日</button><button class="cbtn ${st.mode === 'month' ? '' : 'ghost'}" id="cstats-mode-month"${act('cstatsMode', 'month')}>本月</button></div>`;
  const monthBar = `<div class="row"><button class="cbtn ghost" id="cstats-prev"${act('cstatsMonth', '-1')}>‹ 上個月</button><b class="grow" style="text-align:center">${esc(monthLabel(mk))}</b><button class="cbtn ghost" id="cstats-next"${act('cstatsMonth', '1')}>下個月 ›</button></div>`;
  if (st.mode === 'month' && st.coserID) {
    const { detail, loading } = coserDetailData(st.coserID, mk);
    let html = monthBar;
    if (loading || !detail) html += card(empty('history', '讀取中…'));
    else {
      html += card(`${stitle(`${detail.name}・${monthLabel(mk)} 總覽`)}${info('營業額（台幣）', money(detail.gross))}${info('交易筆數', `${detail.count} 筆`)}${info('售出件數', `${detail.items} 件`)}`);
      html += card(stitle('逐日業績', detail.days.length) + (detail.days.length ? joinRows(detail.days, d => `<div class="row" style="min-height:50px"><b class="grow">${esc(dayText(d.day))}</b><span class="cap soft">${d.count} 筆・${d.items} 件</span><b class="num">${money(d.gross)}</b></div>`) : empty('calendar', '這個月還沒有業績')));
    }
    html += btn('回排名', 'cstatsBack', null, { ic: 'chevron-left' });
    return { title: detail?.name || 'Coser 業績', cls: 'narrowcol', html: html + testNotice() };
  }
  const rows = coserRankRows(st.mode === 'today' ? { day: today() } : { month: mk });
  let html = modeBar + (st.mode === 'month' ? monthBar : '');
  if (rows == null) html += card(empty('history', '讀取中…'));
  else html += card(stitle('Coser 業績排名', rows.length) + (rows.length ? joinRows(rows, (r, i) => st.mode === 'month'
    ? `<button class="row" style="width:100%;min-height:54px" id="cstats-${esc(r.coserID)}"${act('cstatsOpen', r.coserID)}><b style="width:26px;color:var(--ink-soft)">${i + 1}</b><i class="dot" style="background:#${r.color || 'CCCCCC'}"></i><b class="grow" style="text-align:left">${esc(r.name)}</b><span class="stack" style="gap:1px;text-align:right"><b class="num">${money(r.gross)}</b><span class="cap soft">${r.count} 筆・${r.items} 件</span></span>${icon('chevron-right', 16, 3)}</button>`
    : `<div class="row" style="min-height:54px"><b style="width:26px;color:var(--ink-soft)">${i + 1}</b><i class="dot" style="background:#${r.color || 'CCCCCC'}"></i><b class="grow">${esc(r.name)}</b><span class="stack" style="gap:1px;text-align:right"><b class="num">${money(r.gross)}</b><span class="cap soft">${r.count} 筆・${r.items} 件</span></span></div>`) : empty('chart-column', '還沒有 Coser')));
  html += `<div class="cap soft">只算已收款、歸屬公司的交易；外幣照匯率折台幣。個人互動不算在 Cosplay 營業額裡。</div>`;
  return { title: '業績排名', cls: 'narrowcol', html: html + testNotice() };
}

// 業績排名頁的預設期間為本月。兩個列表都使用台灣當月，不隨排班月份切換。
function rosterBySales(maids, now = nowMs()) {
  if (role() !== 'maidManager') return { maids, note: '' };
  const mk = msCalendarDay(now).slice(0, 7);
  const rows = statsRankRows(mk);
  if (!rows) return { maids, note: statsLiveCache[`rank|${mk}`]?.error ? '本月業績暫時無法取得，依名冊原序顯示' : '讀取本月業績中…' };
  const gross = new Map(rows.map(r => [r.maidID, r.gross]));
  return { maids: [...maids].sort((a, b) => (gross.get(b.id) ?? 0) - (gross.get(a.id) ?? 0)), note: `依 ${mk} 業績總額排序` };
}
function rosterRankMetrics() {
  const mks = new Set([msCalendarDay(nowMs()).slice(0, 7)]);
  for (const r of seatBoard().history) if (Number.isFinite(r.closedAt)) mks.add(msCalendarDay(r.closedAt).slice(0, 7));
  for (const x of schedule().shifts) if (x.day) mks.add(x.day.slice(0, 7));
  const months = [...mks].sort(), sales = new Map(), hours = new Map();
  let pending = false, error = false;
  for (const mk of months) {
    const rows = statsRankRows(mk);
    if (!rows) { if (statsLiveCache[`rank|${mk}`]?.error) error = true; else pending = true; continue; }
    const seen = new Set();
    for (const r of rows) {
      if (!r.maidID || !Number.isFinite(r.gross) || seen.has(r.maidID)) { error = true; break; }
      seen.add(r.maidID);
      sales.set(r.maidID, (sales.get(r.maidID) || 0) + r.gross);
    }
  }
  for (const x of schedule().shifts) {
    if (!SHIFT_ACTIVE.includes(x.status) || x.status === '草稿' || !PERIODS.includes(x.period)) continue;
    hours.set(x.maidID, (hours.get(x.maidID) || 0) + periodHours(x.period));
  }
  return { sales, hours, months, ready: !pending && !error, error };
}

function viewMaidRoster() {
  // 個人頁（2026-12-05 追加定案）：基本資料＋編輯入口＋「看個人業績」（跳業績明細，返回回個人頁）
  // 2026-12-06 Yume 指示：名冊列表與個人頁不顯示價目敘述（原品項＋價格整行已移除）
  const prof = U.rosterMaid ? seatBoard().maids.find(m => m.id === U.rosterMaid) : null;
  if (prof) {
    const html = btn('回名冊', 'rosterMaidBack', null, { ic: 'chevron-left' })
      + card(`<div class="row g8">${maidAvatar(prof, 44)}<div class="grow stack" style="gap:3px"><span class="row g8"><b style="font-size:18px">${esc(prof.name)}</b>${prof.active === false ? '<span class="pill-off">停用</span>' : ''}${prof.rank ? pill(prof.rank, 'var(--green-deep)', 'var(--green-pale)') : ''}${creditPill(prof.coserID)}</span><span class="cap soft">${prof.studentNo ? `學號 ${esc(prof.studentNo)}・` : ''}${prof.coserID ? `登入帳號：${esc(maidLoginAccount(prof))}` : '還沒連女僕帳號（不能排班）'}</span></div></div><div class="row g8" style="margin-top:12px">${btn('編輯資料', 'openMaidForm', prof.id, { kind: 'secondary', ic: 'pencil', cls: 'maid-profile-edit' })}${btn('看個人業績', 'rosterMaidStats', prof.id, { ic: 'chart-column', cls: 'maid-profile-stats' })}</div>`);
    return { title: prof.name, cls: 'narrowcol', html: html + testNotice() };
  }
  const sortMode = ['sales', 'perHour', 'hours'].includes(U.rosterSort) ? U.rosterSort : 'default';
  const original = seatBoard().maids;
  const base = rosterBySales(original);
  let maids = base.maids, note = base.note, rankOf = null, metricTextOf = null;
  if (sortMode !== 'default') {
    const met = rosterRankMetrics();
    if (!met.ready) { maids = original; note = met.error ? '業績資料暫時無法取得，依名冊原序顯示' : '讀取業績資料中，暫不排名。'; }
    else {
      const val = m => { const s = met.sales.get(m.id) || 0, h = met.hours.get(m.id) || 0; return sortMode === 'sales' ? s : sortMode === 'hours' ? h : (h > 0 ? s / h : null); };
      const idx = new Map(original.map((m, i) => [m.id, i]));
      maids = [...original].sort((a, b) => { const va = val(a), vb = val(b); if (va == null && vb == null) return idx.get(a.id) - idx.get(b.id); if (va == null) return 1; if (vb == null) return -1; return (vb - va) || (idx.get(a.id) - idx.get(b.id)); });
      const ranks = new Map(maids.map((m, i) => [m.id, i + 1]));
      rankOf = m => ranks.get(m.id);
      metricTextOf = m => { const v = val(m); if (v == null) return '—'; if (sortMode === 'sales') return money(Math.round(v)); if (sortMode === 'perHour') return `${money(Math.round(v))}/小時`; return `${Number.isInteger(v) ? v : v.toFixed(1)} 小時`; };
      note = sortMode === 'sales' ? '依銷售金額排序（涵蓋月份合計）' : sortMode === 'perHour' ? '依每排班小時銷售額排序（銷售金額 ÷ 排班時數）' : '依排班歷史時數排序';
    }
    note += '。涵蓋月份 ' + met.months.join('、');
  }
  const seg = `<div class="seg" style="display:grid;grid-template-columns:1fr 1fr;margin-bottom:10px"><button class="${sortMode === 'default' ? 'on' : ''}"${act('rosterSort', 'default')}>預設</button><button class="${sortMode === 'sales' ? 'on' : ''}"${act('rosterSort', 'sales')}>銷售金額</button><button class="${sortMode === 'perHour' ? 'on' : ''}"${act('rosterSort', 'perHour')}>每排班小時銷售額</button><button class="${sortMode === 'hours' ? 'on' : ''}"${act('rosterSort', 'hours')}>排班歷史時數</button></div>`;
  let html = seg + `<div class="cap soft">${esc(note)}</div>`; // 2026-12-05：不在 App 裡新增女僕（名冊由後台直接維護）
  html += card(joinRows(maids, m => { return `<button class="row" id="maid-${esc(m.id)}" style="width:100%;min-height:60px;opacity:${m.active === false ? .6 : 1}"${act('rosterMaidStats', m.id)}>${rankOf ? `<b style="width:24px;flex:none;color:var(--ink-soft)">${rankOf(m)}</b>` : ''}${maidAvatar(m)}<div class="grow stack" style="gap:3px;text-align:left"><span class="row g8"><b>${esc(m.name)}</b>${m.active === false ? '<span class="pill-off">停用</span>' : ''}${m.rank ? pill(m.rank, 'var(--green-deep)', 'var(--green-pale)') : ''}${creditPill(m.coserID)}</span><span class="cap soft">${m.studentNo ? `學號 ${esc(m.studentNo)}・` : ''}${m.coserID ? `登入帳號：${esc(maidLoginAccount(m))}` : '還沒連女僕帳號（不能排班）'}</span></div>${metricTextOf ? `<b class="num" style="flex:none">${esc(metricTextOf(m))}</b>` : ''}${icon('chevron-right', 18, 3)}</button>`; }), 'p12');  return { title: '女僕名冊', cls: 'narrowcol', html: html + testNotice() };
}

// ================= 女僕店排班、信用分（2026-11-06） =================
const maidCoserOf = maidID => seatBoard().maids.find(m => m.id === maidID)?.coserID || null;
const creditPill = cid => { if (!cid) return ''; const c = creditScore(cid); return `<span class="pill credit-pill" style="background:${c >= 90 ? 'var(--green-pale)' : c >= 70 ? 'var(--orange-pale)' : 'var(--danger-pale, #FDE4E4)'};color:${c >= 90 ? 'var(--green-deep)' : c >= 70 ? 'var(--orange-deep)' : 'var(--danger, #C62828)'}">信用 ${c}</span>`; };
const SHIFT_TONE = { '草稿': ['var(--gray-pale)', 'var(--ink-soft)'], '已排班': ['var(--blue-pale, #E3EEFB)', 'var(--blue-deep, #2F6DB5)'], '已確認出勤': ['var(--green-pale)', 'var(--green-deep)'], '已報到': ['var(--green-pale)', 'var(--green-deep)'], '已下班': ['var(--gray-pale)', 'var(--ink)'], '請假': ['var(--orange-pale)', 'var(--orange-deep)'], '未到': ['var(--danger-pale, #FDE4E4)', 'var(--danger, #C62828)'], '已取消': ['var(--gray-pale)', 'var(--ink-soft)'] };
const statusPill = st => `<span class="pill" style="background:${SHIFT_TONE[st][0]};color:${SHIFT_TONE[st][1]}">${esc(st)}</span>`;
const shiftLabel = x => `${dayText(x.day)} ${x.period} ${periodTime(x.period)}`;
const monthLabel = mk => { const [y, m] = mk.split('-').map(Number); return `${y}年${m}月`; };
const deadlineText = mk => { const d = new Date(schedDeadline(mk)); return `${d.getMonth() + 1}/${d.getDate()} 23:59`; };

/** Coser（有簽約的女僕）預約頁上的「女僕店排班」 */
function maidScheduleCard() {
  const m = maidOf(U.user); if (!m) return '';
  const now = nowMs(), t = scheduleToday(now), mk = fillMonth(now), filled = schedule().availability.filter(a => a.maidID === m.id && a.day.startsWith(mk + '-')).length;
  const mine = myShifts(m.id), next = mine.filter(x => x.day >= t && ['已排班', '已確認出勤', '已報到', '請假'].includes(x.status)).slice(0, 8);
  const actions = x => {
    const st = shiftStart(x.day, x.period), en = shiftEnd(x.day, x.period), b = [];
    if (x.status === '已排班' && now < en) b.push(`<button class="cbtn green" id="shift-confirm-${esc(x.id)}"${act('shiftConfirmAsk', x.id, '確認出勤')}>確認出勤</button>`);
    /* 打卡（報到／下班）不在個人帳號做（2026-12-09 Yume 定案）：一律在店家 iPad 座位表點名＋輸生日；後端也擋。這裡只顯示狀態 */
    if (['已排班', '已確認出勤'].includes(x.status) && now < st) b.push(`<button class="cbtn ghost" id="shift-leave-${esc(x.id)}"${act('shiftLeaveAsk', x.id)}>請假</button>`);
    return b.length ? `<div class="row g8 wrap" style="justify-content:flex-end">${b.join('')}</div>` : '';
  };
  const mates = x => slotMembers(x.day, x.period, false).filter(y => y.maidID !== m.id).map(y => y.maidName);
  const rows = next.map(x => `<div class="stack g8" id="my-shift-${esc(x.id)}"><div class="row" style="align-items:flex-start"><div class="grow stack" style="gap:2px"><b>${esc(dayText(x.day))}</b><span class="cap soft">${x.period} ${periodTime(x.period)}${mates(x).length ? `・同班：${esc(mates(x).join('、'))}` : ''}</span>${x.status === '請假' ? `<span class="cap" style="color:var(--orange-deep)">請假：${esc(x.leaveReason || '')}</span>` : ''}</div>${statusPill(x.status)}</div>${actions(x)}</div>`).join(HR);
  const credit = creditScore(m.coserID), ev = creditEvents(m.coserID).slice(0, 3);
  return card(`<div class="row"><span class="grow">${stitle('女僕店排班')}</span>${creditPill(m.coserID)}</div>`
    + `<button class="row" id="open-avail" style="width:100%;padding:12px;border-radius:12px;background:var(--pink-pale);min-height:56px"${act('openAvail')}><span style="color:var(--pink-deep);display:flex">${icon('calendar', 22)}</span><span class="grow stack" style="gap:2px;text-align:left"><b>填寫 ${monthLabel(mk)} 可以上班的時間</b><span class="cap soft">${deadlineText(mk)} 截止・${filled ? `已填 ${filled} 個時段` : '還沒填'}</span></span>${icon('chevron-right', 18, 3)}</button>`
   
    + scheduleHistoryButton(t)
    + stitle('我的班表', next.length) + (rows || empty('calendar', '還沒有排到班'))
    + (ev.length ? `<div class="stack" style="gap:4px" id="my-credit"><b class="sub">信用分 ${credit}</b>${ev.map(e => `<div class="row cap"><span class="grow soft">${esc(dayKey(new Date(e.at)))}・${esc(e.kind)}${e.note ? `・${esc(e.note)}` : ''}</span><b style="color:${e.points < 0 ? 'var(--orange-deep)' : 'var(--green-deep)'}">${e.points > 0 ? '+' : ''}${e.points}</b></div>`).join('')}</div>` : ''), 'maid-sched-card');
}

/** 時段資訊（2026-12-05）：填空閒時顯示「已預約 X 人 · 預計入店 Y 人」幫忙選班。
 * 接資料庫時用後端 /link/maid/slot-stats（開表單時抓）；測試版用照日期＋班別算的固定假資料，不另外存密碼或個資。 */
let SLOT_STATS = {};
function slotStatFake(day, period) {
  let h = 7; for (const ch of `${day}|${period}`) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  return { booked: h % 8, expected: h % 4 === 0 ? null : 2 + (h % 10) };
}
function slotStat(day, period) {
  if (SLOT_STATS[day]?.[period]) return SLOT_STATS[day][period];
  return LIVE ? null : slotStatFake(day, period); // LIVE 還沒抓到先不顯示，抓到會重畫
}
function maidSlotPath(month) {
  const days = monthDays(month);
  return `/link/maid/slot-stats?from=${days[0]}&to=${days[days.length - 1]}`;
}
async function liveSlotStats(sh) {
  const login = U.user;
  SLOT_STATS = {};
  try {
    const result = await liveFetch(maidSlotPath(sh.month));
    if (U.user !== login || U.sheet !== sh || myMaid()?.id !== sh.maidID || !result?.days) return;
    SLOT_STATS = result.days;
    render();
  } catch { /* 來客統計失敗不影響填寫空閒。 */ }
}
// 女僕名額依已公布的班次計算。來客預約與預計入店另列，不能用來扣排班名額。
function maidSlotInfo(day, period) {
  const known = !LIVE || maidDutyState() !== 'unknown';
  const left = Math.max(0, SCHED.max - slotMembers(day, period, false).length);
  const places = known ? `名額剩 ${left}／${SCHED.max}` : '名額待確認';
  const stats = slotStat(day, period);
  const count = n => Number.isSafeInteger(n) && n >= 0;
  const visitors = stats && count(stats.booked) && (stats.expected === null || count(stats.expected))
    ? `已預約 ${stats.booked} 人・預計入店${stats.expected === null ? '累積中' : ' ' + stats.expected + ' 人'}` : '';
  return `<div class="row wrap" style="gap:4px 10px"><b>${period}・${places}</b>${visitors ? `<span>${visitors}</span>` : ''}</div>`;
}
function sheetAvail(sh) {
  const days = monthDays(sh.month), t = today();
  const mark = { 0: '', 1: '可以', 2: '優先' };
  let body = '';
  body += `<div class="notice" id="avail-howto" style="margin-bottom:10px">${icon('info', 14)}<span>點一下＝可以上班、點兩下＝希望優先（金色）</span></div>`;
  // 2026-11-13：改成月曆：點日期 → 下面選早/中/晚班（不用一直往下拉）
  const pick = sh.pick && days.includes(sh.pick) ? sh.pick : days[0];
  const first = dayDate(days[0]).getDay(), blanks = Array.from({ length: first }, () => '<span></span>').join('');
  const cells = days.map(d => {
    const dots = PERIODS.map(p => `<i class="v${sh.sel[`${d}|${p}`] || 0}"></i>`).join('');
    return `<button class="${d === pick ? 'pick' : ''}${dayDate(d).getDay() % 6 === 0 ? ' wkend' : ''}" id="av-day-${d}"${act('availPick', d)} aria-pressed="${d === pick}" aria-label="${esc(dayText(d))}"><span>${+d.slice(8)}</span><span class="av-dots">${dots}</span></button>`;
  }).join('');
  body += `<div class="cal card p10 av-cal"><div class="cal-h"><span>${monthLabel(sh.month)}</span><span class="av-legend"><span><i style="background:var(--pink)"></i>可以</span><span><i style="background:#D2A64A"></i>優先</span><span>圓點：早・中・晚班</span></span></div><div class="cal-g">${WD_SHORT.map(w => `<span class="wd">${w}</span>`).join('')}${blanks}${cells}</div></div>`;
  const i = days.indexOf(pick);
  body += card(`<div class="av-pick" id="av-pick"><div class="row g8"><button class="icon-btn"${act('availPick', days[i - 1] || pick)}${i > 0 ? '' : ' disabled'} aria-label="前一天">${icon('chevron-left', 20, 3)}</button><b class="grow" style="text-align:center;font-size:17px">${esc(dayText(pick))}</b><button class="icon-btn"${act('availPick', days[i + 1] || pick)}${i < days.length - 1 ? '' : ' disabled'} aria-label="後一天">${icon('chevron-right', 20, 3)}</button></div>
    <div class="row g8">${PERIODS.map(p => { const v = sh.sel[`${pick}|${p}`] || 0; return `<button class="av-btn v${v}" id="av-${pick}-${PERIOD_CODE[p]}"${act('availToggle', pick, p)} aria-label="${esc(`${dayText(pick)} ${p} ${['不行', '可以上班', '優先希望'][v]}`)}"><span>${p} ${periodTime(p)}</span><small>${mark[v] || '—'}</small></button>`; }).join('')}</div></div>`, 'p12');
  if (isMaidUser()) body += card(`<div class="stack g8 cap soft" id="avail-places" aria-live="polite">
    <b>排班名額（依已公布班表）</b>${PERIODS.map(p => maidSlotInfo(pick, p)).join(HR)}</div>`);
  const n = Object.values(sh.sel).filter(Boolean).length;
  const footer = `<div class="stack g8" style="width:100%"><div class="cap bold soft" id="avail-summary">已選 ${n} 個時段・${Object.entries(sh.sel).filter(([, v]) => v).reduce((h, [k]) => h + periodHours(k.split('|')[1]), 0)} 小時</div>${btn(`送出 ${monthLabel(sh.month)} 可以上班的時間`, 'availSubmit', null, { ic: 'check', cls: 'avail-submit' })}</div>`;
  return sheetFrame({ title: '填寫可以上班的時間', left: tb('返回', 'closeSheet'), right: tb('清除', 'availClear'), body, footer });
}

function sheetLeave(sh) {
  const x = shiftByID(sh.id); if (!x) return sheetFrame({ title: '請假', left: tb('返回', 'closeSheet'), body: empty('calendar', '找不到這個班'), cls: 'short' });
  const pen = leavePenalty(x);
  const body = card(`<b>${esc(shiftLabel(x))}</b>` + (pen ? `<div class="row g8" style="color:var(--orange-deep)" id="leave-penalty">${icon('triangle-alert', 16)}<b>距開班不到 ${pen[1] === SCHED.leave4 ? 4 : 24} 小時，請假會扣信用分 ${-pen[1]} 分</b></div>` : `<div class="cap soft" id="leave-penalty">距開班超過 24 小時，不扣信用分。</div>`))
    + `<div class="field"><label for="f-sheet-reason">請假原因（必填）</label>${inp('sheet.reason', { ph: '例如 生病、家裡有事', area: true })}</div>`
    + btn('確定請假', 'leaveSubmit', null, { ic: 'check', cls: 'leave-submit' });
  return sheetFrame({ title: '請假', left: tb('返回', 'closeSheet'), body, cls: 'short' });
}

/** 只供班表瀏覽，排班、打卡、記帳仍用各自原本的時鐘。 */
const scheduleClock = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit' });
function scheduleToday(now = nowMs()) {
  const d = Object.fromEntries(scheduleClock.formatToParts(now).map(p => [p.type, p.value]));
  return d.year + '-' + d.month + '-' + d.day;
}
function scheduleMonth(todayTW = scheduleToday()) {
  const first = todayTW.slice(0, 7);
  return U.schedMonth > first ? U.schedMonth : first;
}
function scheduleYesterday(todayTW) {
  return new Date(Date.parse(todayTW + 'T00:00:00Z') - 86400000).toISOString().slice(0, 10);
}
let scheduleRefreshTimer;
function watchScheduleDay(day) {
  clearTimeout(scheduleRefreshTimer);
  const next = Date.parse(day + 'T00:00:00+08:00') + 86400000;
  scheduleRefreshTimer = setTimeout(refreshScheduleDay, Math.max(10, next - nowMs() + 10));
}
function refreshScheduleDay() {
  if (document.hidden || !U.user) return;
  const board = document.querySelector('[data-schedule-day]');
  if (!board) return;
  const t = scheduleToday();
  if (U.sheet?.type === 'slot' && U.sheet.day < t) {
    U.sheet = null;
    U.confirm = null;
  }
  if (board.dataset.scheduleDay !== t) render();
  else watchScheduleDay(t);
}
document.addEventListener('visibilitychange', refreshScheduleDay);
window.addEventListener('pageshow', refreshScheduleDay);
const historyLabel = () => role() === 'shopManager' ? '查詢過去班表' : '歷史班表';
function scheduleHistoryButton(day) {
  watchScheduleDay(day);
  return `<div data-schedule-day="${day}">${btn(historyLabel(), 'openScheduleHistory', null, { kind: 'secondary', ic: 'history' })}</div>`;
}
function historyRows(from, through, t = scheduleToday()) {
  const manager = isScheduleManager(U.user), maid = maidOf(U.user);
  if (isReviewStaff() || (!manager && !maid) || !from || !through || through >= t || from > through) return [];
  return schedule().shifts.filter(x => x.day >= from && x.day <= through && x.status !== '草稿' && x.status !== '已取消'
    && (manager || personalScheduleRow(x, maid)))
    .sort((a, b) => cmp(a.day, b.day) || PERIODS.indexOf(a.period) - PERIODS.indexOf(b.period) || cmp(a.maidName, b.maidName) || cmp(a.id, b.id));
}
function sheetScheduleHistory(sh) {
  const t = scheduleToday(), last = scheduleYesterday(t), end = sh.range ? sh.through : sh.from;
  const field = (key, label) => `<div class="field"><label for="history-${key}">${label}</label><input class="input" id="history-${key}" data-bind="sheet.${key}" type="date" max="${last}" value="${esc(sh[key])}"></div>`;
  const rows = historyRows(sh.from, end, t);
  const valid = sh.from && end && sh.from <= end && end < t;
  let body = card(`<div class="cap soft">台灣時間・${isScheduleManager(U.user) ? '只顯示已公布的班次' : '只顯示自己的班次'}・唯讀</div>`
    + `<div class="seg"><button class="${sh.range ? '' : 'on'}"${act('scheduleRange', 'day')}>單日</button><button class="${sh.range ? 'on' : ''}"${act('scheduleRange', 'range')}>日期區間</button></div>`
    + field('from', sh.range ? '開始日期' : '查詢日期') + (sh.range ? field('through', '結束日期') : ''));
  if (!valid) body += card(empty('calendar', '請選擇今天以前的日期，結束日期不可早於開始日期。'));
  else if (!rows.length) body += card(empty('calendar', '所選日期沒有班表資料'));
  else body += card(rows.map(x => `<div class="row"><div class="grow stack" style="gap:4px"><b class="sub">${esc(x.day)}・${esc(x.period)} ${periodTime(x.period)}</b><span>${esc(x.maidName)}</span></div>${statusPill(x.status)}</div>`).join(HR));
  return sheetFrame({ title: historyLabel(), left: tb('返回', 'closeSheet'), body });
}

/** 女僕管理：女僕班表（產生/公布/信用分）；店家帳號：唯讀已公布班表（2026-12-05 定案） */
function viewSchedule() {
  const now = nowMs(), t = scheduleToday(now), mk = scheduleMonth(t), sc = schedule();
  const inMonth = sc.shifts.filter(x => x.day.startsWith(mk + '-')), drafts = inMonth.filter(x => x.status === '草稿').length, pub = inMonth.filter(x => x.status !== '草稿' && SHIFT_ACTIVE.includes(x.status)).length;
  const avail = sc.availability.filter(a => a.day.startsWith(mk + '-'));
  let html = card(`<div class="row"><button class="icon-btn" id="sched-prev"${act('schedMonth', -1)}${mk <= t.slice(0, 7) ? ' disabled' : ''} aria-label="上個月">${icon('chevron-left', 22, 3)}</button><b class="grow" style="text-align:center;font-size:18px" id="sched-month">${monthLabel(mk)}</b><button class="icon-btn" id="sched-next"${act('schedMonth', 1)} aria-label="下個月">${icon('chevron-right', 22, 3)}</button></div>`, 'p10');
  // 店家帳號（2026-12-05 定案）：唯讀已公布班表 — 沒有產生/公布、沒有信用分、不顯示可以排的人；點女僕看個人頁（照片＋暱稱＋學號）
  html += scheduleHistoryButton(t);
  if (role() === 'shopManager') {
    const sdays = monthDays(mk).filter(d => d >= t && sc.shifts.some(x => x.day === d && x.status !== '草稿' && x.status !== '已取消'));
    html += sdays.length ? sdays.map(d => {
      const biz = PERIODS.some(p => slotMembers(d, p, false).length);
      return card(`<div class="row"><b class="grow">${esc(dayText(d))}</b>${biz ? '<span class="pill" style="background:var(--pink-pale);color:var(--pink-deep)">營業日</span>' : '<span class="pill-off">公休</span>'}</div>`
        + PERIODS.map(p => { const mem = slotMembers(d, p, false), others = sc.shifts.filter(x => x.day === d && x.period === p && ['請假', '未到'].includes(x.status));
          return `<button class="slot-row" id="shop-slot-${d}-${PERIOD_CODE[p]}"${act('openSlotView', `${d}|${p}`)}><span class="stack" style="gap:2px;text-align:left;min-width:92px"><b class="sub">${p}</b><span class="cap soft">${periodTime(p)}</span></span><span class="grow row wrap" style="gap:6px">${mem.map(x => `<span class="mchip" style="background:${SHIFT_TONE[x.status][0]};color:${SHIFT_TONE[x.status][1]}">${esc(x.maidName)}</span>`).join('')}${others.map(x => `<span class="mchip" style="background:${SHIFT_TONE[x.status][0]};color:${SHIFT_TONE[x.status][1]};text-decoration:line-through">${esc(x.maidName)}</span>`).join('')}${!mem.length && !others.length ? '<span class="cap soft">沒班</span>' : ''}</span><b class="num cap">${mem.length}/${schedMax(d, p)}</b>${icon('chevron-right', 16, 3)}</button>`; }).join(''), 'sched-day');
    }).join('') : card(empty('calendar', `${monthLabel(mk)} 沒有可顯示的已公布班次`));
    return { title: '女僕班表', cls: 'narrowcol', html: html + testNotice() };
  }
  html += card(`<div class="row g8 wrap"><span class="cap bold soft">全月可上班時段 ${avail.length}・${new Set(avail.map(a => a.maidID)).size} 人填</span><span class="cap bold soft">草稿 ${drafts}</span><span class="cap bold soft">已公布 ${pub}</span><span class="cap bold soft">截止 ${deadlineText(mk)}</span></div>`
    + `<div class="row g8 wrap">${btn('產生班表草稿', 'askGenerate', null, { kind: 'secondary', ic: 'sparkles', cls: 'sched-generate', dis: !avail.length })}${drafts ? btn(`公布 ${drafts} 個班`, 'askPublish', null, { ic: 'check', cls: 'sched-publish' }) : ''}</div>`
    + `<div class="cap soft">產生：熱門時段先排，平日每班最多 2 人、週六 3 人、週日早・中 3 人、晚 2 人；超過時照優先分數（業績 60%＋信用分 40%，暫行）。已公布的班不會動。公布後女僕才看得到。</div>`);
  const vac = vacancies(t);
  if (vac.length) html += card(stitle('要補班', vac.length, 'var(--orange-deep)') + vac.map(x => `<div class="row" id="vacancy-${esc(x.id)}"><div class="grow stack" style="gap:2px"><b class="sub">${esc(shiftLabel(x))}</b><span class="cap" style="color:var(--orange-deep)">${esc(x.maidName)} ${x.status}${x.leaveReason ? `：${esc(x.leaveReason)}` : ''}</span></div><button class="cbtn"${act('openSlot', `${x.day}|${x.period}`, x.id)}>找人補班</button></div>`).join(HR));
  const days = monthDays(mk).filter(d => d >= t && (sc.shifts.some(x => x.day === d && x.status !== '已取消') || sc.availability.some(a => a.day === d)));
  html += days.length ? days.map(d => {
    const biz = sc.shifts.some(x => x.day === d && SHIFT_ACTIVE.includes(x.status));
    return card(`<div class="row"><b class="grow">${esc(dayText(d))}</b>${biz ? (isBusinessDay(d) ? '<span class="pill" style="background:var(--pink-pale);color:var(--pink-deep)">營業日</span>' : '<span class="pill-off">草稿</span>') : '<span class="pill-off">公休</span>'}</div>`
      + PERIODS.map(p => { const mem = slotMembers(d, p), others = sc.shifts.filter(x => x.day === d && x.period === p && ['請假', '未到'].includes(x.status)), av = availOn(d, p).length;
        return `<button class="slot-row" id="slot-${d}-${PERIOD_CODE[p]}"${act('openSlot', `${d}|${p}`)}><span class="stack" style="gap:2px;text-align:left;min-width:92px"><b class="sub">${p}</b><span class="cap soft">${periodTime(p)}</span></span><span class="grow row wrap" style="gap:6px">${mem.map(x => `<span class="mchip" style="background:${SHIFT_TONE[x.status][0]};color:${SHIFT_TONE[x.status][1]}">${esc(x.maidName)}</span>`).join('')}${others.map(x => `<span class="mchip" style="background:${SHIFT_TONE[x.status][0]};color:${SHIFT_TONE[x.status][1]};text-decoration:line-through">${esc(x.maidName)}</span>`).join('')}${!mem.length && !others.length ? `<span class="cap soft">${av ? `${av} 人可以` : '沒人填'}</span>` : ''}</span><b class="num cap">${mem.length}/${schedMax(d, p)}</b>${icon('chevron-right', 16, 3)}</button>`; }).join(''), 'sched-day');
  }).join('') : card(empty('calendar', `${monthLabel(mk)} 還沒有人填可以上班的時間`));
  const ordered = rosterBySales(seatBoard().maids);
  const maids = ordered.maids.filter(m => m.coserID);
  html += `<div class="cap soft">${esc(ordered.note)}</div>`;
  html += card(stitle('信用分', maids.length) + (maids.length ? maids.map(m => { const p = maidPerformance(m.id, now); return `<button class="row" id="credit-${esc(m.id)}" style="width:100%;min-height:52px"${act('openCredit', m.id)}><i class="dot" style="background:#${m.colorHex}"></i><span class="grow stack" style="gap:2px;text-align:left"><b>${esc(m.name)}</b><span class="cap soft">近 90 天：拍立得＋照片組 ${money(p.amount)}・工時 ${p.hours.toFixed(1)} 小時${p.rate != null ? `・每小時 ${money(Math.round(p.rate))}` : ''}</span></span>${creditPill(m.coserID)}${icon('chevron-right', 16, 3)}</button>`; }).join(HR) : empty('user-round', '女僕名冊還沒有連女僕帳號的女僕')));
  return { title: '女僕班表', cls: 'narrowcol', html: html + testNotice() };
}

function sheetSlot(sh) {
  const { day, period: p } = sh, now = nowMs(), st = shiftStart(day, p), en = shiftEnd(day, p);
  const mem = schedule().shifts.filter(x => x.day === day && x.period === p && x.status !== '已取消').sort((a, b) => cmp(a.maidName, b.maidName));
  const acts = x => {
    const b = [];
    if (['已排班', '已確認出勤'].includes(x.status) && now >= st - SCHED.early && now < en) b.push(`<button class="cbtn" id="slot-checkin-${esc(x.id)}"${act('slotCheckIn', x.id)}>幫她報到</button>`);
    if (x.status === '已報到') b.push(`<button class="cbtn" id="slot-checkout-${esc(x.id)}"${act('slotCheckOut', x.id)}>幫她下班</button>`);
    if (['已排班', '已確認出勤'].includes(x.status) && now >= st + SCHED.noShowAfter) b.push(`<button class="cbtn" style="--b:var(--danger, #C62828)" id="slot-noshow-${esc(x.id)}"${act('askNoShow', x.id)}>未到</button>`);
    if (['草稿', '已排班', '已確認出勤'].includes(x.status) && now < en) b.push(`<button class="cbtn ghost" id="slot-cancel-${esc(x.id)}"${act('askCancelShift', x.id)}>取消</button>`);
    return b.length ? `<div class="row g8 wrap" style="justify-content:flex-end">${b.join('')}</div>` : '';
  };
  let body = card(`<div class="row"><b class="grow">${esc(dayText(day))} ${p} ${periodTime(p)}</b><b class="num">${slotMembers(day, p).length}/${schedMax(day, p)}</b></div>`
    + (mem.length ? mem.map(x => `<div class="stack g8" id="slot-member-${esc(x.id)}"><div class="row"><span class="grow stack" style="gap:2px"><b>${esc(x.maidName)}</b><span class="cap soft">${[x.checkInAt ? `報到 ${clockText(x.checkInAt)}` : '', x.checkOutAt ? `下班 ${clockText(x.checkOutAt)}` : '', x.leaveReason ? `請假：${x.leaveReason}` : '', x.substituteFor ? '補班' : ''].filter(Boolean).map(esc).join('・') || esc(x.reason || '')}</span></span>${creditPill(x.coserID)}${statusPill(x.status)}</div>${acts(x)}</div>`).join(HR) : empty('user-round', '這一班還沒有人')));
  const cands = slotCandidates(day, p, now), full = !openSeats(day, p);
  body += card(stitle(sh.replacing ? '找人補班（有填這一班可以的人）' : '可以排的人（有填這一班可以）', cands.length) + (cands.length ? cands.map((c, i) => `<div class="row" id="cand-${esc(c.maid.id)}"><span class="grow stack" style="gap:2px"><span class="row g8"><b>${i + 1}. ${esc(c.maid.name)}</b>${c.preferred ? '<span class="pill" style="background:var(--green-pale);color:var(--green-deep)">優先希望</span>' : ''}</span><span class="cap soft">分數 ${c.score.toFixed(2)}・業績每小時 ${money(Math.round(c.rate))}・信用 ${c.credit}・這個月 ${c.assigned} 班</span></span><button class="cbtn green" id="assign-${esc(c.maid.id)}"${act('slotAssign', c.maid.id)}${full || now >= en ? ' disabled' : ''}>排入</button></div>`).join(HR) : empty('user-round', '沒有其他人填這一班可以')) + (full ? `<div class="cap" style="color:var(--orange-deep)">這一班已經 ${schedMax(day, p)} 個人了。</div>` : ''));
  return sheetFrame({ title: `${p}・${dayText(day).replace(/^\d+月/, '')}`, left: tb('返回', 'closeSheet'), body });
}

/** 店家帳號點開一班（2026-12-05 定案）：唯讀已公布名單，點女僕看個人頁；沒有排班操作、沒有分數。
 * 2026-12-10 修復（審查 M-02）：原本今天的班點女僕名字會開「掃女僕碼打卡」——女僕碼 QR 已在 2026-12-08 廢除（改姓名＋生日），
 * 那個視窗還可以直接手打女僕ID，接後端時送出的整列班表又會被後端退回（畫面顯示已報到、後端沒收）。比照原生 ShopSlotSheet：
 * 這裡一律只看個人頁，打卡改到座位圖的「快捷打卡」（shopQuickCheckInHTML）。 */
function sheetSlotView(sh) {
  const { day, period: p } = sh;
  const mem = schedule().shifts.filter(x => x.day === day && x.period === p && x.status !== '草稿' && x.status !== '已取消').sort((a, b) => cmp(a.maidName, b.maidName));
  const body = card(`<div class="row"><b class="grow">${esc(dayText(day))} ${p} ${periodTime(p)}</b><b class="num">${slotMembers(day, p, false).length}/${schedMax(day, p)}</b></div>`
    + (mem.length ? mem.map(x => { const m = seatBoard().maids.find(y => y.id === x.maidID); return `<button class="row" id="shop-member-${esc(x.id)}" style="width:100%;min-height:52px"${act('openMaidProfile', x.maidID)}><i class="dot" style="background:#${m?.colorHex || '9A918A'}"></i><b class="grow" style="text-align:left">${esc(x.maidName)}</b>${statusPill(x.status)}${icon('chevron-right', 16, 3)}</button>`; }).join(HR) : empty('user-round', '這一班還沒有人'))
   );
  return sheetFrame({ title: `${p}・${dayText(day).replace(/^\d+月/, '')}`, left: tb('返回', 'closeSheet'), body });
}

/** 女僕個人頁面（店家端唯讀版，2026-12-05 定案）：只有照片、暱稱、學號，不顯示任何分數，也沒有管理功能 */
function sheetMaidProfile(sh) {
  const m = seatBoard().maids.find(x => x.id === sh.maidID); if (!m) return '';
  const body = card(`<div class="row" style="gap:16px">${maidAvatar(m, 84)}<div class="grow stack" style="gap:8px"><div><div class="cap soft">暱稱</div><b style="font-size:20px" id="maid-profile-name">${esc(m.name.replace(/（.*）/, ''))}</b></div>${m.studentNo ? `<div><div class="cap soft">學號</div><b>${esc(m.studentNo)}</b></div>` : ''}</div></div>`);
  return sheetFrame({ title: '女僕個人頁面', left: tb('返回', sh.back ? 'backSlotView' : 'closeSheet'), body, cls: 'short' });
}

function sheetCredit(sh) {
  const m = seatBoard().maids.find(x => x.id === sh.maidID); if (!m) return '';
  const ev = creditEvents(m.coserID);
  let body = card(`<div class="row"><b class="grow">${esc(m.name)}</b><b style="font-size:28px" class="num" id="credit-score">${creditScore(m.coserID)}</b></div>` // 2026-12-05 定案：拿掉「分數計算方式」說明；分數本身與下方更正功能保留
    + (ev.length ? ev.map(e => `<div class="row cap" style="min-height:36px"><span class="grow stack" style="gap:2px"><b class="sub">${esc(e.kind)}</b><span class="soft">${esc(dayKey(new Date(e.at)))} ${clockText(e.at)}・${esc(e.note || '')}・${esc(accountName(e.by))}</span></span><b style="color:${e.points < 0 ? 'var(--orange-deep)' : 'var(--green-deep)'}">${e.points > 0 ? '+' : ''}${e.points}</b></div>`).join(HR) : empty('circle-check', '沒有紀錄')));
  body += card(stitle('更正、預約放鳥') + `<div class="row g8">${['更正', '預約放鳥'].map(k => `<button class="chip${sh.kind === k ? ' on' : ''}"${act('creditKind', k)}>${k}</button>`).join('')}</div>`
    + `<div class="field"><label for="f-sheet-points">分數（扣分填負數，例如 -20；更正加回填正數）</label>${inp('sheet.points', { ph: '例如 -20 或 20', type: 'text' })}</div>`
    + `<div class="field"><label for="f-sheet-note">原因（必填，會留紀錄）</label>${inp('sheet.note', { ph: '例如 店方確認是系統錯誤' })}</div>` + btn('登記', 'creditSave', null, { ic: 'check', cls: 'credit-save' }));
  return sheetFrame({ title: '信用分', left: tb('返回', 'closeSheet'), body });
}

Object.assign(ICONS, { mail: '<rect width="20" height="16" x="2" y="4" rx="2" /> <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />' });
// ================= 女僕端（2026-11-12；照 PDF「App 畫面與功能說明」M01–M09，使用者修改後） =================
// 有簽約當女僕的 Coser 帳號（女僕名冊連到這個 Coser 帳號、在店裡）多一組「女僕」分頁：首頁、排班、來賓、訊息、我的資料。
// 使用者修改（2026-11-12）：
// - M02：「缺班會影響信用分」改成「缺班會影響排班」（女僕端不顯示信用分）。
// - M04：初見給 0–20 分，之後 +1／+2／+3／暫不給分；舉報私下聯繫兩層確認（先警告，再確認好感歸零）。
// - M08＋M09 合併成「我的資料」：學號、藝名、公式照、分潤明細；不做五階階梯、制服縮圖。
// - 好感改成 300 方案累積（PDF 原本寫 500 檔，500 方案已取消）。（這一行是 2026-11-12 當時的規則；累積消費 2026-12-10 起改全店制，見下面 bondSpend。）
// 好感：雙閘門（累積消費門檻＋女僕給分都到才解鎖），「這位來賓 × 這位女僕」獨立計算；來賓永遠看不到數字。
// 這一版是假資料（只存在這個瀏覽器）；接資料庫的連動版另做。
// 2026-12-11 最終核對（核對清單 8.5）：這裡原本內嵌舊的 5 級表（第 1 級還寫「成為好友」、只到第 5 級），接資料庫時也拿它算
// 「下一階段」——第 6 級以上的來賓會被顯示成「已經到最高階段」。現在改成：接資料庫時用後端總覽給的等級表
// （/link/maid/overview 的 levels，就是後端 link.ts 的 BOND_LEVELS，單一來源）；沒接資料庫（示範模式）才用下面這一份，
// 內容照後端現行 10 級逐字抄（2026-12-10 改版：第 1 級開通購買權限、第 6 級互動第四層、第 7 級參加聚餐）。
// 門檻數字以後端為準；後端改了，這一份要跟著改。
const BOND_LEVELS_LOCAL = [
  { score: 10, spend: 1000, unlock: '開通購買權限' },
  { score: 20, spend: 2000, unlock: '交換書信' },
  { score: 30, spend: 4000, unlock: '互動第一層、拍照角落' },
  { score: 40, spend: 8000, unlock: '互動第二層、好友限動' },
  { score: 50, spend: 16000, unlock: '互動第三層' },
  { score: 60, spend: 50000, unlock: '互動第四層' },
  { score: 70, spend: 100000, unlock: '參加聚餐' },
  { score: 80, spend: 200000, unlock: '店外同行（科博館／花火大會）' },
  { score: 90, spend: 400000, unlock: '過夜合宿（海邊／溫泉旅館）' },
  { score: 100, spend: 1000000, unlock: '一個願望' },
];
/** 現在用的好感等級表：接資料庫＝後端給的；示範模式＝上面那一份 */
const bondLevels = () => { const lv = LIVE ? LMx()?.levels : null; return Array.isArray(lv) && lv.length ? lv : BOND_LEVELS_LOCAL; };
const RATE_OPTIONS = [1, 2, 3];
/** M05 互動菜單：四階 ↔ 好感第 3–6 級（後端 INTERACT_TIERS 為準）；第 1 階 2 項，第 2–4 階公定清單待定案 */
const INTERACT_MENU_LOCAL = [ // 公定互動目錄（2026-12-05 定案：四階 35 項＋逐項定價；與後端 INTERACT_CATALOG、客人端目錄一致）
  { tier: '第一層', level: 30, items: [{ id: 'face-to-face', name: '面對面坐著', price: 100 }, { id: 'eye-contact', name: '十秒對視', price: 100 }, { id: 'whisper', name: '悄悄話', price: 150 }, { id: 'cross-eyes', name: '鬥雞眼', price: 100 }, { id: 'crab-ya', name: '螃蟹比YA', price: 100 }, { id: 'tongue-roll', name: '卷舌', price: 100 }, { id: 'maid-ya', name: '讓女僕對你比YA', price: 100 }, { id: 'drink-water', name: '喝水', price: 100 }, { id: 'restroom-wait', name: '陪你去廁所(廁所外等)', price: 200 }] },
  { tier: '第二層', level: 40, items: [{ id: 'hold-hands', name: '牽手', price: 300 }, { id: 'pat-head', name: '摸摸頭', price: 300 }, { id: 'cup-face', name: '捧臉', price: 400 }, { id: 'cheek-to-cheek', name: '貼臉', price: 500 }, { id: 'feeding', name: '餵食', price: 400 }, { id: 'kabedon', name: '壁咚', price: 300 }, { id: 'hit', name: '打他', price: 300 }, { id: 'step-foot', name: '踩腳', price: 300 }, { id: 'comb-hair', name: '梳頭髮', price: 400 }, { id: 'slap', name: '打巴掌', price: 500 }, { id: 'thumb-wrestle', name: '拇指摔角', price: 300 }, { id: 'pinky-hook', name: '勾手指', price: 300 }] },
  { tier: '第三層', level: 50, items: [{ id: 'sit-lap', name: '坐大腿', price: 800 }, { id: 'lap-pillow', name: '膝枕', price: 600 }, { id: 'arm-hook', name: '勾手臂', price: 500 }, { id: 'hug', name: '擁抱', price: 500 }, { id: 'back-hug', name: '背後抱', price: 600 }, { id: 'massage', name: '按摩', price: 600 }, { id: 'princess-carry', name: '公主抱', price: 800 }, { id: 'interlock-fingers', name: '十指緊扣', price: 600 }, { id: 'pocky', name: '嘴餵pocky', price: 700 }] },
  { tier: '第四層', level: 60, items: [{ id: 'kiss-handback', name: '親手背', price: 1000 }, { id: 'kiss-arm', name: '親手臂', price: 1000 }, { id: 'kiss-forehead', name: '親額頭', price: 1200 }, { id: 'kiss-cheek', name: '親臉頰', price: 1500 }, { id: 'neck-hug', name: '摟著脖子', price: 1000 }] },
];
// 2026-11-13：好友限動要第 4 級（好感 40、累積消費 NT$8,000 都到）；書信要第 2 級
const STORY_MIN_SCORE = 40, STORY_LEVEL_TEXT = '第 4 級（好感 40、累積消費 NT$8,000）以上';
/** 對應後端 link.ts 的 SHARE。入場費取適用基數的 60% 按服務時間分配。
 *  這張表供本機示範與零金額時說明比例。正式明細一律使用後端金額。 */
const SHARE = { '入場費': 0.6, '拍立得': 0.6, '信紙': 0.8, '告白信紙': 0.8, '送餐儀式': 0.5, '畫盤': 0.6, '施魔法': 0.6, '表演': 0.6, '拍IG動動': 0.6, '收藏小影片': 0.6, '付費訊息': 0.8, '線上拍立得': 0.5, '專屬互動': 0.8 };
const VENUE_GUIDE = '入場費取適用基數的 60%，按服務時間分配';
const SHARE_GUIDE = '一般拍立得、畫盤、施魔法、表演、拍IG動動、收藏小影片的分潤為 60%。入場費以適用基數的 60% 作為分配總額，再依服務時間分配。線上拍立得為 50%。明細仍列「送餐儀式」的分潤為 50%，已列為「畫盤」的按畫盤計。信紙、其他道具核銷、付費訊息、專屬互動為 80%。一般信紙付款時就計入業績，寄存和領取不重複計入。各筆金額以明細為準。';
const LETTER_PRICE = { '信紙': 500, '告白信紙': 3000 };
const MSG_PRICE = 50;
/** 階級（M01 階級條；M09 不做五階階梯）：時數＋年資 */
const MAID_RANKS = [
  { name: '實習女僕', months: 0, hours: 0 },
  { name: '正式女僕', months: 1, hours: 20 },
  { name: '客廳女僕', months: 3, hours: 100 },
  { name: '女僕長', months: 12, hours: 500 },
  { name: '貼身女僕', months: 24, hours: 1000 }
];

function demoMaidSide() {
  // 本機假資料已清除（2026-12-07）：本機模式女僕端從空開始（沒有假來賓、假來店／給分、假書信、假訊息、假業績來源、假個人檔案）；真資料走 LIVE 從後端來。
  return {
    guests: [], visits: [], ratings: [], letters: [], messages: [], stories: [], toggles: {}, interactMenu: [],
    profiles: {}
  };
}
const MS = () => (S.maidSide ||= demoMaidSide());
// 接資料庫（?api=，測試版後端）時：資料從後端 /link/maid/overview 來（S.liveMaid），動作送到後端
const LMx = () => (LIVE && S.liveMaid && ownMaidOverview(S.liveMaid) ? S.liveMaid : null);
const liveG = memberID => LMx()?.guests?.find(g => g.memberCode === memberID) || null;
const isoMs = v => (v ? Date.parse(v) : null);
const isMaidUser = () => LIVE ? U.user?.role === 'coser' && U.user.maidAccount === true : !!maidOf(U.user);
const msVisit = id => LIVE ? (LMx()?.pending || []).map(liveVisit).find(v => v.id === id) || null : MS().visits.find(x => x.id === id) || null;
const liveVisit = v => ({ id: v.seatRecordID, memberID: v.memberCode, maidID: myMaid()?.id, day: v.day, plan: '300', total: v.total, seatFee: v.seatFee, closedAt: isoMs(v.closedAt), firstTime: v.firstTime });
const liveLetter = l => ({ id: l.letterID, storageNumber: l.storageNumber, memberID: l.memberCode, name: l.name, maidID: myMaid()?.id, kind: l.kind, at: isoMs(l.at), status: l.status, repliedAt: isoMs(l.repliedAt), stamp: l.stamp });
const liveMsg = x => ({ id: x.messageID, memberID: x.memberCode, maidID: myMaid()?.id, text: x.text, at: isoMs(x.at), read: x.read, reply: x.reply, repliedAt: isoMs(x.repliedAt), media: x.media || null, replyMedia: x.replyMedia || null });
const msLetter = id => LIVE ? (LMx()?.letters || []).map(liveLetter).find(l => l.id === id) || null : MS().letters.find(x => x.id === id) || null;
const msMsg = id => LIVE ? (LMx()?.messages || []).map(liveMsg).find(x => x.id === id) || null : MS().messages.find(x => x.id === id) || null;
/** 學號、公式照、到職日：女僕名冊（2026-11-13 加欄位）；測試版沒填的用測試資料 */
const msProfile = maidID => { const m = seatBoard().maids.find(x => x.id === maidID) || {}, p = LIVE ? {} : MS().profiles[maidID] || {};
  // 接資料庫：女僕自己的學號、公式照、到職日也從 /link/maid/overview 拿（女僕名冊）
  const lm = LIVE && LMx()?.maid?.maidID === maidID ? LMx().maid : {};
  return { ...p, studentNo: m.studentNo || lm.studentNo || p.studentNo || null, photo: LIVE ? lm.photo || null : p.photo || null, joined: m.joinedAt || lm.joinedAt || p.joined || null }; };
const myMaid = () => maidOf(U.user);
const guestName = memberID => LIVE ? (liveG(memberID)?.name || [...(LMx()?.pending || []), ...(LMx()?.letters || []), ...(LMx()?.messages || [])].find(x => x.memberCode === memberID)?.name || `會員 ${memberNoText(memberID)}`) : MS().guests.find(g => g.memberID === memberID)?.name || S.shopMembers?.find(m => m.id === memberID)?.name || `會員 ${memberNoText(memberID)}`;
function checkMaid(user, maidID) {
  const m = maidOf(user); if (!m) fail('只有女僕帳號可以用女僕端。');
  if (maidID && m.id !== maidID) fail('這不是你的來賓。');
  return m;
}
/** 好感分數：最近一次「舉報歸零」之後的給分合計（0–100） */
function bondScore(maidID, memberID) {
  if (LIVE) return liveG(memberID)?.score ?? (LMx()?.pending || []).find(x => x.memberCode === memberID)?.score ?? 0;
  const list = MS().ratings.filter(r => r.maidID === maidID && r.memberID === memberID).sort((a, b) => a.at - b.at);
  let n = 0; for (const r of list) n = r.kind === '舉報歸零' ? 0 : Math.min(100, n + (r.points || 0));
  return n;
}
/** 累積消費（全店制）：這位來賓在店裡結過帳的消費全部算，不分女僕、不分方案 */
// 2026-12-11 最終核對（核對清單 8.5）：示範模式（沒接資料庫）原本還在用已經廢止的舊公式——只算「300 方案、指名這位女僕」的
// 座位費和她自己的加購。2026-12-10 裁示第 3 項起累積消費是全店制，接資料庫時後端早就照全店制算（liveG 的 spend）；
// 這裡把示範模式也改成同一個口徑：這位來賓每一筆已結帳座位紀錄的合計，加上沒有座位紀錄的來店（測試工具模擬的結帳）。
// maidID 不再影響結果（好感「分數」才是每位女僕各算各的），參數留著是為了不用改呼叫的地方。
const bondSpend = (maidID, memberID) => {
  if (LIVE) return liveG(memberID)?.spend ?? 0;
  const seats = (seatBoard().history || []).filter(r => r.memberID === memberID);
  const counted = new Set(seats.map(r => r.id));
  const fromSeats = seats.reduce((n, r) => n + (r.total ?? ((r.seatFee ?? 0) + (r.addOns || []).reduce((m, a) => m + a.unitPrice * a.quantity, 0))), 0);
  const fromVisits = MS().visits.filter(v => v.memberID === memberID && v.closedAt && !(v.seatRecordID && counted.has(v.seatRecordID))).reduce((n, v) => n + (v.total ?? 0), 0);
  return fromSeats + fromVisits;
};
const lastVisit = (maidID, memberID) => LIVE ? (liveG(memberID)?.lastVisit ? { day: liveG(memberID).lastVisit, closedAt: isoMs(liveG(memberID).lastVisit) } : null) : MS().visits.filter(v => v.maidID === maidID && v.memberID === memberID && v.closedAt).sort((a, b) => b.closedAt - a.closedAt)[0] || null;
/** 雙閘門：兩個都到的最高一階；next＝下一階 */
function bondState(maidID, memberID) {
  const score = bondScore(maidID, memberID), spend = bondSpend(maidID, memberID);
  let reached = null;
  const levels = bondLevels(); // 2026-12-11 最終核對（8.5）：接資料庫用後端的等級表
  for (const l of levels) { if (score >= l.score && (l.spend == null || spend >= l.spend)) reached = l; else break; }
  const next = levels.find(l => l !== reached && (!reached || l.score > reached.score)) || null;
  return { score, spend, reached, next, scoreOk: next ? score >= next.score : true, spendOk: next ? next.spend == null || spend >= next.spend : true };
}
/** 來賓分組預設色票（跟後端 guestorg.ts 的 GUEST_GROUP_COLORS 一樣，8 色） */
const GUEST_GROUP_COLORS = ['#34417A', '#D2A64A', '#3F7D3A', '#6FA9E6', '#E39AAC', '#8A7CA8', '#C97B4A', '#7A7F87'];
/** 女僕自己的來賓整理（分組＋釘選，2026-12-04）：測試版存 MS().guestOrg（跟著測試資料一起保存、重整還在）；
    連動版用後端總覽帶的 guestGroups 與每位來賓的 groupId／pinned。只有這位女僕自己看得到，不影響好感或分潤 */
const guestOrg = () => (MS().guestOrg ||= { groups: [], marks: {} });
const guestGroupsOf = () => LIVE ? (LMx()?.guestGroups || []) : guestOrg().groups;
const guestGroupById = id => guestGroupsOf().find(g => g.id === id) || null;
let pendingGuestGroup = null;
const savingGuestGroup = id => !!pendingGuestGroup && pendingGuestGroup.login === U.user && pendingGuestGroup.id === id;
function guestMarkOf(memberID) {
  if (LIVE) {
    const g = liveG(memberID);
    return { groupId: savingGuestGroup(memberID) ? pendingGuestGroup.target : (g?.groupId ?? null), pinned: !!g?.pinned, zone: g?.zone ?? null };
  }
  const mk = guestOrg().marks[memberID] || { groupId: null, pinned: false, zone: null };
  return { groupId: mk.groupId ?? null, pinned: !!mk.pinned, zone: mk.zone ?? null };
}
/** 來賓互動量與自動分區（2026-12-05 改版，門檻照後端 guestTierStats）：特殊互動 ≥5 次＝優質、≥1 次＝中間、其餘＝只買基本拍立得。
    特殊互動＝書信＋付費訊息＋送餐儀式；拍立得張數照座位加購明細（拍立得/數位拍品項）累計。連動版直接用後端 overview 的統計。 */
function guestTierCounts(maidID, memberID) {
  if (LIVE) { const g = liveG(memberID); return { cheki: g?.chekiCount || 0, special: g?.specialCount || 0, auto: g?.autoTier || 'basic' }; }
  let cheki = 0, special = 0;
  for (const r of seatBoard().history) {
    if (r.memberID !== memberID) continue;
    for (const a of r.addOns || []) {
      if (a.maidID !== maidID) continue;
      if (String(a.kind).includes('polaroid') || String(a.kind).includes('digital')) cheki += a.quantity || 1;
      if (a.kind === 'mealRitual') special += a.quantity || 1;
    }
  }
  special += MS().letters.filter(l => l.maidID === maidID && l.memberID === memberID).length
    + MS().messages.filter(x => x.maidID === maidID && x.memberID === memberID).length;
  return { cheki, special, auto: special >= 5 ? 'premium' : special >= 1 ? 'mid' : 'basic' };
}
/** 實際分區：女僕手動指定優先，沒有就用自動分區 */
const guestZoneKey = (maidID, memberID) => guestMarkOf(memberID).zone || guestTierCounts(maidID, memberID).auto;
const GUEST_ZONES = [['premium', '優質來賓'], ['mid', '買過特殊互動'], ['basic', '只買基本拍立得']];
function orgSetGuestZone(memberID, zone, user) {
  const m = checkMaid(user);
  if (!myGuests(m.id).some(g => g.memberID === memberID)) fail('找不到這位來賓。');
  if (zone && !GUEST_ZONES.some(z => z[0] === zone)) fail('分區不對。');
  const mk = (guestOrg().marks[memberID] ||= { groupId: null, pinned: false, zone: null });
  mk.zone = zone || null;
}
function orgCheckNameColor(name, color) {
  const n = (name || '').trim();
  if (!n || [...n].length > 12) fail('分組名稱要 1–12 字。');
  if (!GUEST_GROUP_COLORS.includes(color)) fail('請從預設色票選一個顏色。');
  return n;
}
function orgCreateGroup(name, color, user) {
  checkMaid(user);
  const n = orgCheckNameColor(name, color);
  if (guestOrg().groups.length >= 20) fail('分組最多 20 個。');
  const g = { id: `grp-${Date.now().toString(36)}${rid()}`, name: n, color };
  guestOrg().groups.push(g); return g;
}
function orgUpdateGroup(id, name, color, user) {
  checkMaid(user);
  const g = guestOrg().groups.find(x => x.id === id); if (!g) fail('找不到這個分組。');
  g.name = orgCheckNameColor(name, color); g.color = color; return g;
}
function orgDeleteGroup(id, user) {
  checkMaid(user);
  const i = guestOrg().groups.findIndex(x => x.id === id); if (i < 0) fail('找不到這個分組。');
  guestOrg().groups.splice(i, 1);
  for (const mk of Object.values(guestOrg().marks)) if (mk.groupId === id) mk.groupId = null; // 組員變未分組，釘選保留
}
function orgSetGuestGroup(memberID, groupId, user) {
  const m = checkMaid(user);
  if (!myGuests(m.id).some(g => g.memberID === memberID)) fail('找不到這位來賓。');
  if (groupId && !guestOrg().groups.some(g => g.id === groupId)) fail('找不到這個分組。');
  const mk = (guestOrg().marks[memberID] ||= { groupId: null, pinned: false });
  mk.groupId = groupId || null;
}
function orgSetGuestPin(memberID, pinned, user) {
  const m = checkMaid(user);
  if (!myGuests(m.id).some(g => g.memberID === memberID)) fail('找不到這位來賓。');
  const mk = (guestOrg().marks[memberID] ||= { groupId: null, pinned: false });
  mk.pinned = !!pinned;
}
function myGuests(maidID, q = '') {
  const ids = LIVE ? (LMx()?.guests || []).map(g => g.memberCode) : unique(MS().visits.filter(v => v.maidID === maidID).map(v => v.memberID));
  const s = (q || '').trim().replace(/\s/g, '');
  return ids.map(id => { const mk = guestMarkOf(id), tc = guestTierCounts(maidID, id); return { memberID: id, name: guestName(id), score: bondScore(maidID, id), spend: bondSpend(maidID, id), last: lastVisit(maidID, id), groupId: mk.groupId, pinned: mk.pinned, zone: mk.zone || tc.auto, cheki: tc.cheki, special: tc.special }; })
    .filter(g => !s || g.name.includes(s) || g.memberID.includes(s))
    .sort((a, b) => (Number(b.pinned) - Number(a.pinned)) || ((b.last?.closedAt ?? 0) - (a.last?.closedAt ?? 0)));
}
/** 結帳後還沒給分的來店（給分或暫不給分都算處理過） */
const pendingRatings = maidID => LIVE ? (LMx()?.pending || []).map(liveVisit) : MS().visits.filter(v => v.maidID === maidID && v.closedAt && !MS().ratings.some(r => r.visitID === v.id)).sort((a, b) => b.closedAt - a.closedAt);
function rateVisit(visitID, points, user, now = nowMs()) {
  const v = MS().visits.find(x => x.id === visitID); if (!v) fail('找不到這次來店。');
  checkMaid(user, v.maidID);
  if (MS().ratings.some(r => r.visitID === visitID)) fail('這次來店已經給過分了。');
  const p = +points; if (!(p === 0 || RATE_OPTIONS.includes(p))) fail('給分只能選 +1、+2、+3 或暫不給分。');
  const r = { id: `RT-${visitID}`, visitID, maidID: v.maidID, memberID: v.memberID, points: p, kind: p ? '給分' : '暫不給分', at: now, by: user.id };
  MS().ratings.push(r); return r;
}
/** 舉報私下聯繫：好感歸零（兩層確認在畫面上做） */
function reportPrivateContact(memberID, user, now = nowMs()) {
  const m = checkMaid(user);
  if (!MS().visits.some(v => v.maidID === m.id && v.memberID === memberID)) fail('找不到這位來賓。');
  const r = { id: `RT-R-${now.toString(36)}`, visitID: null, maidID: m.id, memberID, points: 0, kind: '舉報歸零', at: now, by: user.id };
  MS().ratings.push(r); return r;
}
const toggleKey = (maidID, memberID, itemID) => `${maidID}|${memberID}|${itemID}`;
/** 三段閘門第三段（個案開關）：沒有紀錄就是關的（2026-12-04 改，舊版是沒紀錄＝開放） */
const interactOn = (maidID, memberID, itemID) => LIVE ? (LMx()?.toggles || []).some(t => t.memberCode === memberID && t.item === interactMenuNow().flatMap(x => x.items).find(i => i.id === itemID)?.name && t.on === true) || !(LMx()?.toggles || []).some(t => t.memberCode === memberID && t.item === menuItemName(itemID)) : MS().toggles[toggleKey(maidID, memberID, itemID)] === true;
function setInteract(memberID, itemID, on, user) {
  const m = checkMaid(user);
  if (!interactMenuNow().some(t => t.items.some(i => i.id === itemID))) fail('找不到這個互動項目。');
  MS().toggles[toggleKey(m.id, memberID, itemID)] = !!on; return !!on;
}
/** 三段閘門第二段（女僕自己的清單）：互動設定頁選放；存的是項目名稱（跟後端一致） */
/** 現行公定互動菜單：接後端時用總覽帶回來的 interactTiers（項目名與公定價以後端為準，id 就用項目名）；本機測試版才用上面那份 */
const TIER_TEXT = ['第一層', '第二層', '第三層', '第四層'];
function interactMenuNow() {
  const t = LIVE ? LMx()?.interactTiers : null;
  if (!Array.isArray(t) || !t.length) return LIVE ? [] : INTERACT_MENU_LOCAL;
  return t.map(x => ({ tier: TIER_TEXT[x.tier - 1] || `第 ${x.tier} 層`, level: x.score, items: (x.items || []).map(n => ({ id: n, name: n, price: x.prices?.[n] ?? null })) }));
}
const menuItemName = itemID => interactMenuNow().flatMap(x => x.items).find(i => i.id === itemID)?.name;
const maidMenuNames = () => LIVE ? (LMx()?.interactMenu || []) : (MS().interactMenu || []);
const maidMenuHas = itemID => maidMenuNames().includes(menuItemName(itemID));
function setInteractMenu(itemID, on, user) {
  checkMaid(user);
  const name = menuItemName(itemID); if (!name) fail('找不到這個互動項目。');
  const cur = MS().interactMenu || (MS().interactMenu = []);
  const i = cur.indexOf(name); if (on && i < 0) cur.push(name); if (!on && i >= 0) cur.splice(i, 1);
  return !!on;
}
function ownMaidLetter(id) {
  const m = myMaid();
  if (!isMaidUser() || !m || (LIVE && (LIVE.mustChange || LMx()?.maid?.maidID !== m.id))) return null;
  const l = msLetter(id);
  return l?.maidID === m.id ? l : null;
}
const myLetters = maidID => (LIVE ? (LMx()?.letters || []).map(liveLetter) : MS().letters).filter(l => l.maidID === maidID).sort((a, b) => b.at - a.at);
const pendingLetters = maidID => (LIVE ? (LMx()?.letters || []).map(liveLetter) : MS().letters).filter(l => l.maidID === maidID && ['待寫信', '待回信'].includes(l.status));
const myMessages = maidID => (LIVE ? (LMx()?.messages || []).map(liveMsg) : MS().messages).filter(x => x.maidID === maidID).sort((a, b) => b.at - a.at);
/** 回信印章：照這位來賓現在的好感（10 分一個章，0–9 是「初見章」） */
const stampFor = score => Math.floor(Math.min(score, 100) / 10) * 10;
const stampText = n => n ? `${n} 分章` : '初見章';
function replyLetter(id, user, now = nowMs()) {
  const l = MS().letters.find(x => x.id === id); if (!l) fail('找不到這封信。');
  checkMaid(user, l.maidID);
  if (l.status === '已回信') fail('這封信已經回過了。');
  return Object.assign(l, { status: '已回信', repliedAt: now, stamp: stampFor(bondScore(l.maidID, l.memberID)), repliedBy: user.id });
}
function replyMessage(id, text, user, now = nowMs()) {
  const x = MS().messages.find(m => m.id === id); if (!x) fail('找不到這則訊息。');
  checkMaid(user, x.maidID);
  const t = (text || '').trim(); if (!t) fail('請輸入回覆內容。'); if ([...t].length > 70) fail('回覆最多 70 字。');
  return Object.assign(x, { reply: t, repliedAt: now, read: true });
}
function markMessagesRead(maidID) { for (const x of MS().messages) if (x.maidID === maidID) x.read = true; }
function postStory(src, user, now = nowMs()) {
  const m = checkMaid(user); if (!src) fail('請先選一張照片。');
  const s = { id: `ST-${now.toString(36)}${rid()}`, maidID: m.id, src, at: now, minScore: STORY_MIN_SCORE }; MS().stories.unshift(s); return s;
}
function deleteStory(id, user) { const m = checkMaid(user); const i = MS().stories.findIndex(s => s.id === id && s.maidID === m.id); if (i < 0) fail('找不到這則限動。'); MS().stories.splice(i, 1); }
/** 限動看得到的好友數：第 4 級以上（好感、累積消費都到） */
const storyLevelOk = (maidID, memberID) => { const st = bondState(maidID, memberID); return !!st.reached && st.reached.score >= STORY_MIN_SCORE; };
const storyAudienceOf = maidID => myGuests(maidID).filter(g => storyLevelOk(maidID, g.memberID)).length;
/** 店員結帳時：300 方案、指名這位女僕、有帶會員 → 記一筆來店，女僕端跳出給分（連動版由客人 App 提供方案與指名） */
function recordNominatedVisit(rec, plan, maidID) {
  if (!rec.memberID || plan !== '300' || !maidID) return null;
  if (MS().visits.some(v => v.seatRecordID === rec.id)) return null;
  const own = (rec.addOns || []).filter(a => a.maidID === maidID).reduce((n, a) => n + a.unitPrice * a.quantity, 0);
  const v = { id: `V-${rec.id}`, memberID: rec.memberID, maidID, day: dayKey(new Date(rec.closedAt)), plan, total: rec.total, seatFee: rec.seatFee ?? 0, own, closedAt: rec.closedAt, seatRecordID: rec.id };
  MS().visits.push(v);
  if (!MS().guests.some(g => g.memberID === rec.memberID)) MS().guests.push({ memberID: rec.memberID, name: guestName(rec.memberID) });
  return v;
}
// 測試工具（假資料版）：模擬客人那邊的動作
function maidTestCheckout(user, now = nowMs()) {
  const m = checkMaid(user), g = MS().guests[Math.floor(Math.random() * MS().guests.length)];
  const v = { id: `V-T${now.toString(36)}`, memberID: g.memberID, maidID: m.id, day: dayKey(new Date(now)), plan: '300', total: 200 + 100 * (1 + Math.floor(Math.random() * 9)), seatFee: 200, closedAt: now, seatRecordID: null };
  MS().visits.push(v); return v;
}
function maidTestLetter(kind, user, now = nowMs()) {
  const m = checkMaid(user), g = MS().guests[Math.floor(Math.random() * MS().guests.length)];
  const l = { id: `L-T${now.toString(36)}`, memberID: g.memberID, maidID: m.id, kind, at: now, status: '待回信' }; MS().letters.push(l); return l;
}
function maidTestMessage(user, now = nowMs()) {
  const m = checkMaid(user), g = MS().guests[Math.floor(Math.random() * MS().guests.length)];
  const texts = ['今天也辛苦了！', '下次想跟妳一起去拍照角落', '妳推薦的蛋糕超好吃', '週末會再去找妳～'];
  const x = { id: `MSG-T${now.toString(36)}`, memberID: g.memberID, maidID: m.id, text: texts[Math.floor(Math.random() * texts.length)], at: now, read: false }; MS().messages.push(x); return x;
}
const monthOf = ms => dayKey(new Date(ms)).slice(0, 7);
/** 座位加購的品項算哪一種基礎加購（跟後端 incomeFor 同一條認列規則；2026-12-10，審查 X-04）：
 *  品項名含「拍立得」（「線上拍立得」除外）＝拍立得；畫盤（舊名送餐儀式）、施魔法、表演照品項名；其他品項不是基礎加購，回 null。
 *  只有品項代號、沒有品項名的舊紀錄，先用代號查回品項名。 */
const addOnLabelOf = a => a.name || ([...SHOP_KINDS, ...RETIRED_SHOP_KINDS, ...LEGACY_SHOP_KINDS, ...GUEST_ADDON_KINDS].find(x => x[0] === a.kind) || [null, ''])[1];
const baseAddonKindOf = a => { if (a.kind === 'meal' || seatShopDetail(a)) return null; const n = String(addOnLabelOf(a) || ''); return n.includes('拍立得') && n !== '線上拍立得' ? '拍立得' : n === '送餐儀式' ? '畫盤' : ['畫盤', '施魔法', '表演'].includes(n) ? n : null; };
/** 本月分潤明細（本機測試版：照來店、書信、付費訊息、座位加購的基礎加購算；接後端時用後端算好的） */
function maidIncome(maidID, mk = today().slice(0, 7)) {
  const lines = [];
  let loading = false, error = null;
  if (LIVE) {
    // 2026-12-10 修復（審查 M-04）：原本不管 mk 是哪個月都用總覽帶回來的「本月」資料，切月份標題換了、數字沒換。
    // 現在本月用總覽的 income，其他月份向後端要（liveMaidIncomeOf → GET /link/maid/income?month=）。
    const src = liveMaidIncomeOf(mk, maidID); loading = src.loading; error = src.error;
    for (const l of src.data?.lines || []) lines.push({ kind: l.kind || '其他', category: l.category || incomeCategoryOf(l.kind), gross: l.gross, share: l.share, qty: l.qty ?? 1, at: isoMs(l.at), note: l.note, contactReported: l.contactReported, live: true });
  } else {
  // 本機示範只用指名來店的開桌費估算。正式入場費依後端適用基數及服務時間分配。
  for (const v of MS().visits.filter(x => x.maidID === maidID && x.closedAt && monthOf(x.closedAt) === mk)) lines.push({ kind: '入場費', gross: v.seatFee || 0, at: v.closedAt, note: guestName(v.memberID) });
  // 座位加購的舊品名「送餐儀式」依後端 incomeFor 歸為畫盤。保留原名的分潤明細另查 SHARE。
  for (const r of seatBoard().history.filter(r => monthOf(r.closedAt) === mk)) for (const a of r.addOns.filter(a => a.maidID === maidID)) {
    const kind = baseAddonKindOf(a); if (!kind) continue;
    lines.push({ kind, gross: a.unitPrice * a.quantity, qty: a.quantity, at: r.closedAt, note: `${r.seatID} ×${a.quantity}` });
  }
  for (const l of MS().letters.filter(x => x.maidID === maidID && monthOf(x.at) === mk)) lines.push({ kind: l.kind, gross: LETTER_PRICE[l.kind], at: l.at, note: guestName(l.memberID) });
  for (const x of MS().messages.filter(x => x.maidID === maidID && monthOf(x.at) === mk)) lines.push({ kind: '付費訊息', gross: MSG_PRICE, at: x.at, note: guestName(x.memberID) });
  }
  for (const l of lines) { if (!l.live) l.share = Math.round(l.gross * SHARE[l.kind]); if (!l.category) l.category = incomeCategoryOf(l.kind); }
  lines.sort((a, b) => b.at - a.at);
  const groups = incomeGroupsOf(lines);
  // 營業分類小計（2026-12-05）：道具核銷／線上服務／個人互動（我的分潤）
  const categories = ['道具核銷', '線上服務', '個人互動'].map(c => ({ category: c, share: lines.filter(l => l.category === c).reduce((n, l) => n + l.share, 0), gross: lines.filter(l => l.category === c).reduce((n, l) => n + l.gross, 0) })).filter(x => x.share > 0);
  return { month: mk, total: lines.reduce((n, l) => n + l.share, 0), groups, categories, lines, loading, error };
}
/** 抽成分組（2026-12-10 修復，審查 M-04／X-04；分法照原生 commissionGroups）：入場費一組、基本拍立得一組（歸「線上服務」的拍立得不算）、
 *  其餘照明細裡出現的種類各一組。原本寫死七類，後端另外回的施魔法、表演、專屬互動、道具核銷算進總額卻沒有列，各列加起來不等於總額。
 *  比例用「分潤 ÷ 金額」算（那一組沒有金額時才查 SHARE 表），不在畫面上寫死。 */
function incomeGroupsOf(lines) {
  const isCheki = l => String(l.kind).includes('拍立得') && l.category !== '線上服務';
  const sum = (list, k) => list.reduce((n, l) => n + (l[k] || 0), 0);
  const group = (kind, title, list) => { const gross = sum(list, 'gross'), share = sum(list, 'share'); return { kind, title, lines: list, gross, share, count: list.length, qty: list.reduce((n, l) => n + (l.qty ?? 1), 0), rate: gross > 0 ? share / gross : (SHARE[kind] ?? null) }; };
  const rest = lines.filter(l => l.kind !== '入場費' && !isCheki(l));
  return [group('入場費', '場地費', lines.filter(l => l.kind === '入場費')), group('拍立得', '基本拍立得', lines.filter(isCheki)),
    ...[...new Set(rest.map(l => l.kind))].map(k => group(k, k, rest.filter(l => l.kind === k)))];
}
/** 接後端時某個月的分潤資料：本月（總覽帶回來的那個月）直接用總覽的；其他月份向後端要，回來之前 loading、失敗有 error（2026-12-10，審查 M-04） */
const MAID_INCOME = { user: null, maidID: null, byMonth: {}, loading: {}, error: {} };
// 個人分潤只取本人總覽與月份端點，兩者都由後端依登入帳號選定女僕。
function personalIncomeRows(data, maid) {
  if (!maid?.id || !Array.isArray(data?.lines) || !/^\d{4}-(0[1-9]|1[0-2])$/.test(data.month)) return null;
  const mine = r => ownMaidRow(r, maid.id);
  if (!mine(data)) return null;
  const lines = data.lines.filter(mine).map(({ kind, category, gross, share, qty, at, note, contactReported }) =>
    ({ kind, category, gross, share, qty, at, note, contactReported }));
  return { month: data.month, total: lines.reduce((sum, l) => sum + l.share, 0), lines };
}
function liveMaidIncomeOf(mk, maidID) {
  const m = myMaid(), overview = LMx();
  if (!isMaidUser() || !m || maidID !== m.id || (overview?.maid && overview.maid.maidID !== m.id))
    return { data: null, loading: false, error: '請重新核對登入帳號。' };
  const cur = personalIncomeRows(overview?.income, m);
  if (cur?.month === mk) return { data: cur, loading: false, error: null };
  if (MAID_INCOME.user !== U.user || MAID_INCOME.maidID !== m.id)
    Object.assign(MAID_INCOME, { user: U.user, maidID: m.id, byMonth: {}, loading: {}, error: {} });
  const data = MAID_INCOME.byMonth[mk] || null, error = data ? null : MAID_INCOME.error[mk] || null;
  if (!data && !error && !MAID_INCOME.loading[mk]) liveMaidIncomeLoad(mk);
  return { data, loading: !data && !error, error };
}
async function liveMaidIncomeLoad(mk) {
  const token = LIVE?.token, login = U.user, maid = myMaid();
  if (!token || LIVE.mustChange || !isMaidUser() || !maid || MAID_INCOME.loading[mk] ||
      login !== MAID_INCOME.user || maid.id !== MAID_INCOME.maidID || !/^\d{4}-(0[1-9]|1[0-2])$/.test(mk)) return;
  const request = MAID_INCOME.loading[mk] = {};
  const current = () => token === LIVE.token && !LIVE.mustChange && login === U.user && MAID_INCOME.user === login &&
    isMaidUser() && myMaid()?.id === maid.id && MAID_INCOME.maidID === maid.id && MAID_INCOME.loading[mk] === request;
  try {
    const d = await liveFetch(`/link/maid/income?month=${encodeURIComponent(mk)}`);
    if (!current()) return;
    const income = personalIncomeRows(d, maid);
    if (income?.month !== mk) throw Object.assign(new Error('分潤資料不符，請重試。'), { status: 409 });
    MAID_INCOME.byMonth[mk] = income;
  } catch (e) { if (current()) MAID_INCOME.error[mk] = liveMessage(e); }
  finally { if (current()) { delete MAID_INCOME.loading[mk]; render(); } }
}
function maidHours(maidID) {
  const p = msProfile(maidID);
  return (p.baseHours || 0) + schedule().shifts.filter(x => x.maidID === maidID && (x.status === '已報到' || x.status === '已下班')).reduce((n, x) => n + workedHours(x), 0);
}
function maidRank(maidID) {
  const p = msProfile(maidID), hours = maidHours(maidID), months = p.joined ? Math.floor(diffDays(p.joined, today()) / 30) : 0;
  let i = 0; for (let k = 0; k < MAID_RANKS.length; k++) if (months >= MAID_RANKS[k].months && hours >= MAID_RANKS[k].hours) i = k;
  return { now: MAID_RANKS[i], next: MAID_RANKS[i + 1] || null, hours, months };
}
/** 這位女僕目前顯示的階級（2026-12-06 改版）：以 Notion 名冊的「階級」欄位為準（後端只升不降回寫）；
    名冊沒值（舊後端）才退回 maidRank 的年資＋時數推導。巧巧的女僕長同樣來自名冊，不再用帳號特例。 */
function maidRankName(m) { return m?.rank || maidRank(m.id).now.name; }
/** 女僕個人帳號的身分顯示（2026-12-05 Yume 定案）：顯示女僕階級、不顯示 Coser。
    一般帳號回 null（照舊顯示 ROLE label）。 */
function maidIdentityLabel(u) {
  const m = maidOf(u); if (!m) return ledgerPersonal(u) ? '女僕個人帳號' : null;
  return maidRankName(m);
}

// ---------- 畫面 ----------
const heartPill = (n, small) => `<span class="pill" style="background:var(--pink-pale);color:var(--pink-deep)">${icon('heart', small ? 12 : 14, 2.6)} 好感 ${n}</span>`;
// V06（2026-11-13）：接資料庫時，給分／回信／回覆送出中按鈕先鎖住，避免重複點
const maidBusy = () => !!(LIVE && LIVE.maidBusy);
const busyAttr = () => maidBusy() ? ' disabled aria-busy="true"' : '';
const okMark = ok => ok ? `<b style="color:var(--green-deep)">✓</b>` : `<b style="color:var(--danger, #C62828)">✗</b>`;
const maidTestTools = () => LIVE ? '' : card(`<b>來賓動作</b><div class="cap soft">本機模式：只存在這個瀏覽器。接資料庫時，會由學院 App、店鋪管理帳號產生這些資料。</div><div class="row g8 wrap">
  <button class="cbtn ghost" id="mt-checkout"${act('maidTest', 'checkout')}>300 指名我的來賓結帳</button>
  <button class="cbtn ghost" id="mt-letter"${act('maidTest', '信紙')}>收到信紙</button>
  <button class="cbtn ghost" id="mt-confess"${act('maidTest', '告白信紙')}>收到告白信紙</button>
  <button class="cbtn ghost" id="mt-msg"${act('maidTest', 'message')}>收到付費訊息</button></div>`, 'maid-test');

// 我的班表只讀可見的已公布班次，不以「可上班」申請代替班表。
// 同時段若有補排，自己的有效班優先於舊請假或未到紀錄，再優先於其他人的班。
const MS_MARKS = {
  other:     ['排', '有班，未排我', 'gray', 0],
  leave:     ['假', '已請假', 'gray', 1],
  noShow:    ['缺', '曠班', 'red', 2],
  selected:  ['選', '已選上', 'green', 3],
  confirmed: ['確', '已確認出勤', 'blue', 4],
  checkedIn: ['到', '已報到', 'blue', 5],
  done:      ['完', '已下班', 'blue', 6],
  late:      ['遲', '遲到', 'orange', 7]
};
const msCalendarDay = ms => new Date(ms + 8 * 3600000).toISOString().slice(0, 10);
// 只依目前時間推算畫面標示，保留班表狀態與原始打卡時間，不寫入信用分或排班資料。
function msAttendance(x, now) {
  if (!['已排班', '已確認出勤', '已報到', '已下班', '未到'].includes(x.status) || !PERIODS.includes(x.period)) return null;
  const start = Date.parse(x.day + 'T00:00:00+08:00') + PERIOD_MIN[x.period][0] * 60000;
  if (Number.isFinite(x.checkInAt)) {
    if (x.checkInAt > start + 5 * 60000) return 'late';
    return x.status === '已下班' || Number.isFinite(x.checkOutAt) ? 'done' : 'checkedIn';
  }
  if (x.status === '未到' || (['已排班', '已確認出勤'].includes(x.status) && now >= start + 30 * 60000)) return 'noShow';
  return null;
}
function msCalendarMarks(shifts, maidID, month, now = nowMs()) {
  const marks = new Map();
  const mine = { '已排班': 'selected', '已確認出勤': 'confirmed', '已報到': 'checkedIn', '已下班': 'done', '未到': 'noShow', '請假': 'leave' };
  for (const x of shifts) {
    if (!x.day.startsWith(month + '-') || !PERIODS.includes(x.period) || !Object.prototype.hasOwnProperty.call(mine, x.status)) continue;
    if (x.maidID !== maidID && !SHIFT_ACTIVE.includes(x.status)) continue;
    const kind = x.maidID !== maidID ? 'other' : msAttendance(x, now) ?? mine[x.status];
    const key = x.day + '|' + x.period, old = marks.get(key);
    if (!old || MS_MARKS[kind][3] > MS_MARKS[old][3]) marks.set(key, kind);
  }
  return marks;
}
function msCalendarCell(day, todayKey, marks) {
  const chips = PERIODS.map(period => {
    const kind = marks.get(day + '|' + period);
    if (!kind) return '';
    const [symbol, label, tone] = MS_MARKS[kind];
    return `<span class="ms-chip ms-${tone}" role="img" aria-label="${period}，${label}">${period[0]}${symbol}</span>`;
  }).join('');
  return `<div class="ms-day${day === todayKey ? ' today' : ''}" data-day="${day}"><b>${+day.slice(8)}</b>${chips}</div>`;
}
function msCalendarLegend() {
  return '<div class="ms-legend">' + Object.values(MS_MARKS).filter(mark => !LIVE || mark !== MS_MARKS.other).map(([symbol, label, tone]) =>
    `<span class="ms-chip ms-${tone}">${symbol} ${label}</span>`).join('') + '</div>'
    + '<div class="cap soft" style="margin-top:6px">開班逾 5 分鐘報到算遲到。開班滿 30 分鐘仍未報到算曠班，補報到後顯示遲到。</div>';
}

/** M01 首頁：上班前要知道的事一頁看完 */
function viewMsHome() {
  const m = myMaid(), u = U.user, now = nowMs(), t = today();
  if (!m) return { title: '我的首頁', cls: 'narrowcol', html: maidDutyBanner() + card(`<div class="sub soft">讀取中…</div>`) }; // 資料還沒抓到（首次登入）先顯示讀取中，抓到會自動重畫
  const todays = myShifts(m.id).filter(x => x.day === t && SHIFT_ACTIVE.includes(x.status));
  const pend = pendingRatings(m.id), lets = pendingLetters(m.id), unread = myMessages(m.id).filter(x => !x.read);
  const maidLoading = LIVE && !S.liveMaid && LIVE.link !== false;
  let html = `<div class="row" style="gap:14px">${avatar({ colorHex: m.colorHex, initial: (coser(u.coserID)?.initial ?? m.name[0]) }, 54)}<div class="grow"><div class="t-big">${esc(m.name.replace(/（.*）/, ''))}</div><div class="sub bold soft">學號 ${esc(msProfile(m.id).studentNo ?? '—')}</div></div></div>`;
  // 打卡卡：今天的班＋打卡狀態（女僕碼 QR 打卡已於 2026-12-08 廢除，改姓名＋生日打卡，首頁不再顯示 QR）
  const shiftRow = x => {
    const state = x.checkOutAt ? '已下班' : x.checkInAt ? `已報到 ${clockText(x.checkInAt)}` : '尚未報到';
    return `<div class="row" id="today-shift-${esc(x.id)}"><b class="grow">${x.period} ${periodTime(x.period)}</b><span class="cap soft">${esc(state)}</span>${statusPill(x.status)}</div>`;
  };
  html += card(stitle('今日打卡') + (todays.length ? todays.map(shiftRow).join('') : `<div class="sub soft">今天沒有班</div>`), 'maid-checkin-card');
  if (LIVE && !S.liveMaid && (LIVE.link === false || (!LIVE.maidLoading && LIVE.maidAt))) {
    html += card('<div class="sub">暫時無法讀取個人待辦，請按下方「重新整理」再試。</div>');
  } else if (maidLoading) html += card(`<div class="row g8" id="maid-loading">${icon('history', 18)}<span class="sub soft">讀取待辦中…</span></div>`);
  // 店內到期座位回到待辦，其他互動仍只顯示本人。
  const todos = LIVE ? (LMx()?.todos || {}) : localMaidTodos(m.id);
  const todoCard = (id, title, ic, rows) => rows.length ? card(stitle(title, rows.length) + rows.join(HR), id) : '';
  html += todoCard('todo-shop', '店內', 'armchair', (todos.seats || []).map(x => `<div class="row" id="todo-seat-${esc(x.seatRecordID)}"><span style="color:var(--orange-deep)">${icon('armchair', 18)}</span><span class="grow stack" style="gap:1px;text-align:left"><b>座位 ${esc(x.seat)} 即將到期</b><span class="cap soft">${esc(x.name)}${contactBadge(x.memberCode)}・剩 ${x.minsLeft} 分鐘，請準備結帳</span></span></div>`));
  if (maidDutyBlocked() && (todos.services || []).some(x => x.kind === 'basic' || isPrintTodo(x) || (x.kind === 'addon' && seatAddonCancelTarget(null, x.id)))) html += maidDutyBanner();
  html += todoCard('todo-services', '互動', 'sparkles', (todos.services || []).map(x => {
    const lbl = `${esc(svcShownLabel(x))}${x.qty > 1 ? ` ×${x.qty}` : ''}`, sub = `${esc(x.name)}${contactBadge(x.memberCode)}${x.seat ? `・座位 ${esc(x.seat)}` : ''}・${esc(timeText(Date.parse(x.at) || now))}${svcOrdinalText(x) ? `・${esc(svcOrdinalText(x))}` : ''}`;
    // 品項名稱可點（2026-12-10 Yume 指示）：比照訊息與書信頁暱稱的 gname 樣式，點了開來賓資訊小卡；
    // 事件派發取最內層 data-a，點名稱不會觸發整列的「完成」；沒有會員編號（未綁定）就不包可點。
    const lblHtml = x.memberCode ? `<span class="gname"${act('openGuestInfo', x.memberCode, x.id)}>${lbl}</span>` : lbl;
    if (x.kind === 'interact' || x.kind === 'basic') return `<button class="row" style="width:100%;min-height:48px" id="todo-svc-${esc(x.id)}"${act(x.kind === 'basic' ? 'maidBasicDone' : 'maidInteractDone', x.id)}><span style="color:var(--pink-deep)">${icon('sparkles', 18)}</span><span class="grow stack" style="gap:1px;text-align:left"><b>${lblHtml}</b><span class="cap soft">${sub}</span></span><span class="cbtn">完成</span></button>` + (x.kind === 'basic' && LIVE && cancellationTarget('basic', x.id) ? `<div class="row" style="justify-content:flex-end"><button class="cbtn ghost" id="todo-svc-cancel-${esc(x.id)}"${act('maidBasicCancel', x.id)}>取消這筆登記</button></div>` : '');
    if (LIVE && x.kind === 'addon') return `<button class="row" style="width:100%;min-height:48px" id="todo-svc-${esc(x.id)}"${addonDoneAction(x, 'maidAddonDone', x.id)}${LIVE.maidBusy ? ' disabled' : ''}><span style="color:var(--pink-deep)">${icon('sparkles', 18)}</span><span class="grow stack" style="gap:1px;text-align:left"><b>${lblHtml}</b><span class="cap soft">${sub}</span></span><span class="cbtn">完成</span></button>` + addonCancelButton(x);
    // 線上實體拍立得：走既有 printTodoHTML（「完成」→進寄存配保管號），不要落到下方無按鈕的一般列
    if (LIVE && isPrintTodo(x)) return printTodoHTML(x, (x.seat ? `<span class="seat-badge">${esc(x.seat)}</span>` : '') + lblHtml);
    // 線上拍立得（2026-12-11 修復・終審 F-X3）：女僕主動把照片傳給客人，不用客人先傳訊息；一張一則，交付成立就核銷這一張
    if (LIVE && x.kind === 'item' && x.label === ONLINE_CHEKI_LABEL) return `<div class="row" id="todo-svc-${esc(x.id)}"><span style="color:var(--pink-deep)">${icon('sparkles', 18)}</span><span class="grow stack" style="gap:1px;text-align:left"><b>${lblHtml}</b><span class="cap soft">${sub}</span></span><button class="cbtn" id="todo-cheki-${esc(x.id)}"${act('openChekiDeliver', x.id)}${busyAttr()}>交付照片</button></div>`;
    return `<div class="row" id="todo-svc-${esc(x.id)}"><span style="color:var(--pink-deep)">${icon('sparkles', 18)}</span><span class="grow stack" style="gap:1px;text-align:left"><b>${lblHtml}</b><span class="cap soft">${sub}</span></span></div>`;
  }));
  // 離店未補做（2026-12-11 裁示第 2 項）：客人已買單離店、我還沒做完的服務（後端 overview.todos.unfinished）
  if (LIVE && (todos.unfinished || []).length) html += todoCard('todo-unfinished', '未補做', 'sparkles', (todos.unfinished || []).map(x => {
    const lbl = `${esc(x.label)}${x.qty > 1 ? ` ×${x.qty}` : ''}`, sub = `${esc(x.name)}${contactBadge(x.memberCode)}${x.seat ? `・座位 ${esc(x.seat)}` : ''}・${esc(timeText(Date.parse(x.checkedOutAt) || now))} 結帳`;
    return `<button class="row" style="width:100%;min-height:48px" id="todo-unf-${esc(x.id)}"${addonDoneAction(x, 'maidUnfinishedDone', x.kind, x.id)}><span style="color:var(--pink-deep)">${icon('sparkles', 18)}</span><span class="grow stack" style="gap:1px;text-align:left"><b>${lbl}</b><span class="cap soft">${sub}</span></span><span class="cbtn">完成</span></button>`;
  }));
  // 待給分（2027-01-01 Yume 指示：併入待辦事項，跟其他待辦同一列，不再放待辦下方）
  if (!maidLoading) html += todoCard('todo-rate', '待給分', 'heart', pend.map(v => `<button class="row" style="width:100%;min-height:48px" id="todo-rate-${esc(v.id)}"${act('maidRateOpen', v.id)}><span style="color:var(--pink-deep)">${icon('heart', 18)}</span><span class="grow stack" style="gap:1px;text-align:left"><b>給分・${esc(guestName(v.memberID))}${contactBadge(v.memberID)}</b><span class="cap soft">${esc(dayText(v.day))} ${esc(clockText(v.closedAt))} 結帳・${esc(money(v.total))}</span></span><span class="cbtn">給分</span></button>`));
  const replies = lets.filter(l => l.status === '待回信');
  html += todoCard('todo-letters-card', '書信', 'mail', [
    ...lets.filter(l => l.status === '待寫信').map(l => `<button class="row g8" style="width:100%;min-height:52px;text-align:left"${act('openMaidLetter', l.id)}><span style="color:var(--pink-deep)">${icon('mail', 20)}</span><span class="stack grow" style="gap:2px;min-width:0"><b>待寫信・${esc(l.name || guestName(l.memberID))}${contactBadge(l.memberID)}</b><span class="cap num soft">會員 ${esc(l.memberID)}</span></span>${icon('chevron-right', 16, 3)}</button>`),
    ...(replies.length ? [`<button class="row" style="width:100%;min-height:48px" id="todo-letters"${act('jump', 'mMsg')}><span style="color:var(--pink-deep)">${icon('mail', 18)}</span><b class="grow" style="text-align:left">待回信 ${replies.length} 封（書信一定要回）</b>${icon('chevron-right', 16, 3)}</button>`] : []),
    ...(unread.length ? [`<button class="row" style="width:100%;min-height:48px" id="todo-messages"${act('maidMsgTabJump')}><span style="color:var(--ink-soft)">${icon('message-square-text', 18)}</span><b class="grow" style="text-align:left">付費訊息未讀 ${unread.length} 則（可以不回）</b>${icon('chevron-right', 16, 3)}</button>`] : [])
  ]);
  if ((!LIVE || LMx()) && !maidLoading && !todos.services?.length && !todos.unfinished?.length && !pend.length && !lets.length && !unread.length) html += card(`<div class="row g8" id="todo-empty">${icon('circle-check', 18)}<span class="sub soft">目前沒有待辦</span></div>`);
  html += maidTestTools();
  if (LIVE) html += `<div class="cap soft" style="text-align:center">${LIVE.maidAt ? `${clockText(LIVE.maidAt)} 更新・` : ''}${link('重新整理', 'maidRefresh')}</div>`;
  return { title: '待辦事項', html, cls: 'narrowcol' };
}

/** 本機模式的待辦組裝（連動版由後端 overview.todos 提供）：店內＝使用中座位 30 分鐘內到期；互動＝今天指名我的座位加購 */
function localMaidTodos(maidID) {
  const now = nowMs(), t = today();
  const addonLabel = a => a.name || (SHOP_KINDS.find(x => x[0] === a.kind) || GUEST_ADDON_KINDS.find(x => x[0] === a.kind) || [, a.kind])[1];
  const seats = Object.values(seatBoard().sessions).filter(ss => ss.endsAt - now <= 30 * 60000 && ss.endsAt > now)
    .map(ss => ({ seatRecordID: ss.id, seat: ss.seatID, memberCode: ss.memberID || '', name: ss.memberID ? guestName(ss.memberID) : '未綁定會員', endsAt: new Date(ss.endsAt).toISOString(), minsLeft: Math.max(0, Math.round((ss.endsAt - now) / 60000)) }))
    .sort((a, b) => a.minsLeft - b.minsLeft);
  const services = [];
  for (const ss of Object.values(seatBoard().sessions)) for (const a of ss.addOns || []) if (a.maidID === maidID) services.push({ id: `${ss.id}-${a.itemID || a.kind}`, kind: a.kind, label: `${addonLabel(a)}（座位 ${ss.seatID}）`, memberCode: ss.memberID || '', name: ss.memberID ? guestName(ss.memberID) : '未綁定會員', at: new Date(ss.startedAt).toISOString() });
  for (const r of seatBoard().history.filter(r => dayKey(new Date(r.closedAt)) === t)) for (const a of r.addOns || []) if (a.maidID === maidID && ['mealRitual'].includes(a.kind)) services.push({ id: `${r.id}-${a.itemID || a.kind}`, kind: a.kind, label: `${addonLabel(a)}（座位 ${r.seatID}）`, memberCode: r.memberID || '', name: r.memberID ? guestName(r.memberID) : '未綁定會員', at: new Date(r.closedAt).toISOString() });
  return { seats, services };
}

/** 抽成頁（2026-12-05 改版）：本月抽成總額＋場地費／基本拍立得／每項特殊服務（數量＋抽成額）；點入看細項、可切月份 */
// 空月份也顯示目前比例。已有明細時沿用該組實際分潤，不重算任何金額。
function sharePercentText(group) {
  const kind = group.kind === '線上實體拍立得' ? '線上拍立得' : group.kind;
  const rate = group.gross ? group.rate : SHARE[kind] ?? group.rate;
  return Number.isFinite(rate) ? `${Math.round(rate * 100)}%` : '';
}
function viewMsCommission() {
  const m = myMaid(), thisMonth = today().slice(0, 7), mk = U.maidCommMonth || thisMonth;
  const inc = maidIncome(m.id, mk);
  // 2026-12-10 修復（審查 M-04／X-04）：分組照明細動態列（前兩組固定是場地費、基本拍立得），比例用後端回的數字算
  const g = k => inc.groups.find(x => x.kind === k);
  const special = inc.groups.slice(2);
  const pct = x => sharePercentText(x) ? `・抽成 ${sharePercentText(x)}` : '';
  const row = (id, title, sub, share) => `<button class="row" style="width:100%;min-height:56px;text-align:left" id="${id}"${act('pushMaidComm', title)}><span class="grow stack" style="gap:2px"><b>${esc(title)}</b><span class="cap soft">${esc(sub)}</span></span><b class="num" style="font-size:17px">${esc(money(share))}</b>${icon('chevron-right', 16, 3)}</button>`;
  const [y, mo] = mk.split('-').map(Number);
  let html = `<div class="row"><button class="icon-btn" id="comm-prev"${act('maidCommMonth', -1)} aria-label="上個月">${icon('chevron-left', 20, 3)}</button><b class="grow" style="text-align:center;font-size:17px">${y}年${mo}月</b><button class="icon-btn" id="comm-next"${act('maidCommMonth', 1)} aria-label="下個月">${icon('chevron-right', 20, 3)}</button></div>`;
  if (inc.loading) html += card(`<div class="sub soft" id="comm-loading">${y}年${mo}月的資料讀取中…</div>`);
  else if (inc.error) html += card(`<div class="sub bold" style="color:var(--danger)" id="comm-error">${y}年${mo}月的資料讀取失敗：${esc(inc.error)}</div>` + btn('再試一次', 'maidCommRetry', null, { kind: 'secondary', ic: 'history' }));
  else {
    html += card(`<div class="stack center" style="gap:2px"><span class="cap soft">${mk === thisMonth ? '本月抽成' : `${y}年${mo}月抽成`}</span><b style="font-size:32px" id="comm-total">${esc(money(inc.total))}</b></div>`);
    html += card(stitle('抽成明細')
      + row('comm-venue', '場地費', VENUE_GUIDE, g('入場費').share)
      + HR + row('comm-cheki', '基本拍立得', `${g('拍立得').qty} 張${pct(g('拍立得'))}`, g('拍立得').share)
      + special.map(x => HR + row(`comm-${esc(x.kind)}`, x.title, `${x.qty} 件${pct(x)}`, x.share)).join(''), 'p12');
  }
  html += `<div class="cap soft">${SHARE_GUIDE}點任一項看每一筆細項。</div>`;
  return { title: '抽成', html, cls: 'narrowcol' };
}

/** 抽成細項：某一類這個月的每一筆 */
function viewMsCommissionDetail(kind) {
  const m = myMaid(), mk = U.maidCommMonth || today().slice(0, 7);
  const inc = maidIncome(m.id, mk);
  if (inc.loading || inc.error) return { title: `${kind}細項`, html: card(`<div class="sub ${inc.error ? 'bold' : 'soft'}"${inc.error ? ' style="color:var(--danger)"' : ''}>${inc.error ? `這個月的資料讀取失敗：${esc(inc.error)}` : '這個月的資料讀取中…'}</div>`), cls: 'narrowcol' };
  const lines = inc.groups.find(x => x.title === kind)?.lines || []; // 跟抽成頁同一份分組（審查 M-04）
  const total = lines.reduce((n, l) => n + l.share, 0);
  let html = card(`<div class="row"><b class="grow">${esc(kind)}</b><span class="cap soft">${lines.length} 筆</span><b class="num" style="font-size:17px">${esc(money(total))}</b></div>`);
  html += card(lines.length ? lines.map(l => `<div class="row"><span class="grow stack" style="gap:1px"><b class="sub">${esc(l.note || '')}${contactBadge(l.memberCode, l.contactReported)}</b><span class="cap soft">${esc(timeText(l.at))}</span></span><span class="stack" style="gap:1px;text-align:right"><b class="num">${esc(money(l.gross))}</b><span class="cap soft">抽成 ${esc(money(l.share))}</span></span></div>`).join(HR) : empty('inbox', '這個月還沒有這一類的紀錄'));
  return { title: `${kind}細項`, html, cls: 'narrowcol' };
}

/** M02 排班：填空閒、看班表、確認出席（女僕端不顯示信用分） */
function viewMsSchedule() {
  const m = myMaid(), now = nowMs(), t = scheduleToday(now), mk = fillMonth(now), tab = U.maidSchedTab || 'mine';
  const filled = schedule().availability.filter(a => personalScheduleRow(a, m) && a.day.startsWith(mk + '-')).length;
  let html = `<div class="seg" role="tablist"><button class="${tab === 'fill' ? 'on' : ''}" id="ms-tab-fill"${act('maidSchedTab', 'fill')}>填空閒</button><button class="${tab === 'mine' ? 'on' : ''}" id="ms-tab-mine"${act('maidSchedTab', 'mine')}>我的班表</button></div>`;
  if (tab === 'mine') html += scheduleHistoryButton(t);
  if (tab === 'fill') {
    html += card(`<b>${monthLabel(mk)} 可以上班的時間</b><div class="cap soft">每月 25 號前填下個月的空閒時段（早班 ${periodTime('早班')}、中班 ${periodTime('中班')}、晚班 ${periodTime('晚班')}）；30 號前系統依銷售表現排好班表。</div>`
      + `<button class="row" id="open-avail" style="width:100%;padding:12px;border-radius:12px;background:var(--pink-pale);min-height:56px"${act('openAvail')}><span style="color:var(--pink-deep);display:flex">${icon('calendar', 22)}</span><span class="grow stack" style="gap:2px;text-align:left"><b>${deadlineText(mk)} 前送出</b><span class="cap soft">${filled ? `已填 ${filled} 個時段，可以再改` : '還沒填'}</span></span>${icon('chevron-right', 18, 3)}</button>`
      + `<div class="maid-warn" id="maid-sched-warn">${icon('info', 16)}<span>缺班會影響排班</span></div>`);
  } else {
    const todayKey = msCalendarDay(now), ym = U.maidSchedMonth || todayKey.slice(0, 7);
    const mine = myShifts(m.id).filter(x => personalScheduleRow(x, m));
    const marks = msCalendarMarks(mine, m.id, ym, now);
    const [y, mo] = ym.split('-').map(Number), startW = new Date(Date.UTC(y, mo - 1, 1)).getUTCDay();
    let cells = WD_SHORT.map(w => `<span class="wd">${w}</span>`).join('') + '<span></span>'.repeat(startW);
    for (const day of monthDays(ym)) cells += msCalendarCell(day, todayKey, marks);
    const attendance = mine.map(x => msAttendance(x, now));
    const noShowN = attendance.filter(mark => mark === 'noShow').length;
    const lateN = attendance.filter(mark => mark === 'late').length;
    if (noShowN || lateN) html += `<div class="row g8 wrap" id="ms-attendance">${noShowN ? `<span class="pill" style="background:var(--danger-pale, #FDE4E4);color:var(--danger, #C62828)">曠班 ${noShowN}</span>` : ''}${lateN ? `<span class="pill" style="background:var(--orange-pale);color:var(--orange-deep)">遲到 ${lateN}</span>` : ''}</div>`;
    html += `<div class="cal card p10 ms-cal"><div class="cal-h"><button class="icon-btn"${act('maidSchedMonth', -1)} aria-label="上個月">${icon('chevron-left', 20, 3)}</button><span>${y}年${mo}月</span><button class="icon-btn"${act('maidSchedMonth', 1)} aria-label="下個月">${icon('chevron-right', 20, 3)}</button></div><div class="cal-g">${cells}</div>${msCalendarLegend()}</div>`;
    const list = mine.filter(x => x.day >= t && ['已排班', '已確認出勤', '已報到', '請假'].includes(x.status)).slice(0, 8);
    const actions = x => {
      const st = shiftStart(x.day, x.period), en = shiftEnd(x.day, x.period), b = [];
      if (x.status === '已排班' && now < en) b.push(`<button class="cbtn green" id="shift-confirm-${esc(x.id)}"${act('shiftConfirmAsk', x.id, '確認出勤')}>確認出勤</button>`);
      /* 打卡（報到／下班）不在個人帳號做（2026-12-09 Yume 定案）：一律在店家 iPad 座位表點名＋輸生日；後端也擋。這裡只顯示狀態 */
      return b.length ? `<div class="row g8 wrap" style="justify-content:flex-end">${b.join('')}</div>` : '';
    };
    const mates = x => slotMembers(x.day, x.period, false).filter(y => y.maidID !== m.id).map(y => y.maidName);
    html += card(stitle('接下來的班', list.length) + (list.length ? list.map(x => `<div class="stack g8" id="my-shift-${esc(x.id)}"><div class="row"><div class="grow stack" style="gap:2px"><b>${esc(dayText(x.day))}</b><span class="cap soft">${x.period} ${periodTime(x.period)}${mates(x).length ? `・同班：${esc(mates(x).join('、'))}` : ''}</span></div>${statusPill(x.status)}</div>${actions(x)}</div>`).join(HR) : empty('calendar', '還沒有排到班'))
      + `<div class="maid-warn">${icon('info', 16)}<span>缺班會影響排班</span></div><div class="cap soft">臨時有事：請先到 LINE 群找代班。</div>`);
  }
  return { title: '排班', html, cls: 'narrowcol' };
}

/** M03 我的來賓 */
function viewMsGuests() {
  const m = myMaid(), list = myGuests(m.id, U.maidGuestSearch);
  let html = `<div class="search">${icon('search', 18)}${inp('maidGuestSearch', { ph: '搜尋來賓（暱稱或會員編號）' })}</div>`;
  const groups = guestGroupsOf();
  html += card(`<button class="row" style="width:100%;min-height:52px" id="open-interact-settings"${act('pushMaidInteract')}><span style="color:var(--pink)">${icon('heart', 20)}</span><span class="grow stack" style="gap:2px;text-align:left"><b>互動設定</b></span>${icon('chevron-right', 18, 3)}</button>`, 'p8');
  html += card(`<div class="row"><b class="grow">來賓分組</b><button class="cbtn ghost" id="open-guest-groups"${act('openGuestGroups')}>管理分組</button></div>`
    + (groups.length ? `<div class="row g8 wrap">${groups.map(g => `<span class="pill" style="background:${g.color}2b;color:var(--ink)"><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${g.color};margin-right:5px"></i>${esc(g.name)}・${list.filter(x => x.groupId === g.id).length}</span>`).join('')}</div>`
      : ''));
  // 2026-12-07 改版（與原生端同步）：清單列只留來賓名、釘選與分組標籤；累積消費／最近來店／拍立得・特殊互動統計移到來賓詳情
  const guestRow = g => { const grp = g.groupId ? guestGroupById(g.groupId) : null; return `<button class="row guest-row" style="width:100%;min-height:64px;text-align:left" id="guest-${esc(g.memberID)}"${act('pushMaidGuest', g.memberID)}><span class="grow stack" style="gap:3px"><span class="row g8"><b style="font-size:16px">${esc(g.name)}${contactBadge(g.memberID)}</b>${g.pinned ? `<span style="color:var(--pink-deep);display:flex">${icon('pin', 14, 2.4)}</span>` : ''}</span>${grp ? `<span class="row g8 wrap cap"><span class="pill" style="background:${grp.color}2b;color:var(--ink)"><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${grp.color};margin-right:5px"></i>${esc(grp.name)}</span></span>` : ''}</span>${icon('chevron-right', 16, 3)}</button>`; };
  if (!list.length) html += card(empty('user-round', U.maidGuestSearch ? '找不到符合的來賓' : '還沒有跟你互動過的來賓'));
  for (const [zk, zt] of GUEST_ZONES) {
    const rows = list.filter(g => g.zone === zk);
    // 2026-12-11 修復（第二輪 R2-M1）：同一區的來賓列之間不放分隔線（原生端已經拿掉了，這裡比照）
    if (rows.length) html += card(stitle(zt, rows.length) + rows.map(guestRow).join(''), `zone-${zk}`);
  }
  html += `<div class="cap soft">好感度是「這位來賓 × 你」獨立計算。來賓看不到分數。三區照互動自動分（特殊互動 ≥5 次＝優質、≥1 次＝中間、其餘＝基本拍立得），在來賓詳情可以手動移區，手動優先。分組和釘選也是你自己的整理方式，只有你看得到。</div>`;
  return { title: '我的來賓', html, cls: 'narrowcol' };
}

/** 待辦、下班評分與來賓詳情共用。由後端逐筆判定初見，總分為 0 也可能有紀錄。 */
function ratingChoices(v, sheet = false) {
  if (LIVE && typeof v.firstTime !== 'boolean') {
    return `<div class="sub soft">還沒取得給分範圍，請先${link('重新整理', 'maidRefresh')}。</div>`;
  }
  if (v.firstTime === true) {
    const prefix = sheet ? 'rate-sheet' : 'rate';
    return `<div class="stack g8"><b>初見・第一次給分（0–20 分）</b>
      <div class="sub soft">這次選的分數就是起始分。選 0 分也算完成初見評分，之後每次只能加 0–3 分。</div>
      <div class="first-rate-grid" style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px">${Array.from({ length: 20 }, (_, i) => {
        const p = i + 1;
        return `<button class="cbtn ghost" style="--b:var(--pink-deep);min-height:48px;padding:0;font-size:17px" id="${prefix}-${p}" aria-label="初見 ${p} 分"${act('maidFirstRate', v.id, p)}${busyAttr()}>${p}</button>`;
      }).join('')}</div>
      <button class="btn secondary rate-skip" id="${prefix}-0"${act('maidFirstRate', v.id, 0)}${busyAttr()}>暫不給分（0 分）</button></div>`;
  }
  if (sheet) return `<div class="rate-grid">${RATE_OPTIONS.map(p => `<button class="btn primary" id="rate-sheet-${p}"${act('maidRate', v.id, p)}${busyAttr()}><span>+${p}</span></button>`).join('')}</div>`
    + `<button class="btn secondary rate-skip" id="rate-sheet-0"${act('maidRate', v.id, 0)}${busyAttr()}><span>暫不給分</span></button>`;
  return `<div class="row g8 wrap">${RATE_OPTIONS.map(p => `<button class="cbtn rate-btn" id="rate-${p}"${act('maidRate', v.id, p)}${busyAttr()}>+${p} 給分</button>`).join('')}<button class="cbtn ghost" id="rate-0"${act('maidRate', v.id, 0)}${busyAttr()}>暫不給分</button></div>`;
}

/** M04 來賓詳情・給分 */
function viewMsGuestDetail(memberID) {
  const m = myMaid(), st = bondState(m.id, memberID), pend = pendingRatings(m.id).filter(v => v.memberID === memberID);
  const hist = LIVE ? (liveG(memberID)?.history || []).map(h => ({ kind: h.kind, points: h.points, at: isoMs(h.at) })).slice(0, 8) : MS().ratings.filter(r => r.maidID === m.id && r.memberID === memberID).sort((a, b) => b.at - a.at).slice(0, 8);
  const tc = guestTierCounts(m.id, memberID);
  let html = card(`<div class="row"><span class="grow stack" style="gap:2px"><b style="font-size:20px">${esc(guestName(memberID))}${contactBadge(memberID)}</b><span class="cap soft">#${esc(memberNoText(memberID))}</span></span>${heartPill(st.score)}</div><div class="cap" style="color:var(--pink-deep)"><b>拍立得 ${tc.cheki} 張・特殊互動 ${tc.special} 次</b></div>`
    + (st.next ? `<div class="gate" id="gate"><b class="sub">下一階段雙閘門</b>
      <div class="row"><span class="grow">累積消費 ${esc(money(st.spend))}／門檻 ${st.next.spend == null ? '不公開' : esc(money(st.next.spend))}</span>${okMark(st.spendOk)}</div>
      <div class="row"><span class="grow">我的給分 ${st.score}／需要 ${st.next.score}</span>${okMark(st.scoreOk)}</div></div>` : '<div class="cap soft">已經到最高階段。</div>'));
  const mk = guestMarkOf(memberID), groups = guestGroupsOf();
  if (savingGuestGroup(memberID)) html += '<div role="status" class="cap soft">分組儲存中…</div>';
  html += card(`<b>整理（只有你看得到）</b>`
    + `<div class="row g8 wrap"><button class="cbtn ${mk.pinned ? '' : 'ghost'}" id="guest-pin"${act('maidGuestPin', memberID)}${busyAttr()}>${icon('pin', 15, 2.4)}<span>${mk.pinned ? '已釘選・取消釘選' : '釘選這位來賓'}</span></button></div>`
    + `<div class="cap soft">分組（點一下就換，實心的是現在的組）：</div><div class="row g8 wrap"><button class="cbtn ${!mk.groupId ? '' : 'ghost'}"${act('maidGuestGroup', memberID, '')}${busyAttr()}>未分組</button>${groups.map(g => `<button class="cbtn ${mk.groupId === g.id ? '' : 'ghost'}"${act('maidGuestGroup', memberID, g.id)}${busyAttr()}><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${g.color};margin-right:5px"></i><span>${esc(g.name)}</span></button>`).join('')}<button class="cbtn ghost"${act('openGuestGroups')}>管理分組</button></div>`
   );
  { const zk = guestZoneKey(m.id, memberID), zname = GUEST_ZONES.find(z => z[0] === zk)?.[1] || '';
    html += card(`<b>分區（現在：${esc(zname)}${guestMarkOf(memberID).zone ? '・手動' : '・自動'}）</b>`
      + `<div class="row g8 wrap">${GUEST_ZONES.map(([z, zn]) => `<button class="cbtn ${zk === z ? '' : 'ghost'}"${act('maidGuestZone', memberID, z)}${busyAttr()}>${esc(zn)}</button>`).join('')}<button class="cbtn ghost"${act('maidGuestZone', memberID, '')}${busyAttr()}>回到自動分區</button></div>`
      + `<div class="cap soft">手動移區後以你的指定為準，不再自動變動；「回到自動分區」會照互動量重新分。</div>`);
  }
  if (pend.length) {
    const v = pend[0];
    html += card(`<b>這次來店還沒給分</b><div class="cap soft">${esc(dayText(v.day))}・結帳 ${esc(money(v.total))}</div>${ratingChoices(v)}${maidBusy() ? '<div class="cap soft busy-note">送出中…</div>' : ''}<div class="cap soft">給不給、給多少由你決定。</div>`, 'rate-card');
  }
  html += card(stitle('下一階段解鎖內容') + (st.next ? `<div class="row g8"><span class="pill" style="background:var(--pink-pale);color:var(--pink-deep)">好感 ${st.next.score}</span><b>${esc(st.next.unlock)}</b></div>` : empty('circle-check', '全部解鎖了'))
    + (st.reached ? `<div class="cap soft">目前已解鎖：${esc(bondLevels().filter(l => l.score <= st.reached.score).map(l => l.unlock).join('、'))}</div>` : '<div class="cap soft">還沒解鎖任何內容。</div>'));
  html += card(`<button class="row" style="width:100%;min-height:52px" id="open-toggles"${act('pushMaidToggles', memberID)}><span style="color:var(--pink)">${icon('heart', 20)}</span><b class="grow" style="text-align:left">對 ${esc(guestName(memberID))}${contactBadge(memberID)} 的互動菜單</b>${icon('chevron-right', 18, 3)}</button>`, 'p8');
  html += card(stitle('給分紀錄') + (hist.length ? hist.map(r => `<div class="row cap"><span class="grow soft">${esc(timeText(r.at))}・${esc(r.kind)}</span><b style="color:${r.kind === '舉報歸零' ? 'var(--danger, #C62828)' : 'var(--ink)'}">${r.kind === '給分' ? `+${r.points}` : r.kind === '舉報歸零' ? '歸零' : '—'}</b></div>`).join('') : empty('heart', '還沒有給分紀錄')));
  // 消費紀錄（2026-12-07 改版，與原生端同步）：後端 overview 的 spendDays 逐日分組；示範模式沒有這份資料就顯示空狀態
  { const sd = LIVE ? (liveG(memberID)?.spendDays || []) : [];
    html += card(stitle('消費紀錄') + (sd.length ? sd.map(d => `<div class="row"><b class="grow">${esc(dayText(d.day))}</b><b class="num">${esc(money(d.total))}</b></div>` + (d.lines || []).map(l => `<div class="row cap"><span class="grow soft">${esc(l.label)}</span><span class="soft">${esc(money(l.amount))}</span></div>`).join('')).join(HR) : empty('coins', '還沒有消費紀錄'))); }
  html += `<button class="btn secondary report-btn" id="report-private" style="--b:var(--danger, #C62828)"${act('maidReport', memberID)}>${icon('triangle-alert', 20, 2.6)}<span>舉報私下聯繫</span></button>`;
  return { title: '來賓詳情・給分', html, cls: 'narrowcol' };
}

/** M05 互動菜單開關（個案開關，三段閘門第三段） */
function viewMsToggles(memberID) {
  const m = myMaid(), sc = bondScore(m.id, memberID);
  let html = `<div class="cap soft">${esc(guestName(memberID))}${contactBadge(memberID)} 目前好感 ${sc} 分。</div>`;
  for (const tier of interactMenuNow()) {
    html += card(`<div class="row"><b class="grow">${tier.tier}</b><span class="cap soft">好感 ${tier.level} 解鎖${sc >= tier.level ? '・已達資格' : '・還沒到'}</span></div>`
      + (tier.items.length ? tier.items.map(i => maidMenuHas(i.id)
        ? (() => { const on = interactOn(m.id, memberID, i.id); return `<button class="switch" role="switch" id="tg-${esc(i.id)}" aria-checked="${on}"${act('maidToggle', memberID, i.id)}><b class="sub">${esc(i.name)}</b><span class="knob"></span></button>`; })()
        : `<div class="row"><span class="grow soft">${esc(i.name)}（還沒放進你的清單）</span><span class="switch-off" aria-hidden="true"></span></div>`).join('') : `<div class="row"><span class="grow soft">這一階的公定互動清單還在定案中</span><span class="switch-off" aria-hidden="true"></span></div>`), 'tier-card');
  }
  html += card(`<button class="row" style="width:100%;min-height:52px" id="open-interact-settings"${act('pushMaidInteract')}><span style="color:var(--pink)">${icon('heart', 20)}</span><b class="grow" style="text-align:left">互動設定（每一階要提供哪些互動）</b>${icon('chevron-right', 18, 3)}</button>`, 'p8');
  html += `<div class="cap soft" id="toggle-note">放進你清單的項目，對好感夠的來賓預設是開的；在這裡關掉的，這位來賓只會看到剪影，分不出原因。</div>`;
  return { title: contactBadge(memberID) ? '互動菜單' : `對 ${guestName(memberID)} 的互動菜單`, html, cls: 'narrowcol' };
}

/** M05b 互動設定：每一階要提供哪些公定互動（女僕自己的清單，三段閘門第二段；下班後也能改） */
function viewMsInteractSettings(asSection = false) {
  let html = '';
  for (const tier of interactMenuNow()) {
    html += card(`<div class="row"><b class="grow">${tier.tier}</b><span class="cap soft">好感 ${tier.level} 解鎖</span></div>`
      + (tier.items.length ? tier.items.map(i => { const on = maidMenuHas(i.id); return `<button class="switch" role="switch" id="menu-${esc(i.id)}" aria-checked="${on}"${act('maidMenuToggle', i.id)}><span class="grow stack" style="gap:1px;text-align:left"><b class="sub">${esc(i.name)}</b><span class="cap soft">${i.price != null ? `公定價 ${money(i.price)}・` : ''}抽成 80%</span></span><span class="knob"></span></button>`; }).join('') : `<div class="row"><span class="grow soft">這一階的公定互動清單還在定案中，定案後會出現在這裡讓你選。</span></div>`), 'tier-card');
  }
  html += `<div class="cap soft">打勾的項目會放進你的互動清單；價格照店家公定價（唯讀），抽成照特殊互動 80% 計。</div>`;
  return { title: asSection ? '專屬服務' : '互動設定', html, cls: 'narrowcol' };
}

/** M06 訊息與書信 */
function viewMsMessages() {
  const m = myMaid(), tab = U.maidMsgTab || 'letters', letters = myLetters(m.id), msgs = myMessages(m.id);
  const unread = msgs.filter(x => !x.read).length, pend = letters.filter(l => l.status === '待回信'), waiting = pend.length + letters.filter(l => l.status === '待寫信').length;
  let html = `<div class="seg" role="tablist"><button class="${tab === 'messages' ? 'on' : ''}" id="mm-tab-messages"${act('maidMsgTab', 'messages')}>訊息${unread ? `<span class="n">${unread}</span>` : ''}</button><button class="${tab === 'letters' ? 'on' : ''}" id="mm-tab-letters"${act('maidMsgTab', 'letters')}>書信${waiting ? `<span class="n">${waiting}</span>` : ''}</button></div>`;
  if (tab === 'letters') {
    const row = l => `<button class="row" style="width:100%;min-height:60px;text-align:left" id="letter-${esc(l.id)}"${act('openMaidLetter', l.id)}><span style="color:var(--pink)">${icon('mail', 22)}</span><span class="grow stack" style="gap:2px"><b><span class="gname"${act('openGuestInfo', l.memberID)}>${esc(guestName(l.memberID))}${contactBadge(l.memberID)}</span></b><span class="row g8"><span class="pill" style="background:${l.kind === '告白信紙' ? 'var(--pink-pale)' : 'var(--green-pale)'};color:${l.kind === '告白信紙' ? 'var(--pink-deep)' : 'var(--green-deep)'}">${esc(l.kind)}</span></span></span><span class="stack" style="gap:3px;align-items:flex-end"><span class="cap soft">收到 ${esc(timeText(l.at).split(' ')[0])}</span>${l.status === '待回信' ? '<span class="pill" style="background:var(--danger-pale, #FDE4E4);color:var(--danger, #C62828)">必回</span>' : `<span class="pill" style="background:var(--gray-pale);color:var(--ink-soft)">已回・${esc(stampText(l.stamp))}</span>`}</span></button>`;
    for (const status of ['待寫信', '已寫好', '寄存中', '已交信']) {
      const group = letters.filter(l => l.status === status);
      if (group.length) html += card(stitle(status, group.length) + group.map(l => `<button class="row g8" style="width:100%;min-height:56px;text-align:left" id="letter-${esc(l.id)}"${act('openMaidLetter', l.id)}><span style="color:var(--pink-deep)">${icon('mail', 20)}</span><span class="grow stack" style="gap:2px"><b>${esc(l.name || guestName(l.memberID))}${contactBadge(l.memberID)}</b><span class="cap soft num">會員 ${esc(l.memberID)}</span></span><span class="cap soft">${esc(timeText(l.at).split(' ')[0])}</span>${icon('chevron-right', 16, 3)}</button>`).join(HR));
    }
    if (pend.length || !letters.length) html += card(stitle('待回信', pend.length) + (pend.length ? pend.map(row).join(HR) : empty('mail', '沒有待回的信')));
    const done = letters.filter(l => l.status === '已回信');
    if (done.length) html += card(stitle('已回信', done.length) + done.map(row).join(HR));
    html += `<div class="cap soft">一般信紙寫完後請標記「已寫好」，下次上班把信帶來交給店員寄存。告白信紙照原流程手寫回信並蓋章。</div>`;
  } else {
    html += card(stitle('付費訊息', msgs.length) + (msgs.length ? msgs.map(x => `<button class="row" style="width:100%;min-height:60px;text-align:left;align-items:flex-start" id="msg-${esc(x.id)}"${act('openMaidMsg', x.id)}><span style="color:var(--pink)">${icon('message-square-text', 22)}</span><span class="grow stack" style="gap:3px"><span class="row g8"><b><span class="gname"${act('openGuestInfo', x.memberID)}>${esc(guestName(x.memberID))}${contactBadge(x.memberID)}</span></b>${x.read ? '' : '<i class="unread-dot"></i>'}${liveG(x.memberID)?.muted ? '<span class="pill" style="background:var(--gray-pale);color:var(--ink-soft)">靜音中</span>' : ''}</span><span class="sub">${esc(x.text)}</span>${x.reply ? `<span class="cap soft">你回：${esc(x.reply)}</span>` : ''}${x.replyMedia ? `<span class="cap soft">（附${x.replyMedia.kind === 'audio' ? '語音' : '照片'}）</span>` : ''}</span>${x.media?.kind === 'image' ? `<img src="${esc(x.media.url)}" alt="訊息附圖" style="width:44px;height:44px;object-fit:cover;border-radius:8px;flex:none">` : ''}<span class="cap soft">${esc(timeText(x.at))}</span></button>`).join(HR) : empty('message-square-text', '還沒有訊息')));
    html += `<div class="cap soft">付費訊息可以不回。</div>`;
    html += chekiDeliveryCardHTML();
  }
  return { title: '訊息與書信', html, cls: 'narrowcol' };
}

// ---------- 線上拍立得交付（2026-12-11 修復・終審 F-X3） ----------
// 原本交付是「回覆客人的某一則訊息、附上照片」：客人沒傳過訊息就沒有東西可以回；同一則訊息交第二張，第一張會被換掉；
// 而且鏡像回覆時沒有帶「這是拍立得交付」的欄位，所以用鏡像的女僕只能傳照片、核銷不了。
// 現在交付是獨立的動作（後端 POST /link/maid/cheki-deliver）：女僕主動傳、一張拍立得一則訊息、交付成立就核銷這一張。
// 入口兩個：待辦「互動」區的線上拍立得列、訊息頁下面的「線上拍立得」區。只有接後端才有（測試資料沒有線上拍立得）。
// LINE 已付款的拍立得逐張處理。沒有後端授權的列不可回退到核銷或舊版交付。
const isLineChekiTodo = s => !isPrintTodo(s) && s.kind === 'item' && (s.linePhoto || (s.label === ONLINE_CHEKI_LABEL && s.id?.includes('-ls:')));
const photoShop = () => role() === 'shopManager' && U.user.id === 'yume.shop';
const validChekiOrdinal = p => Number.isInteger(p?.total) && Number.isInteger(p.serial) &&
  p.total <= MAX_CHEKI_QTY && p.serial >= 1 && p.serial <= p.total;
function photoAllowed(s) {
  if (!LIVE?.token || LIVE.mustChange || !validChekiOrdinal(s?.linePhoto) || !isLineChekiTodo(s)) return false;
  return photoShop();
}
function photoTodo(id, revision) {
  const rows = photoShop() ? SHOP_TODOS.data?.groups.flatMap(g => g.services) : LMx()?.todos?.services;
  const s = rows?.find(x => x.id === id);
  return photoAllowed(s) && s.linePhoto.revision === revision ? s : null;
}
const photoBusy = new Map();
const photoOrdinal = p => `第 ${p.serial}／${p.total} 張`;
/* onsite-20261223 */
// 現場回報 2026-12-20（巧巧）：待辦要看得出數位還是實體、第幾張。LINE 買的拍立得比照 iPhone 版，顯示後端給的款式名（displayLabel）和張次。
const svcShownLabel = s => (s?.kind === 'item' && s.displayLabel) || s?.label || '';
const svcOrdinalText = s => { const p = s?.kind === 'item' ? (s.printCheki || s.linePhoto) : null; return validChekiOrdinal(p) ? photoOrdinal(p) : ''; };
const svcOrdinalHTML = s => { const t = svcOrdinalText(s); return t ? ` <b style="color:var(--pink-deep);white-space:nowrap">${esc(t)}</b>` : ''; };
const photoExpired = p => p.state === 'uploaded' && p.expiresAt != null && p.expiresAt <= Date.now();
let photoEpoch = 0, photoPreview = null;
function photoTodoHTML(s, label) {
  const p = photoAllowed(s) ? s.linePhoto : null;
  const busy = photoBusy.get(s.id);
  const action = (a, text, ghost = false) => `<button class="cbtn${ghost ? ' ghost' : ''}"${act(a, s.id, p.revision)}>${text}</button>`;
  let status = '', controls = '';
  if (p) {
    if (busy?.user === U.user) status = busy.text;
    else if (p.state === 'review') status = `交付待查・${p.reason || '請店家確認'}`;
    else if (p.state === 'sending') status = '正在送出，請稍候…';
    else if (p.state === 'sent') status = '已送出';
    else if (p.state === 'empty' || photoExpired(p)) {
      if (photoExpired(p)) status = '照片已過期，請重新上傳。';
      controls = action('photoPick', '上傳照片');
    } else if (p.state === 'uploaded') {
      status = '已成功上傳！';
      controls = action('photoView', '檢視照片', true) + action('photoSend', '確認送出');
    }
  }
  const who = [s.name, s.assignedMaidName && `指名 ${s.assignedMaidName}`, timeText(Date.parse(s.at) || nowMs())].filter(Boolean).join('・');
  return `<div id="todo-svc-${esc(s.id)}" class="stack g8" style="min-width:0;text-align:left;overflow-wrap:anywhere">
    <div class="row g8"><span style="color:var(--pink-deep)">${icon('camera', 18)}</span><b class="grow">${label}</b>${p ? `<b style="color:var(--pink-deep)">${esc(photoOrdinal(p))}</b>` : ''}</div>
    <div class="sub">${esc(who)}</div>
    ${status ? `<div role="status" class="sub bold" style="color:${p.state === 'review' ? 'var(--danger)' : 'var(--green-deep)'}">${esc(status)}</div>` : ''}
    ${controls ? `<div class="row g8" style="flex-wrap:wrap">${controls}</div>` : ''}
    ${p?.state === 'uploaded' && controls ? '<span class="cap soft">確認後，小希會用 LINE 官方帳號傳給這位客人。</span>' : ''}
  </div>`;
}

// 預覽只用授權 GET 的 Blob。換帳號、關閉、換圖、過期及離開頁面都撤銷，不放進可保存的 U.sheet。
function clearPhotoPreview() {
  if (!photoPreview) return;
  URL.revokeObjectURL(photoPreview.url);
  clearTimeout(photoPreview.timer);
  photoPreview = null;
  if (U.sheet?.type === 'linePhoto') U.sheet = null;
}
window.addEventListener('pagehide', () => {
  if (photoPreview) { clearPhotoPreview(); render(); }
});
function checkPhotoPreview() {
  if (!photoPreview) return;
  const { id, revision, user } = photoPreview;
  const p = photoTodo(id, revision)?.linePhoto;
  if (U.sheet?.type !== 'linePhoto' || user !== U.user) clearPhotoPreview();
  else if (p?.state !== 'uploaded' || photoExpired(p)) {
    clearPhotoPreview(); show('info', '照片狀態已更新，請重新檢查待辦。');
  }
}
function photoSheet() {
  const { id, revision, url } = photoPreview;
  const s = photoTodo(id, revision);
  return sheetFrame({ title: '檢視照片', left: tb('關閉', 'closeSheet'), cls: 'tall',
    body: `<b>${esc(s.name)}・${esc(photoOrdinal(s.linePhoto))}</b>
      <img src="${esc(url)}" alt="待送出的拍立得" style="width:100%;min-height:180px;flex:1;object-fit:contain">
      <span class="sub soft">要換照片嗎？重新上傳後就會刪除這張。確認無誤後，請回待辦按「確認送出」。</span>`,
    footer: `<button class="cbtn ghost" style="width:100%"${act('photoPick', id, revision)}>重新上傳</button>` });
}
function photoRefresh() {
  if (photoShop()) loadShopTodos();
  else if (isMaidUser()) liveMaidLoad();
}
function photoPick(id, revision) {
  const user = U.user, token = LIVE?.token, p = photoTodo(id, revision)?.linePhoto;
  if (!p || !['empty', 'uploaded'].includes(p.state) || photoBusy.get(id)?.user === user) return;
  const input = document.createElement('input');
  input.type = 'file'; input.accept = 'image/jpeg,image/png'; input.hidden = true;
  input.oncancel = () => input.remove();
  input.onchange = () => {
    const file = input.files[0]; input.remove();
    if (!file || user !== U.user || token !== LIVE?.token) return;
    if (!['image/jpeg', 'image/png'].includes(file.type) || !file.size || file.size > 10000000) {
      show('failure', '請選 JPEG 或 PNG 照片，檔案不能超過 10 MB。'); render(); return;
    }
    if (!photoTodo(id, revision)) {
      show('failure', '這張待辦已更新，請重新檢查。'); render(); return;
    }
    clearPhotoPreview();
    void photoRequest('upload', id, revision, file);
  };
  document.body.appendChild(input); input.click();
}

// 相片操作不進離線佇列。送出只帶原始道具編號與使用者當時看到的版本，絕不換版重送。
async function photoRequest(op, id, revision, file) {
  if (LIVE && (!photoShop() || shopVerification || ledgerTabChanged())) return;
  const p = photoTodo(id, revision)?.linePhoto;
  const user = U.user;
  if (!p || photoBusy.get(id)?.user === user) return;
  if (op === 'upload' ? !['empty', 'uploaded'].includes(p.state) : p.state !== 'uploaded') return;
  if (op !== 'upload' && photoExpired(p)) { show('failure', '照片已過期，請重新上傳。'); photoRefresh(); return; }
  const task = { user, text: { upload: '上傳中…', view: '讀取照片中…', send: '正在送出，請稍候…' }[op] };
  photoBusy.set(id, task); render();
  const token = LIVE.token, current = () => user === U.user && token === LIVE.token;
  const headers = { Authorization: 'Bearer ' + token };
  const args = { chekiItemId: id, revision };
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 60000);
  let refresh = false;
  try {
    let path = '/link/cheki/photo/' + op;
    if (op !== 'send') path += '?' + new URLSearchParams(args);
    if (op !== 'view') headers['Content-Type'] = file?.type || 'application/json';
    const res = await fetch(LIVE.api + path, { method: op === 'view' ? 'GET' : 'POST',
      headers, body: op === 'send' ? JSON.stringify(args) : file, cache: 'no-store', redirect: 'error', signal: abort.signal });
    if (op === 'view' && res.ok) {
      const blob = await res.blob();
      const latest = photoTodo(id, revision)?.linePhoto;
      if (!current() || U.sheet || latest?.state !== 'uploaded' || photoExpired(latest)) return;
      if (!['image/jpeg', 'image/png'].includes(blob.type) || !blob.size) throw new Error();
      const expires = latest.expiresAt ?? Date.now() + 86400000;
      photoPreview = { user, id, revision, url: URL.createObjectURL(blob),
        timer: setTimeout(() => { clearPhotoPreview(); render(); }, Math.max(0, expires - Date.now())) };
      U.sheet = { type: 'linePhoto' };
      return;
    }
    const data = await res.json();
    if (!current()) return;
    const s = photoTodo(id, revision);
    if (!s || s.linePhoto.state !== p.state) {
      if (!res.ok) show('failure', data.message || '待辦已變更，請確認最新狀態。');
      refresh = true; return;
    }
    if (data.linePhoto) { photoEpoch++; s.linePhoto = data.linePhoto; }
    if (!res.ok) {
      show('failure', data.message || '待辦已變更，請確認最新狀態。');
      refresh = true;
    } else if (!data.ok || !data.linePhoto) throw new Error();
    else if (data.linePhoto.state === 'sent') { show('success', '已送出！'); refresh = true; }
    else if (data.linePhoto.state === 'sending') {
      setTimeout(() => { if (current()) photoRefresh(); }, 3000);
    }
  } catch {
    if (!current()) return;
    const s = photoTodo(id, revision);
    if (op === 'send' && s?.linePhoto.state === 'uploaded') {
      photoEpoch++; s.linePhoto = { ...s.linePhoto, state: 'sending' };
    }
    show('failure', op === 'send' ? '還沒收到送出結果，請先確認最新待辦。' : '照片處理失敗，請檢查網路及待辦狀態。');
    refresh = true;
  } finally {
    clearTimeout(timer);
    if (photoBusy.get(id) === task) photoBusy.delete(id);
    if (current()) { if (refresh) photoRefresh(); render(); }
  }
}
// 實體拍立得只記錄完成張次。寄存只在店鋪帳號的連線畫面讀寫，不加入離線佇列。
const isPrintTodo = s => s?.kind === 'item' && (s.printCheki || s.label === '線上實體拍立得' || s.displayLabel === '線上實體拍立得');
const storageAllowed = () => !!LIVE?.token && !LIVE.mustChange && photoShop();
function printAllowed(s) {
  if (!LIVE?.token || LIVE.mustChange || !U.user || isReviewStaff() || !isPrintTodo(s) || !s.printCheki || s.linePhoto) return false;
  if (!validChekiOrdinal(s.printCheki)) return false;
  return photoShop() || (isMaidUser() && !!s.assignedMaidID && myMaid()?.id === s.assignedMaidID && LMx()?.maid?.maidID === s.assignedMaidID);
}
function printSeatLabel(seat) {
  if (!seat) return '';
  if (!isScheduleManager(U.user) || isReviewStaff() || !(seat === 'T1' || SEAT_LAYOUT.some(row => row.includes(seat))) ||
      !seatSession(seat)) return `<span class="seat-badge">${esc(seat)}</span>`;
  return `<button class="seat-badge"${act('tapSeat', seat)}>${esc(seat)}</button>`;
}
function printTodoHTML(s, label) {
  const p = printAllowed(s) ? s.printCheki : null;
  const caption = [s.name, s.assignedMaidName && '指名 ' + s.assignedMaidName, timeText(Date.parse(s.at) || nowMs())].filter(Boolean).join('・');
  return `<div id="todo-svc-${esc(s.id)}" class="stack g8" style="min-width:0;text-align:left;overflow-wrap:anywhere">
    <div class="row g8 wrap"><span style="color:var(--pink-deep)">${icon('image', 18)}</span>
      <b class="grow">${label}</b>${p ? `<b style="color:var(--pink-deep)">${esc(photoOrdinal(p))}</b>` : ''}</div>
    <div class="sub">${esc(caption)}${contactBadge(s.memberCode)}</div>
    ${p?.reason ? `<div class="sub bold" style="color:var(--danger)">交付待查・${esc(p.reason)}</div>` : ''}
    ${p ? `<div><button class="cbtn"${act('printDone', s.id)}${p.reason ? ' disabled' : ''}>完成</button></div>` : ''}
  </div>`;
}

// 保留在目前畫面的記憶體。名單、檔案與相機都不進 U 或 S，關閉、離頁、換帳號就釋放。
let storageList = null, storageFlow = null;
const storageTime = ms => new Date(ms + 8 * 3600000).toISOString().slice(0, 16).replace('T', ' ');
const storageOwner = () => ({ user: U.user, token: LIVE.token });
const storageSame = x => !!x && x.user === U.user && !!x.token && x.token === LIVE?.token && !LIVE.mustChange;
const storageOnPage = () => storageAllowed() && currentSectionName() === 'shopStorage';
const storageCurrent = f => f === storageFlow && storageSame(f) && f.sheet === U.sheet &&
  (f.kind === 'print' ? (photoShop() || isMaidUser()) : storageOnPage());
function storageStopCamera(f) {
  if (!f?.scan) return;
  const scan = f.scan; f.scan = null;
  clearTimeout(scan.timer);
  scan.stream?.getTracks().forEach(track => track.stop());
}
function storageRelease(f) {
  storageStopCamera(f);
  if (f?.preview) { URL.revokeObjectURL(f.preview); f.preview = null; }
  if (f) { f.file = null; f.memberQR = null; f.matches = null; f.selected = null; }
}
function storageCleanup() {
  if (!storageSame(storageList) || !storageOnPage()) storageList = null;
  if (!storageCurrent(storageFlow)) {
    storageRelease(storageFlow); storageFlow = null;
    if (U.sheet?.type === 'storage') U.sheet = null;
  }
}
window.addEventListener('pagehide', () => {
  storageList = null;
  if (storageFlow) { U.sheet = null; storageCleanup(); }
});
window.addEventListener('pageshow', ev => { if (ev.persisted && storageOnPage()) render(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden && storageFlow?.memberQR) {
    storageRelease(storageFlow);
    storageFlow.error = '請重新掃描會員條碼，核對後再交信。'; render();
  }
  if (document.hidden && storageFlow?.scan) { storageStopCamera(storageFlow); render(); }
  if (!document.hidden && storageOnPage() && !storageFlow) void loadStorage();
});
function storageOpen(kind, row) {
  if (U.sheet || storageFlow) return;
  const sheet = U.sheet = { type: 'storage' };
  const f = storageFlow = { ...storageOwner(), kind, row, sheet };
  if (kind === 'lost') Object.assign(sheet, { foundAt: storageTime(Date.now()).replace(' ', 'T'), place: '', description: '' });
  if (kind === 'return') sheet.note = '';
  return f;
}
async function storageRequest(path, body, image = false) {
  const login = U.user, token = LIVE?.token;
  if (shopVerification && !await verifyRestoredShop()) throw new Error('尚未確認登入身分');
  if (!token || login !== U.user || token !== LIVE?.token || LIVE.mustChange || !U.user || !queueMatches(U.user) || ledgerTabChanged()) throw denyLedgerRequest();
  if (!photoShop()) {
    if (maidDutyBlocked()) throw new Error(maidDutyMessage());
    const row = storageFlow?.row;
    if (!isMaidUser() || path !== '/link/cheki/print/complete' || !storageCurrent(storageFlow) ||
        storageFlow.kind !== 'print' || !printAllowed(row) || row.id !== body?.chekiItemId) throw denyLedgerRequest();
  }
  const headers = { Authorization: 'Bearer ' + LIVE.token };
  if (body && !(body instanceof FormData)) { headers['Content-Type'] = 'application/json'; body = JSON.stringify(body); }
  const ctrl = new AbortController(), timeout = setTimeout(() => ctrl.abort(), 60000);
  try {
    const res = await fetch(LIVE.api + path, { method: body ? 'POST' : 'GET', headers, body, cache: 'no-store',
      redirect: 'error', signal: ctrl.signal });
    if (login !== U.user || token !== LIVE.token || ledgerTabChanged()) throw denyLedgerRequest();
    if (ledgerPersonal(login) && res.status === 401) { liveExpired(); throw denyLedgerRequest(); }
    if (image && res.ok) {
      const blob = await res.blob();
      if (!['image/jpeg', 'image/png'].includes(blob.type) || !blob.size || blob.size > 10000000) throw new Error();
      return blob;
    }
    const data = await res.json();
    if (login !== U.user || token !== LIVE.token || ledgerTabChanged()) throw denyLedgerRequest();
    if (res.status === 403 && data?.error === 'not_on_shift' && maidDutyApplies()) {
      maidDutyUpdate(login, data.maidDuty === 'off' ? 'off' : 'unknown');
      render();
    }
    if (!res.ok) throw Object.assign(new Error(data?.message || '請重新整理後再試。'), { status: res.status, code: data?.error });
    if (!data || (body && data.ok !== true)) throw new Error();
    return data;
  } finally { clearTimeout(timeout); }
}
async function loadStorage() {
  if (!storageOnPage() || storageList?.loading) return;
  const list = storageList = { ...storageOwner(), tab: storageList?.tab || 'prints', loading: true };
  try {
    const data = await storageRequest('/link/shop/storage');
    if (!Array.isArray(data.prints) || !Array.isArray(data.lost) || !Number.isInteger(data.available)) throw new Error();
    // 混用舊版後端時仍可處理拍立得與失物，不把缺少信件欄位誤報為無信。
    if (!Array.isArray(data.letters) || !Array.isArray(data.readyLetters)) {
      data.letters = []; data.readyLetters = []; list.noLetters = true;
    }
    list.data = data;
  } catch (e) { list.error = e.status ? e.message : '讀不到寄存清單，請確認網路後重新整理。'; }
  finally { list.loading = false; if (list === storageList && storageSame(list) && storageOnPage()) render(); }
}
function storageBadge(number) {
  return `<b class="num" style="font-size:28px;line-height:1.2;background:var(--pink-pale);color:var(--pink-deep);border-radius:12px;padding:8px 12px">${esc(number)}</b>`;
}
function storageDetail(r, print) {
  return `<div class="stack g8" style="min-width:0;overflow-wrap:anywhere">
    <div class="row g8">${storageBadge(r.number)}<div class="grow stack" style="gap:4px;min-width:0">
      <b>${esc(print ? '主人 ' + r.name : r.description)}</b>
      <span class="sub">${print ? '指名女僕 ' + esc(r.maidName) : esc(r.place || '未填拾獲地點')}</span>
    </div></div>
    ${print ? `<div class="row g8 wrap"><b class="grow">${storageReady(r) ? '可領取' : '製作中'}・${esc(r.done)}／${esc(r.total)} 張</b><b>NT$ ${esc(r.amount)}</b></div>` : ''}
    <span class="cap soft">${print ? '下單' : '拾獲'}　${esc(storageTime(print ? r.orderedAt : r.foundAt))}</span>
    <span class="cap soft">寄存　${esc(storageTime(r.allocatedAt))}</span>
  </div>`;
}
function storageReady(r) { return r && r.done === r.total && Number.isInteger(r.total) && r.total >= 1 && r.total <= MAX_CHEKI_QTY; }
const storageLetterPaid = row => Number.isSafeInteger(row?.paidAt) && row.paidAt > 0 && row.paidAt <= 8640000000000000;
function storageLetterDetail(row) {
  return `<div class="stack g8" style="min-width:0;overflow-wrap:anywhere">
    <div class="row g8">${row.number ? storageBadge(row.number) : `<span style="color:var(--pink-deep)">${icon('mail', 24)}</span>`}
      <div class="grow stack" style="gap:4px;min-width:0">
        <b>信・${esc(row.maidName)} 寫給 ${esc(row.name)}</b>
        <span class="sub num">會員 ${esc(row.memberCode)}</span>
      </div>
    </div>
    <span class="cap soft">${storageLetterPaid(row) ? '付款　' + esc(storageTime(row.paidAt)) : '付款待核對'}${row.number ? '　寄存　' + esc(storageTime(row.allocatedAt)) : ''}</span>
  </div>`;
}
function storageLetters(data) {
  const ready = data.readyLetters, held = data.letters;
  return btn('掃會員碼查信', 'storageFindLetters', null, { ic: 'qr-code' }) +
    card(stitle('已寫好・待寄存', ready.length) +
      (ready.map(r => `<div class="stack g8">${storageLetterDetail(r)}
        <button class="cbtn" style="align-self:flex-end;min-height:44px"${act('storageDeposit', r.letterId)}${!data.available || !storageLetterPaid(r) ? ' disabled' : ''}>放入寄存</button></div>`).join(HR) ||
        '<div class="sub soft">目前沒有待寄存的信。</div>')) +
    card(stitle('寄存中', held.length) +
      (held.map(r => `<div class="stack g8">${storageLetterDetail(r)}
        <button class="cbtn ghost" style="align-self:flex-end;min-height:44px"${act('storageCollectLetter', r.id)}${storageLetterPaid(r) ? '' : ' disabled'}>${icon('qr-code', 16)}領取</button></div>`).join(HR) ||
        '<div class="sub soft">目前沒有可領取的信。</div>'));
}
function viewStorage() {
  const page = html => ({ title: '店內寄存', cls: 'narrowcol', html });
  if (!storageOnPage()) return page(card(empty('lock', '只有店鋪帳號能使用寄存。')));
  if (!storageList) void loadStorage();
  const { tab, loading, error, data } = storageList;
  if (loading) return page(card('<div role="status">正在讀取寄存清單…</div>'));
  if (error) return page(card(`<div role="alert">${esc(error)}</div>` + btn('重新整理', 'storageRefresh')));
  const print = tab === 'prints';
  let html = card(`<div class="row g8 wrap"><b class="grow">${data.available ? '還有 ' + data.available + ' 個空號' : '寄存已滿，暫時無法分配新號碼'}</b>
    <button class="cbtn ghost"${act('storageRefresh')}>重新整理</button></div>
    <div class="row g8 wrap">${chip('線上實體拍立得', print, 'storageTab', 'prints', data.prints.length)}${storageList.noLetters ? '' : chip('信件', tab === 'letters', 'storageTab', 'letters', data.letters.length + data.readyLetters.length)}${chip('遺失物／寄存', tab === 'lost', 'storageTab', 'lost', data.lost.length)}</div>`);
  if (storageList.noLetters) html += '<span class="cap soft">暫時讀不到信件，請確認後端版本。</span>';
  if (tab === 'letters') return page(html + (storageList.noLetters ? '' : storageLetters(data)));
  if (!print) html += btn('新增遺失物', 'storageAdd', null, { ic: 'plus', dis: !data.available });
  html += data[tab].map(r => card(storageDetail(r, print) + (print
    ? (storageReady(r) ? btn('領取', 'storagePickup', r.id, { ic: 'qr-code' }) : '<span class="sub soft">整筆完成後才能領取。</span>')
    : `<div class="row g8 wrap">${r.hasPhoto ? `<button class="cbtn ghost"${act('storagePhoto', r.id)}>檢視照片</button>` : ''}
      <button class="cbtn"${act('storageReturn', r.id)}>已歸還</button></div>`))).join('') ||
    card(empty('package', print ? '目前沒有寄放的實體拍立得' : '目前沒有待領的失物'));
  return page(html);
}
function storageSheet() {
  const f = storageFlow, sh = f.sheet, r = f.row;
  const error = f.error ? `<div class="sub bold" style="color:var(--danger)" role="alert">${esc(f.error)}</div>` : '';
  const left = f.busy ? '' : tb('關閉', 'closeSheet');
  const frame = (title, body, footer = '', cls = 'short') => sheetFrame({ title, left, body: body + error, footer, cls });
  if (f.result) {
    const d = f.result;
    return frame('寄存流水號', `<div class="stack g8 center" style="text-align:center;overflow-wrap:anywhere">
      <b>${esc(f.kind === 'print' ? r.name + '・' + photoOrdinal(r.printCheki) : f.kind === 'letter' ? '信・' + r.maidName + ' 寫給 ' + r.name : sh.description)}</b>
      <strong class="num" style="font-size:clamp(72px,25vw,120px);line-height:1.2;color:var(--pink-deep)">${esc(d.number)}</strong>
      <b>請貼上這個號碼</b>
      ${f.kind === 'letter' ? `<span class="num">會員 ${esc(r.memberCode)}</span>` : ''}
      ${f.kind === 'print' ? `<span class="sub">整筆已完成 ${esc(d.done)}／${esc(d.total)} 張，請將同一筆放在一起。</span>` : ''}
      <span class="cap soft">${d.duplicate ? '這筆已登記・' : ''}${esc(storageTime(d.allocatedAt))}</span>
      </div>`, btn('知道了', 'closeSheet'));
  }
  if (f.kind === 'print') return frame('實體拍立得', `<b>${esc(r.name)}・${esc(photoOrdinal(r.printCheki))}</b>${f.busy ? '正在登記…' : ''}`,
    f.retry ? btn('重新確認這一張', 'storagePrintRetry') : '');
  if (f.kind === 'letter') return frame('信件寄存', card(storageLetterDetail(r)) +
    '<span class="sub">請先確認已收到這封信。配號後請把號碼貼在信封上。</span>',
    btn(f.busy ? '配號中…' : f.retry ? '重新確認這封信' : '已收到信，確認寄存', 'storageDepositSubmit', null, { dis: f.busy, ic: 'package' }));
  if (f.kind === 'letterPickup') {
    if (f.selected) return frame('確認交信', card(storageLetterDetail(f.selected)) +
      '<span class="sub">請核對信封上的號碼與主人。看到「交信成功」再把信交給主人。</span>',
      btn(f.busy ? '處理中…' : '確認交信', 'storageGiveLetter', null, { dis: f.busy, ic: 'check' }));
    if (f.matches?.length) return frame('有信可領', '<span class="sub">請按信封上的保管號選信，確認後才會交信。</span>' +
      f.matches.map(m => card(storageLetterDetail(m) + btn('選擇 ' + m.number + ' 號', 'storageSelectLetter', m.id, { kind: 'secondary' }))).join(''), '', 'tall');
    return frame(r ? '領取信件' : '掃會員碼查信', (r ? card(storageLetterDetail(r)) : '') +
      `<span class="sub">請掃描主人本人的會員條碼，先核對信件。</span>
      ${f.scan ? '<video id="storage-video" playsinline autoplay muted style="width:100%;max-height:280px;border-radius:12px;background:#000"></video>' : ''}`,
      btn(f.busy ? '核對中…' : f.scan ? '停止掃描' : '掃會員 QR', 'storageScan', null, { dis: f.busy, ic: 'camera' }));
  }
  if (f.kind === 'photo') return frame('遺失物照片', storageDetail(r, false) + (f.preview
    ? `<img src="${esc(f.preview)}" alt="遺失物照片" style="width:100%;min-height:160px;flex:1;object-fit:contain">` : f.error ? '' : '讀取中…'), '', 'tall');
  if (f.kind === 'pickup') return frame('領取實體拍立得', storageDetail(r, true) +
    `<span class="sub">請掃描客人本人的會員 QR。看到「領取成功」再交給客人。</span>
      ${f.scan ? '<video id="storage-video" playsinline autoplay muted style="width:100%;max-height:280px;border-radius:12px;background:#000"></video>' : ''}`,
    btn(f.busy ? '核對中…' : f.scan ? '停止掃描' : '掃會員 QR', 'storageScan', null, { dis: f.busy, ic: 'camera' }));
  if (f.kind === 'return') return frame('歸還遺失物', storageDetail(r, false) +
    `<label class="field">備註（選填）${inp('sheet.note', { area: true, ph: '最多 500 字' })}</label>`,
    btn(f.busy ? '處理中…' : '確認歸還', 'storageReturnSubmit', null, { dis: f.busy }));
  const preview = f.preview ? `<img src="${esc(f.preview)}" alt="遺失物照片預覽" style="width:100%;max-height:200px;object-fit:contain">` : '';
  return frame('新增遺失物', `<fieldset class="stack g8" style="border:0;padding:0;margin:0;min-width:0"${f.busy || f.retry ? ' disabled' : ''}>
    <label class="field">拾獲時間（台灣時間）${inp('sheet.foundAt', { type: 'datetime-local' })}</label>
    <label class="field">拾獲地點（選填）${inp('sheet.place', { ph: '最多 120 字' })}</label>
    <label class="field">物品描述${inp('sheet.description', { area: true, ph: '例如，藍色摺疊傘' })}</label>
    ${preview}<div class="row g8 wrap">
      <button class="cbtn ghost"${act('storageChoose')}>${icon('camera', 16)}${f.file ? '更換照片' : '加入照片（選填）'}</button>
      ${f.file ? `<button class="link"${act('storageRemove')}>移除照片</button>` : ''}
    </div></fieldset>`, btn(f.busy ? '處理中…' : f.retry ? '重新確認這筆失物' : '登記遺失物', 'storageLostSubmit', null, { dis: f.busy }), 'tall');
}
function storageRow(tab, id) {
  if (!storageOnPage() || !storageSame(storageList) || storageList.tab !== tab) return;
  return storageList.data?.[tab].find(r => r.id === id);
}
function storageAction(kind) {
  const f = storageFlow;
  return storageCurrent(f) && f.kind === kind && !f.busy && !f.result ? f : null;
}
async function storageWrite(f, body) {
  if (!storageAction(f.kind)) return;
  f.busy = true; f.error = ''; render();
  try {
    const path = f.kind === 'print' ? '/link/cheki/print/complete' : '/link/shop/storage/' + (f.kind === 'letterPickup' ? 'pickup' : f.kind);
    const result = await storageRequest(path, body);
    if (!storageCurrent(f)) return;
    if (['print', 'lost', 'letter'].includes(f.kind)) {
      if (!/^\d{2}$/.test(result.number) || !Number.isFinite(result.allocatedAt)) throw new Error();
      f.result = result; storageRelease(f);
      if (f.kind === 'print') {
        photoEpoch++;
        const groups = photoShop() ? SHOP_TODOS.data?.groups : [LMx()?.todos];
        for (const group of groups || []) if (group?.services) group.services = group.services.filter(s => s.id !== f.row.id);
        photoRefresh();
      }
    } else {
      U.sheet = null;
      show('success', f.kind === 'letterPickup' ? '交信成功' : f.kind === 'pickup' ? '領取成功' : '已歸還');
    }
    if (storageOnPage()) void loadStorage();
  } catch (e) {
    if (!storageCurrent(f)) return;
    // 選填照片在建檔前被拒，可移除照片。前次回覆不明時仍鎖定同一份申請。
    const photoRejected = f.kind === 'lost' && !f.retry && e.code === 'invalid_photo';
    const uncertain = !e.status || (e.status >= 500 && !photoRejected);
    f.retry = uncertain && ['lost', 'print', 'letter'].includes(f.kind);
    f.error = (e.status && e.message) || '連線中斷，還沒收到結果。';
    if (f.retry) f.error += ' 請在這裡重新確認，不要另建一筆。';
    else if (!uncertain && f.kind === 'lost') f.requestId = null;
    if (f.kind === 'print' && !uncertain) photoRefresh();
    if (f.kind === 'letterPickup') {
      storageRelease(f);
      if (uncertain) f.error += ' 請先核對清單，勿重複交信。';
      if (storageOnPage()) void loadStorage();
    }
    if (['pickup','return'].includes(f.kind) && uncertain) f.error += ' 請重新整理清單，確認後再把物品交給客人。';
  } finally { f.busy = false; if (storageSame(f)) render(); }
}
function printDone(id) {
  const rows = photoShop() ? SHOP_TODOS.data?.groups.flatMap(g => g.services) : LMx()?.todos?.services;
  const row = rows?.find(s => s.id === id);
  if (!printAllowed(row) || row.printCheki.reason) return;
  const f = storageOpen('print', row);
  if (f) void storageWrite(f, { chekiItemId: id });
}
async function storagePhoto(id) {
  const row = storageRow('lost', id);
  if (!row?.hasPhoto) return;
  const f = storageOpen('photo', row);
  if (!f) return;
  try {
    const blob = await storageRequest('/link/shop/storage/photo?' + new URLSearchParams({ id }), undefined, true);
    if (storageCurrent(f)) f.preview = URL.createObjectURL(blob);
  } catch (e) { if (storageCurrent(f)) f.error = e.status ? e.message : '讀不到照片，請稍後再試。'; }
  finally { if (storageCurrent(f)) render(); }
}
function storageChoose() {
  const f = storageAction('lost'); if (!f || f.retry) return;
  const input = document.createElement('input');
  input.type = 'file'; input.accept = 'image/jpeg,image/png'; input.hidden = true;
  input.oncancel = () => input.remove();
  input.onchange = () => {
    const file = input.files[0]; input.remove();
    if (!file || f !== storageAction('lost') || f.retry) return;
    if (!['image/jpeg', 'image/png'].includes(file.type) || !file.size || file.size > 10000000) {
      f.error = '請選 JPEG 或 PNG 照片，檔案不能超過 10 MB。';
    } else {
      storageRelease(f); f.error = ''; f.file = file; f.preview = URL.createObjectURL(file);
    }
    render();
  };
  document.body.appendChild(input); input.click();
}
function storageLostSubmit() {
  const f = storageAction('lost'); if (!f) return;
  const { description, foundAt, place } = f.sheet;
  const ms = Date.parse(foundAt + '+08:00');
  if (!Number.isFinite(ms)) { f.error = '請確認拾獲時間。'; return; }
  if (!description.trim() || description.trim().length > 500) { f.error = '請填寫 500 字以內的物品描述。'; return; }
  if (place.trim().length > 120) { f.error = '拾獲地點最多 120 字。'; return; }
  const form = new FormData();
  f.requestId ||= crypto.randomUUID();
  form.append('requestId', f.requestId); form.append('foundAt', String(ms));
  form.append('place', place.trim()); form.append('description', description.trim());
  if (f.file) form.append('photo', f.file, f.file.type === 'image/png' ? 'lost.png' : 'lost.jpg');
  void storageWrite(f, form);
}
// 只接受掃到的完整會員 QR，拒絕手打、純編號、網址及一般核銷碼。伺服器再核對原單本人。
async function storageFindByQR(f, qr) {
  if (storageAction('letterPickup') !== f) return;
  f.busy = true; f.error = ''; render();
  try {
    const data = await storageRequest('/link/shop/storage/letters-for-member', { qr });
    if (!storageCurrent(f) || document.hidden) return;
    if (!Array.isArray(data.letters)) throw new Error();
    // 每次領取再向伺服器確認原會員與該筆寄存，不能只憑保管號或暱稱。
    const matches = data.letters.filter(r => storageLetterPaid(r) && (!f.row || r.id === f.row.id));
    if (!matches.length) {
      f.error = f.row ? '這張會員碼沒有這封可領的信，請再核對。' : '這位主人目前沒有可領取的信。';
      return;
    }
    f.memberQR = qr; f.matches = matches;
  } catch (e) {
    if (storageCurrent(f)) f.error = e.status ? e.message : '查不到信件，請確認網路後重新掃描。';
  } finally { f.busy = false; if (storageCurrent(f)) render(); }
}
async function storageScan() {
  const f = storageAction('pickup') || storageAction('letterPickup');
  if (!f || f.matches || (f.kind === 'pickup' && !storageReady(f.row))) return;
  if (f.scan) { storageStopCamera(f); return; }
  const scan = f.scan = {};
  const active = () => storageCurrent(f) && f.scan === scan;
  f.error = ''; render();
  try {
    if (!navigator.mediaDevices?.getUserMedia) throw new Error();
    // 兩端皆用既有網頁版隨附的 ZXing 讀 QR。Android WebView 沒有 BarcodeDetector 時亦可掃描。
    const reader = new ZXing.BrowserQRCodeReader();
    const stream = typeof openScanCamera === 'function' ? await openScanCamera()
      : await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    if (!active()) { stream.getTracks().forEach(t => t.stop()); return; }
    scan.stream = stream;
    const tick = () => {
      if (!active()) return;
      const v = document.getElementById('storage-video');
      if (v && !v.srcObject) { v.srcObject = stream; v.play().catch(() => {}); }
      let qr;
      if (v?.readyState >= 2) {
        try { qr = reader.decode(v).getText(); } catch { /* 下一幀重試 */ }
      }
      if (!active()) return;
      if (qr) {
        storageStopCamera(f);
        if (!/^YUME-MEMBER\|(?:\d{8}|(?:LINE-)?L\d{7})$/.test(qr)) {
          f.error = '請只出示一張會員 QR，再掃一次。'; render(); return;
        }
        if (f.kind === 'letterPickup') void storageFindByQR(f, qr);
        else void storageWrite(f, { id: f.row.id, qr });
        return;
      }
      scan.timer = setTimeout(tick, 250);
    };
    tick();
  } catch (e) {
    if (!active()) return;
    storageStopCamera(f);
    f.error = e.name === 'NotAllowedError' ? '請允許相機權限，再掃一次。' : '無法啟用掃描，請確認相機是否可用，再掃一次。';
    render();
  }
}

const ONLINE_CHEKI_LABEL = '線上拍立得';
/** 還沒交付的線上拍立得：總覽待辦裡 kind＝item、名稱是「線上拍立得」的列（一張一列，id 是道具編號） */
const pendingChekis = () => (LMx()?.todos?.services || []).filter(x =>
  x.kind === 'item' && x.label === ONLINE_CHEKI_LABEL && ownMaidRow(x));
/** 已交付的線上拍立得（後端總覽的 chekiDeliveries，新的在前；舊後端沒有這個欄位就是空的） */
const deliveredChekis = () => (LIVE ? (LMx()?.chekiDeliveries || []) : []);
// 只記住照片所屬的項目。每次顯示都重查本次登入的總覽或草稿，不把照片網址帶到新分頁。
function maidImageButton(kind, id, thumb) {
  return `<button type="button" style="padding:0;max-width:100%;cursor:zoom-in;line-height:0" aria-label="查看大圖"${act('maidImageOpen', kind, id)}>${thumb}</button>`;
}
function maidImageSource(kind, id) {
  if (!isMaidUser() || !myMaid() || LIVE?.mustChange) return null;
  const sh = U.sheet;
  if (kind === 'attach') return sh?.id === id && mayAttach(sh) && sh.attach?.kind === 'image' ? sh.attach.preview : null;
  if (kind === 'profile') return myMaid().id === id ? publicMaidPhoto(id) : null;
  if (kind === 'draft') return U.maidStoryDraft?.url || U.maidStoryDraft?.src;
  if (kind === 'story' && STORY_PHOTOS_PUBLISHED) return LMx()?.stories?.find(x => x.storyID === id)?.photo;
  const msg = sh?.type === 'maidMsg' && sh.id === id ? msMsg(id) : null;
  const media = kind === 'message' ? msg?.media : kind === 'reply' ? msg?.replyMedia
    : kind === 'delivered' ? deliveredChekis().find(x => x.chekiItemId === id)?.media : null;
  return media?.kind === 'image' ? media.url : null;
}
function viewMaidImage(c) {
  const src = ledgerConfirmOwner.get(c) === U.user && maidImageSource(c.maidImage, c.id);
  if (!src) { U.confirm = null; return ''; }
  return `<div class="dialog-wrap" role="dialog" aria-modal="true" aria-label="照片大圖" style="background:#15121a;flex-direction:column;align-items:stretch;gap:10px;padding-top:max(12px,var(--sat,env(safe-area-inset-top,0px)))"${act('confirmCancel')}>
    <div class="row"><button type="button" class="cbtn" id="maid-image-close" style="min-height:44px"${act('confirmCancel')}>關閉大圖</button><span class="grow"></span>${maidSignOutButton()}</div>
    <img src="${esc(src)}" alt="照片大圖" referrerpolicy="no-referrer" style="min-height:0;flex:1;width:100%;object-fit:contain;cursor:zoom-out"></div>`;
}
function chekiDeliveryCardHTML() {
  const pend = pendingChekis(), done = deliveredChekis();
  if (!pend.length && !done.length) return '';
  const now = nowMs();
  const pendRows = pend.map(x => `<div class="row" id="cheki-pending-${esc(x.id)}"><span style="color:var(--pink-deep)">${icon('camera', 20)}</span><span class="grow stack" style="gap:1px;text-align:left"><b>${esc(x.name || '')}${contactBadge(x.memberCode)}</b><span class="cap soft">${esc(timeText(Date.parse(x.at) || now))} 購買・等你交付</span></span><button class="cbtn"${act('openChekiDeliver', x.id)}${busyAttr()}>交付照片</button></div>`);
  const doneRows = done.map(x => `<div class="stack" id="cheki-done-${esc(x.chekiItemId)}" style="gap:4px"><div class="row"><b class="grow" style="text-align:left">已交付・${esc(x.name || '')}${contactBadge(x.memberCode)}</b><span class="cap soft">${esc(timeText(Date.parse(x.at) || now))}</span></div>${x.text ? `<div class="sub soft">${esc(x.text)}</div>` : ''}${x.media?.kind === 'image' ? maidImageButton('delivered', x.chekiItemId, `<img src="${esc(x.media.url)}" alt="交付的照片" style="max-width:100%;max-height:320px;object-fit:contain;border-radius:12px">`) : ''}</div>`);
  return card(stitle('線上拍立得', pend.length) + (pend.length ? '' : `<div class="sub soft">沒有等交付的線上拍立得</div>`) + [...pendRows, ...doneRows].join(HR), 'cheki-deliveries')
    + `<div class="cap soft">交付不用等客人先傳訊息；一張線上拍立得傳一張照片，送出後這一張就核銷，不能換照片。</div>`;
}
function sheetChekiDeliver(sh) {
  const x = pendingChekis().find(v => v.id === sh.id);
  if (!x) return sheetFrame({ title: '交付線上拍立得', left: tb('返回', 'closeSheet'), cls: 'short', body: empty('circle-check', '這一張已經交付了') });
  const attach = sh.attach || null, len = (sh.text || '').trim().length;
  const canSend = !maidBusy() && !sh.attachBusy && !!attach && len <= 70;
  const body = card(`<b>${esc(x.name || '')}${contactBadge(x.memberCode)}</b><div class="cap soft">把拍好的照片傳給這位來賓。不用等客人先傳訊息；一張線上拍立得傳一張照片，送出後這一張就核銷，不能換照片。</div>`)
    + card((attach ? `<div class="stack g8">${maidImageButton('attach', sh.id, `<img src="${esc(attach.preview)}" alt="要交付的照片" id="cheki-preview" style="max-width:100%;max-height:320px;object-fit:contain;border-radius:12px">`)}<div class="row"><button class="cbtn ghost"${act('chekiAttachClear')}${busyAttr()}>換一張</button></div></div>` : '')
      + (sh.attachBusy ? '<div class="cap soft">照片上傳中…</div>' : '')
      + (attach ? '' : `<div class="row g8 wrap"><label class="cbtn filebtn">${icon('camera', 16)}拍照<input type="file" accept="image/*" capture="user" data-photos="chekiPhoto"></label><label class="cbtn ghost filebtn">${icon('image', 16)}從相簿選<input type="file" accept="image/*" data-photos="chekiPhoto"></label></div>`)
      + `<div class="field"><label for="f-sheet-text">附一句話（可不填，最多 70 字）</label>${inp('sheet.text', { ph: '想跟來賓說的話' })}</div><div class="mcomposer-count${len > 70 ? ' over' : ''}">${len}/70</div>`)
    + `<button class="btn primary" id="cheki-send"${act('chekiDeliverAsk')}${canSend ? '' : ' disabled'}>${icon('send', 18, 2.4)}<span>${maidBusy() ? '交付中…' : '交付這張照片'}</span></button>`;
  return sheetFrame({ title: '交付線上拍立得', left: tb('取消', 'closeSheet'), body, cls: 'short' });
}

/** M07 限動發布 */
function viewMsStory() {
  // 接資料庫：照片先傳到後端，發布後寫進 Notion「限動」；已發布的從 /link/maid/overview 來
  const m = myMaid(), raw = U.maidStoryDraft, draft = raw && typeof raw === 'object' ? (raw.url || raw.src) : raw;
  const mine = LIVE ? (LMx()?.stories || []).map(x => ({ id: x.storyID, src: x.photo, at: isoMs(x.at) })) : MS().stories.filter(s => s.maidID === m.id);
  const storyAudience = id => LIVE ? (LMx()?.guests || []).filter(g => (g.level ?? 0) >= 4).length : storyAudienceOf(id);
  let html = card(`<div class="story-pick">${draft ? `${maidImageButton('draft', null, `<img src="${esc(draft)}" alt="準備發布的照片" id="story-preview">`)}${raw?.busy ? '<span class="cap soft">上傳中…</span>' : ''}` : `<div class="story-empty">${icon('image', 40)}<span>上傳自拍</span></div>`}</div>
    <div class="row g8 wrap"><label class="cbtn filebtn">${icon('camera', 16)}拍照<input type="file" accept="image/*" capture="user" data-photos="maidStory"></label><label class="cbtn ghost filebtn">${icon('image', 16)}從相簿選<input type="file" accept="image/*" data-photos="maidStory"></label></div>
    <div class="row g8" id="story-audience"><span style="color:var(--green-deep)">${icon('user-round', 18)}</span><b class="grow">好友限定（${STORY_LEVEL_TEXT}）</b><span class="cap soft">目前 ${storyAudience(m.id)} 位看得到</span></div>
    <div class="cap soft">來賓只能看，不能留言或按讚。</div>` + btn('發布限動', 'maidStoryPost', null, { ic: 'check', dis: !draft, cls: 'story-post' }));
  html += card(stitle('已發布', mine.length) + (mine.length ? `<div class="story-grid">${mine.map(s => `<div class="story-item" id="story-${esc(s.id)}">${STORY_PHOTOS_PUBLISHED && s.src ? maidImageButton('story', s.id, `<img src="${esc(s.src)}" alt="限動">`) : `<div class="story-ph"><span>待公布</span></div>`}<span class="cap soft">${esc(timeText(s.at))}</span><button class="cbtn ghost"${act('maidStoryDelete', s.id)}>刪除</button></div>`).join('')}</div>` : empty('image', '還沒有發布限動')));
  return { title: '限動發布', html, cls: 'narrowcol' };
}

/** M08＋M09 我的資料（學號、藝名、公式照、分潤明細；不做五階階梯、制服縮圖） */
function viewMsMe() {
  const m = myMaid(), p = msProfile(m.id), inc = maidIncome(m.id);
  let html = card(`<div class="row" style="gap:16px">${publicMaidPhoto(m.id) ? maidImageButton('profile', m.id, maidAvatar(m, 84)) : maidAvatar(m, 84)}<div class="grow stack" style="gap:8px">${info('學號', p.studentNo ?? '—')}${info('藝名', m.name.replace(/（.*）/, ''))}${info('階級', maidRankName(m))}</div></div><div class="cap soft">學號、藝名、公式照由女僕管理帳號在名冊維護。</div>`);
  html += card(`<div class="row"><span class="grow stack" style="gap:2px"><b class="sub soft">本月分潤</b><b style="font-size:30px;color:var(--pink-deep)" class="num" id="income-total">${esc(money(inc.total))}</b></span><span class="cap soft">${esc(monthLabel(inc.month))}</span></div>`
    + inc.groups.map(g => `<div class="row" id="income-${esc(g.kind)}"><span class="grow stack" style="gap:2px"><b>${esc(g.kind)}</b><span class="cap soft">${[g.kind === '入場費' ? VENUE_GUIDE : sharePercentText(g) ? `女僕 ${sharePercentText(g)}` : '', g.count ? `${g.count} 筆` : ''].filter(Boolean).join('・')}</span></span><b class="num">${esc(money(g.share))}</b></div>`).join(HR)
    + (inc.categories.length ? HR + inc.categories.map(c => `<div class="row" id="income-cat-${esc(c.category)}"><span class="grow"><b>其中 ${esc(c.category)}</b></span><b class="num">${esc(money(c.share))}</b></div>`).join(HR) : '')
    + `<div class="cap soft">${SHARE_GUIDE}</div><div class="cap soft">現金券、道歉券的分潤未載明（待確認）。</div>`);
  // 設定（2026-12-12）：新待辦提醒的震動可以關（音效照響）
  html += card(stitle('設定') + `<button class="switch" role="switch" id="maid-todo-vibrate" aria-checked="${maidTodoVibrateOn()}"${act('maidTodoVibrateToggle')}><span class="stack" style="gap:2px;text-align:left"><b class="sub">新待辦震動</b><span class="cap soft">本機女僕帳號共用。關閉震動不影響音效。</span></span><span class="knob"></span></button>`, 'maid-settings');
  html += card(stitle('明細', inc.lines.length) + (inc.lines.length ? inc.lines.slice(0, 30).map(l => `<div class="row cap"><span class="grow soft">${esc(timeText(l.at))}・${esc(l.kind)}・${esc(l.note)}${contactBadge(l.memberCode, l.contactReported)}</span><span class="soft">${esc(money(l.gross))}</span><b class="num" style="min-width:76px;text-align:right">${esc(money(l.share))}</b></div>`).join('') : empty('coins', '這個月還沒有分潤')));
  return { title: '我的資料', html, cls: 'narrowcol' };
}

/** 給分視窗：客人結帳後自動跳出 */
/** 五階階梯（階級條旁的問號）：年資＋累積時數兩個都到才升階 */
function sheetRankTable() {
  const m = myMaid(), rk = m ? maidRank(m.id) : null;
  const nowName = m ? maidRankName(m) : null; // 「目前」照顯示階級（名冊為準），不是推導值
  const req = r => r.months === 0 && r.hours === 0 ? '' : `${r.months >= 12 ? `${r.months / 12}年` : `${r.months}個月`}＋${r.hours}小時`;
  const rows = MAID_RANKS.map(r => { const now = r.name === nowName;
    return `<div class="rank-row${now ? ' now' : ''}" id="rank-${esc(r.name)}"><b>${esc(r.name)}${now ? '<span class="rank-badge">目前</span>' : ''}</b>${req(r) ? `<span class="rank-req">${esc(req(r))}</span>` : ''}</div>`; }).join('');
  const body = `<div class="stack g8">${rows}</div><div class="cap soft">年資（到職日起算）和累積上班時數兩個都到才會升階。${rk ? `目前 ${rk.months} 個月・${Math.round(rk.hours)} 小時。` : ''}</div>`;
  return sheetFrame({ title: '五階階梯', left: tb('關閉', 'closeSheet'), body, cls: 'short' });
}
function sheetMsRate(sh) {
  const v = msVisit(sh.visitID);
  if (!v) return sheetFrame({ title: '待給分', left: tb('關閉', 'closeSheet'), body: card('這次來店已不在待給分名單中。'), cls: 'short' });
  const st = bondState(v.maidID, v.memberID), left = pendingRatings(v.maidID).filter(x => !U.rateFlowDay || x.day === U.rateFlowDay).length;
  const body = card(`<div class="row"><span class="grow stack" style="gap:2px"><b style="font-size:20px">${esc(guestName(v.memberID))}${contactBadge(v.memberID)}</b><span class="cap soft">#${esc(memberNoText(v.memberID))}・${esc(clockText(v.closedAt))} 結帳・${esc(money(v.total))}</span></span>${heartPill(st.score)}</div>`
    + (st.next ? `<div class="gate"><div class="row"><span class="grow">累積消費門檻</span>${okMark(st.spendOk)}</div><div class="row"><span class="grow">我的給分 ${st.score}／${st.next.score}</span>${okMark(st.scoreOk)}</div><div class="cap soft">下一階段：${esc(st.next.unlock)}</div></div>` : ''))
    + ratingChoices(v, true)
    + (maidBusy() ? `<div class="cap soft busy-note" id="rate-busy" style="text-align:center">送出中…完成前請不要關掉這頁</div>` : '')
    + `<div class="cap soft" style="text-align:center">給不給、給多少由你決定。${left > 1 ? `還有 ${left - 1} 位等你給分。` : ''}</div>`
    + `<div class="cap soft" style="text-align:center">${LIVE && v.firstTime !== false ? '選「稍後」會保留待辦，不會送出分數。' : '「暫不給分」＝這次來店不給分，之後不會再問；「稍後」＝先不處理，會留在女僕首頁的待辦。'}</div>`;
  return sheetFrame({ title: '來賓結帳了・要給分嗎？', left: tb('稍後', 'maidRateLater'), body, cls: 'short' });
}
/** 分組管理：新增／改名／換色／刪除（2026-12-04；刪組後組員變未分組、釘選保留） */
function sheetGuestGroups(sh) {
  const groups = guestGroupsOf(), list = myGuests(myMaid()?.id);
  const editing = sh.editId ? groups.find(g => g.id === sh.editId) : null;
  const rows = groups.length ? groups.map(g => `<div class="row" style="min-height:52px"><i style="width:14px;height:14px;border-radius:50%;background:${g.color};flex:none"></i><b class="grow">${esc(g.name)}</b><span class="cap soft">${list.filter(x => x.groupId === g.id).length} 位</span><button class="cbtn ghost"${act('editGuestGroup', g.id)}>編輯</button><button class="cbtn ghost" style="--b:var(--danger, #C62828)"${act('delGuestGroup', g.id)}>刪除</button></div>`).join(HR) : empty('folder', '還沒有分組');
  const palette = `<div class="row g8 wrap">${GUEST_GROUP_COLORS.map(hex => `<button aria-label="顏色 ${hex}"${act('pickGroupColor', hex)} style="width:34px;height:34px;border-radius:50%;background:${hex};border:3px solid ${sh.gcolor === hex ? 'var(--pink-deep)' : 'transparent'};box-shadow:0 0 0 1px var(--line)"></button>`).join('')}</div>`;
  const body = card(stitle('我的分組', groups.length) + rows)
    + card(`<b>${editing ? `編輯「${esc(editing.name)}」` : '新增分組'}</b><div class="field"><label for="f-sheet-gname">分組名稱（1–12 字）</label>${inp('sheet.gname', { ph: '例如 VIP、熟客' })}</div>${palette}`
      + (editing ? `<div class="row g8"><button class="btn primary grow"${act('saveGuestGroup')}><span>儲存</span></button><button class="btn secondary"${act('cancelGroupEdit')}><span>取消編輯</span></button></div>`
        : btn('新增分組', 'createGuestGroup', null, { ic: 'plus' })))
    + `<div class="cap soft">刪掉分組，組裡的來賓會變成未分組（釘選不會被取消）。分組和釘選是你自己的整理方式，只有你看得到。</div>`;
  return sheetFrame({ title: '來賓分組', left: tb('完成', 'closeSheet'), body });
}
function sheetMsLetter(sh) {
  const l = ownMaidLetter(sh.id); if (!l) return '';
  if (['待寫信', '已寫好', '寄存中', '已交信'].includes(l.status)) {
    const body = card(stitle('信紙') + contactInfo('主人', l.name || guestName(l.memberID), l.memberID) + info('會員編號', esc(l.memberID)) + info('收到', timeText(l.at)) + info('狀態', l.status)) +
      (l.status === '待寫信' ? card('請親手寫好給這位主人的信，再標記完成。') + btn(maidBusy() ? '送出中…' : '標記已寫好', 'maidLetterDone', l.id, { ic: 'check', cls: 'letter-done', dis: maidBusy() })
        : l.status === '已寫好' ? card('下次上班請把信帶來，交給店員放入「店內寄存」。')
        : l.status === '寄存中' ? card((/^\d{2}$/.test(l.storageNumber) ? info('保管號', esc(l.storageNumber)) : '') + '信已到店，主人下次來學院時出示會員條碼就能領取。')
        : card('已交信，無須再處理。'));
    return sheetFrame({ title: '書信', left: tb('返回', 'closeSheet'), body, cls: 'short' });
  }
  const sc = bondScore(l.maidID, l.memberID);
  const body = card(`<div class="row"><b class="grow" style="font-size:18px">${esc(guestName(l.memberID))}${contactBadge(l.memberID)}</b><span class="pill" style="background:var(--pink-pale);color:var(--pink-deep)">${esc(l.kind)}</span></div>${info('收到', timeText(l.at))}${info('狀態', l.status)}`)
    + (l.status === '待回信'
      ? card(`<b>回信要蓋的印章</b><div class="stamp" id="stamp-hint">${esc(stampText(stampFor(sc)))}</div><div class="cap soft">照這位來賓現在的好感（${sc}）。手寫回信、蓋好印章後再按下面的按鈕。</div>`) + btn(maidBusy() ? '送出中…' : '已手寫回信並蓋章', 'maidLetterDone', l.id, { ic: 'check', cls: 'letter-done', dis: maidBusy() })
      : card(`<b>已回信</b><div class="stamp">${esc(stampText(l.stamp))}</div><div class="cap soft">${esc(timeText(l.repliedAt))} 回信</div>`));
  return sheetFrame({ title: '書信', left: tb('返回', 'closeSheet'), body, cls: 'short' });
}
function sheetMsMsg(sh) {
  const x = msMsg(sh.id); if (!x) return '';
  const muted = LIVE ? liveG(x.memberID)?.muted === true : false;
  // 多媒體（2026-12-10）：media／replyMedia 是 { kind, url, durationMs }，url 是免 auth 的 capability URL
  const mediaHtml = (md, kind) => !md ? '' : md.kind === 'audio'
    ? `<audio controls src="${esc(md.url)}" style="width:100%;margin-top:6px"></audio>`
    : maidImageButton(kind, x.id, `<img src="${esc(md.url)}" alt="訊息照片" style="max-width:100%;border-radius:12px;margin-top:6px">`);
  const attach = sh.attach || null;
  const replyLen = (sh.reply || '').trim().length;
  const canSend = !maidBusy() && !sh.attachBusy && !sh.recording && (replyLen > 0 || !!attach) && replyLen <= 70;
  const attachHtml = !LIVE ? '' :
    (attach ? `<div class="row g8" style="margin-top:8px;align-items:flex-start">${attach.kind === 'image' ? maidImageButton('attach', sh.id, `<img src="${esc(attach.preview)}" alt="要附的照片" style="width:72px;height:72px;object-fit:cover;border-radius:10px">`) : `<audio controls src="${esc(attach.preview)}" style="flex:1;min-width:0"></audio>`}<button class="cbtn ghost"${act('maidMsgAttachClear')}>${attach.kind === 'image' ? '移除照片' : '刪除重錄'}</button></div>` : '')
    + (sh.attachBusy ? '<div class="cap soft" style="margin-top:6px">附件上傳中…</div>' : '')
    + (sh.recording ? `<div class="row g8" style="margin-top:8px"><span class="grow sub" style="color:var(--danger)">● 錄音中 ${sh.recSec || 0} 秒（上限 180 秒）</span><button class="cbtn"${act('maidMsgRecStop')}>停止</button></div>`
      : `<div class="row g8 wrap" style="margin-top:8px"><label class="cbtn ghost filebtn">${icon('image', 16)}附照片<input type="file" accept="image/*" data-photos="maidMsgPhoto"></label><button class="cbtn ghost"${act('maidMsgRecStart')}>${icon('volume-2', 16)}錄語音</button></div>`)
    + (sh.micDenied ? '<div class="cap" style="color:var(--danger);margin-top:6px">沒有麥克風權限，我沒辦法幫你錄音，先用文字回覆吧。</div>' : '');
  const body = card(`<b>${esc(guestName(x.memberID))}${contactBadge(x.memberID)}</b><div class="sub" style="font-size:17px">${esc(x.text)}</div>${mediaHtml(x.media, 'message')}<div class="cap soft">${esc(timeText(x.at))}・付費訊息</div>`)
    + ((x.reply || x.replyMedia) ? card(`<b>你的回覆</b>${x.reply ? `<div class="sub">${esc(x.reply)}</div>` : ''}${mediaHtml(x.replyMedia, 'reply')}`) : `<div class="mcomposer"><span class="mcomposer-field">${inp('sheet.reply', { ph: attach ? '回覆（可不填，最多 70 字）' : '回覆（1–70 字）', cls: 'mcomposer-input' })}</span><button class="mcomposer-send"${act('maidMsgReply', x.id)}${canSend ? '' : ' disabled'}>${icon('send', 16, 2.4)}<span>${maidBusy() ? '送出中…' : '送出'}</span></button></div><div class="mcomposer-count${replyLen > 70 ? ' over' : ''}">${replyLen}/70</div><div class="cap soft">回覆（可以不回，最多 70 字；可以附一張照片或一段語音）</div>${attachHtml}`)
    // 對話靜音（2026-12-09）：只在 LIVE 有真推播可言；靜音名單存後端跟女僕帳號走
    + (LIVE ? card(`<div class="row g8"><span class="grow stack" style="gap:2px"><b>對話靜音</b><span class="cap soft">${muted ? '已靜音：這位來賓的新訊息不會跳通知，待辦還是會進清單。' : '靜音後，這位來賓的新訊息不會跳通知，待辦還是會進清單。'}</span></span>${btn(muted ? '取消靜音' : '靜音', 'maidMsgMute', x.id, { cls: 'ghost' })}</div>`) : '');
  return sheetFrame({ title: '付費訊息', left: tb('返回', 'closeSheet'), body, cls: 'short' });
}

// 推播偏好（2026-12-09）：「更多」的推播／音效開關，存後端以帳號為單位（/auth/push-prefs，發送端照偏好擋）
const PUSH_PREFS = { loaded: false, loading: false, lastTry: 0, pushEnabled: true, soundEnabled: true };
function loadPushPrefs(force) {
  if (!LIVE || isMaidUser() || PUSH_PREFS.loading || (PUSH_PREFS.loaded && !force) || (!force && Date.now() - PUSH_PREFS.lastTry < 30000)) return;
  const login = U.user;
  PUSH_PREFS.loading = true; PUSH_PREFS.lastTry = Date.now();
  return liveFetch('/auth/push-prefs')
    .then(d => { if (login !== U.user) return; if (typeof d?.pushEnabled === 'boolean') PUSH_PREFS.pushEnabled = d.pushEnabled; if (typeof d?.soundEnabled === 'boolean') PUSH_PREFS.soundEnabled = d.soundEnabled; PUSH_PREFS.loaded = true; })
    .catch(() => { /* 讀不到先用預設全開顯示，30 秒後再試 */ })
    .finally(() => { if (login === U.user) { PUSH_PREFS.loading = false; render(); } });
}
async function savePushPrefs() {
  const login = U.user;
  try {
    const d = await liveFetch('/auth/push-prefs', { pushEnabled: PUSH_PREFS.pushEnabled, soundEnabled: PUSH_PREFS.soundEnabled });
    if (login !== U.user) return;
    if (typeof d?.pushEnabled === 'boolean') PUSH_PREFS.pushEnabled = d.pushEnabled;
    if (typeof d?.soundEnabled === 'boolean') PUSH_PREFS.soundEnabled = d.soundEnabled;
    PUSH_PREFS.loaded = true;
  } catch (e) { if (login !== U.user) return; show('failure', liveMessage(e)); loadPushPrefs(true); }
  render();
}

// ================= 更多 =================
const PRIVACY_URL = 'https://sci-maid.moe/privacy/ledger/';
function viewMore() {
  const u = U.user, extra = moreSectionsFor();
  let html = card(`<div class="t-title">${esc(u.displayName)}</div>${info('帳號', u.id)}${info('身分', maidIdentityLabel(u) ?? ROLE[u.role].label)}${!isMaidUser() && ROLE[u.role].summary ? `<div class="cap soft">${ROLE[u.role].summary}</div>` : ''}`);
  html += card(`<button class="switch" role="switch" id="ledger-sounds" aria-checked="${ledgerSoundEnabled()}"${act('toggleLedgerSound')}><span class="stack" style="gap:2px;text-align:left"><b>操作與前景待辦音效</b><span class="cap soft">${isMaidUser() ? '本機女僕帳號共用。關閉後，前景新待辦也不響。震動可在「我的資料」調整。' : '只套用到這台裝置上的此帳號。關閉後，前景新待辦也不響，震動仍依「我的資料」設定。鎖屏另由「通知音效」與系統控制。'}</span></span><span class="knob"></span></button>`);
  // 會員卡開關只給純 Coser 帳號（2026-12-08 Yume 定案）：女僕個人版面（isMaidUser）沒有「會員」頁，不顯示這顆無效開關
  if (isCoserUser() && !isMaidUser()) html += card(`<button class="switch" role="switch" aria-checked="${memberCardOn()}"${act('toggleMemberCard')}><span class="row g8 heavy" style="font-size:17px"><span style="color:var(--pink)">${icon('heart', 20)}</span>會員卡</span><span class="knob"></span></button>`);
  // 推播設定（2026-12-09）：存後端以帳號為單位；只在 LIVE 有真推播可言，示範模式不顯示
  if (LIVE && !isReviewStaff() && !isMaidUser()) {
    loadPushPrefs();
    const psw = (label, ic, on, action, dis) => `<button class="switch" role="switch" aria-checked="${on}"${dis ? ' disabled' : ''}${act(action)}><span class="row g8 heavy" style="font-size:17px"><span style="color:var(--pink)">${icon(ic, 20)}</span>${label}</span><span class="knob"></span></button>`;
    html += card(psw('推播通知', 'bell', PUSH_PREFS.pushEnabled, 'togglePushEnabled', false) + HR + psw('通知音效', 'volume-2', PUSH_PREFS.soundEnabled, 'togglePushSound', !PUSH_PREFS.pushEnabled));
    html += pushRegistrationCard();
  }
  // 限動發布（2026-12-12 Yume）：女僕個人帳號的「發布限動」放在「更多」底下
  if (isMaidUser()) html += card(`<button class="row" id="more-maidStory" style="width:100%;min-height:56px;gap:14px"${act('pushMaidStory')}><span style="color:var(--pink);width:32px;display:grid;place-items:center">${icon('image', 22)}</span><b class="grow" style="font-size:16px">限動發布</b><span class="soft">${icon('chevron-right', 18, 3)}</span></button>`, 'p10');
  if (extra.length) html += card(extra.map(s => `<button class="row" style="width:100%;min-height:56px;gap:14px"${act('pushSection', s)}><span style="color:var(--pink);width:32px;display:grid;place-items:center">${icon(SEC_ICON[s], 22)}</span><b class="grow" style="font-size:16px">${esc(secTitle(s))}</b><span class="soft">${icon('chevron-right', 18, 3)}</span></button>`).join(HR), 'p10');
  // 2026-12-12 Yume：「更多」不寫連到哪一組 Notion（測試／正式），只留更新時間和重新整理
  if (LIVE) {
    const m = LIVE.refreshedAt ? Math.max(0, Math.round((nowMs() - LIVE.refreshedAt) / 60000)) : null;
    html += card(`<div class="row g8">${icon('circle-check', 18, 2.4)}<span class="grow"><b>資料更新</b><span class="cap soft" style="display:block">${m != null ? `${m ? m + ' 分鐘前' : '剛剛'}更新・` : ''}每 5 分鐘自動更新</span></span><button class="cbtn ghost" id="more-live-refresh"${act('liveRefreshNow')}${LIVE.refreshing ? ' disabled' : ''}>${LIVE.refreshing ? '更新中…' : '重新整理'}</button></div>`);
  }
  // 2026-12-05：拿掉「Coser 登入帳號」設密碼卡——帳號密碼由後台直接分配，App 不設密碼、不建帳號
  if (!LIVE) html += card(`<b>資料管理</b><div class="cap soft">資料存在這個瀏覽器，登出、重新整理都會保留。重設會清掉在網頁上做過的所有操作，回到一開始的資料。</div><div class="row g8 wrap">${FB.db ? `<button class="cbtn ghost"${act('openFeedback')}>${icon('message-square-text', 16)}意見回饋</button>` : ''}<button class="cbtn ghost" style="--b:var(--orange-deep)"${act('askReset')}>${icon('rotate-ccw', 16)}重設資料</button></div>`);
  if (LIVE && role() === 'coser' && !isMaidUser() && !CLAIMS.mine && !CLAIMS.mineError && !CLAIMS.loading) loadClaimsMine();
  if (LIVE && role() === 'company' && !CLAIMS.review && !CLAIMS.reviewError && !CLAIMS.reviewLoading) loadClaimsReview();
  html += AcademyMusic.entry();
  if (LIVE && !isReviewStaff()) html += card(`<button class="row" style="width:100%;min-height:52px"${act('openPasswordSheet')}><span style="color:var(--pink)">${icon('lock', 22)}</span><b class="grow" style="text-align:left">更改密碼</b>${icon('chevron-right', 18, 3)}</button>`, 'p8');
  if (!isMaidUser()) html += btn('登出', 'askSignOut', null, { kind: 'secondary', ic: 'log-out', style: '--b:var(--danger)' });
  html += `<div style="text-align:center"><a class="link" href="${PRIVACY_URL}" target="_blank" rel="noopener noreferrer">隱私權政策</a></div>`;
  html += `<div class="cap soft" style="text-align:center">${IN_APP ? 'Yumeverse 夢次元 App' : '希恩絲學院・現場記帳'}</div>`;
  return { title: '更多', html, cls: 'narrowcol' };
}
// ================= 彈出畫面 =================
function sheetFrame({ title, left = '', right = '', body, footer = '', cls = '' }) {
  const sh = U.sheet;
  const personal = isMaidUser() && !U.confirm;
  return `<div class="backdrop"${act('closeSheet')}><div class="sheet ${cls}" id="sh-${sh.type}" role="dialog" aria-modal="true" aria-label="${esc(title)}"${act('noop')}>
    <div class="sheet-h"${personal ? ' style="grid-template-columns:auto minmax(0,1fr) auto;gap:4px"' : ''}><div class="l">${left}</div><h2>${esc(title)}</h2><div class="r">${right}${personal ? maidSignOutButton() : ''}</div></div>
    <div class="sheet-b" id="sb-${sh.type}-${sh.step || 0}-${sh.done || sh.finished ? 'done' : 'form'}">${dutySheet(sh) ? maidDutyBanner() : ''}${body}</div>${footer ? `<div class="sheet-f">${footer}</div>` : ''}</div></div>`;
}
const stepHead = (no, title) => `<div class="row g8"><span class="stepno">${no}</span><b style="font-size:17px">${esc(title)}</b></div>`;
function stepHeader(cur, total, title, hint) {
  return `<div class="stack g8"><div class="steps">${Array.from({ length: total }, (_, i) => `<i class="${i < cur ? 'on' : ''}"></i>`).join('')}</div><span class="cap heavy" style="color:var(--pink-deep)">步驟 ${cur}／${total}</span><div class="t-big">${esc(title)}</div></div>`;
}
function viewSheet() {
  const sh = U.sheet;
  if (isMaidUser() && !maidSheetAllowed(sh)) {
    return '';
  }
  switch (sh.type) {
    case 'shopInteraction': return ShopInteraction.sheet();
    case 'academyMusic': return AcademyMusic.sheet();
    case 'storage': return storageSheet();
    case 'linePhoto': return photoSheet();
    case 'maidRate': return sheetMsRate(sh);
    case 'guestGroups': return sheetGuestGroups(sh);
    case 'rankTable': return sheetRankTable();
    case 'maidLetter': return sheetMsLetter(sh);
    case 'maidMsg': return sheetMsMsg(sh);
    case 'chekiDeliver': return sheetChekiDeliver(sh);
    case 'guestInfo': return sheetGuestInfo(sh);
    case 'addonConfirm': return sheetAddonConfirm(sh);
    case 'claimForm': return sheetClaimForm(sh);
    case 'claimReject': return sheetClaimReject(sh);
    case 'password': return sheetPassword(sh);
    case 'todoRedeemPick': return sheetTodoRedeemPick(sh);
    case 'calendar': return sheetCalendar(sh);
    case 'payment': return sheetPayment(sh);
    case 'settle': return sheetSettle(sh);
    case 'cash': return sheetCash(sh);
    case 'lend': return sheetLend(sh);
    case 'return': return sheetReturn(sh);
    case 'venue': return sheetVenue(sh);
    case 'venueDetail': return sheetVenueDetail(sh);
    case 'productOrder': return sheetProductOrder(sh);
    case 'product': return sheetProduct(sh);
    case 'restock': return sheetRestock(sh);
    case 'count': return sheetCount(sh);
    case 'series': return sheetSeries(sh);
    case 'member': return sheetMember(sh);
    case 'shopMember': return sheetShopMember(sh);
    case 'shopTopup': return sheetShopTopup(sh);
    case 'feedback': return sheetFeedback(sh);
    case 'menuCur': return sheetMenuCurrency(sh);
    case 'profile': return sheetProfile(sh);
    case 'seat': return sheetSeat(sh);
    case 'seatPay': return sheetSeatPay(sh);
    case 'seatOpen': return sheetSeatOpen(sh);
    case 'seatBind': return sheetSeatBind(sh);
    case 'seatRedeem': return sheetSeatRedeem(sh);
    case 'maidSeatOpen': return sheetMaidSeatOpen(sh);
    case 'maidSeatDetail': return sheetMaidSeatDetail(sh);
    case 'bdayCheck': return sheetBirthdayCheck(sh);
    case 'shopCash': return sheetShopCash(sh);
    case 'maidForm': return sheetMaidForm(sh);
    case 'avail': return sheetAvail(sh);
    case 'leave': return sheetLeave(sh);
    case 'scheduleHistory': return sheetScheduleHistory(sh);
    case 'slot': return sh.day < scheduleToday() ? sheetSlotView(sh) : sheetSlot(sh);
    case 'slotView': return sheetSlotView(sh);
    case 'maidProfile': return sheetMaidProfile(sh);
    case 'credit': return sheetCredit(sh);
  }
  return '';
}

// ----- 店鋪座位：懸浮視窗（加購、續座、結帳） -----

// SHOP- 由後端定價、判斷資格，僅投影在座位帳單。不得用基礎加購增減、完成或重寫。
const seatShopIDs = ['letter-paper', 'confession-paper', 'magic-sparkle', 'magic-disdain'];
const seatShopDetail = a => /^SHOP-[0-9a-f]{32}$/.test(a?.id || '');
const seatShopEnabled = ss => !!(isMemberCodeShape(ss?.memberID) && LIVE?.token && !LIVE.mustChange && !isReviewStaff() && !LIVE.token.startsWith('rs1_') && (U.user?.role === 'shopManager' || maidOf(U.user)));
const seatShopTitle = kind => kind === 'item' ? '道具加購' : '專屬互動';
const seatShopPath = '/link/shop/seat-shop';
const seatShopHas = ss => !!ss?.addOns?.some(seatShopDetail);
const seatShopCanCancel = a => !!(seatShopDetail(a) && a.shopCancelable && (U.user?.role === 'shopManager' || maidOf(U.user)?.id === a.maidID));
const seatShopPayments = ss => seatShopHas(ss) ? ['cash', 'transfer', 'linePay'] : SEAT_PAY;
const seatShopBillKey = ss => JSON.stringify([
  ss.id, ss.seatID, ss.memberID, !!ss.reviewMemberBound, ss.startedAt, ss.endsAt, ss.openFee, ss.plan, ss.plan520MaidID,
  seatTotal(ss), (ss.extensions || []).map(e => [Math.floor(e.at / 60000), e.minutes, e.price]), // 續座時間存檔只到分鐘，比對也只看到分鐘
  ss.addOns.map(a => JSON.stringify([a.id, a.kind, a.name, a.quantity, a.unitPrice, a.maidID])).sort()
]);
const seatBillValid = ss => !!ss && !ss.closedAt && !ss.departedAt && !ss.billUncertain && Number.isSafeInteger(seatTotal(ss)) && seatTotal(ss) >= 0 &&
  !addonNeedsRefresh(ss.id) && (!seatShopHas(ss) || seatShopEnabled(ss));
function reopenSeatBill(sh, reason = '帳單有變動，請重開帳單核對。') {
  if (sh !== U.sheet) return;
  U.confirm = null;
  const same = seatSession(sh.id)?.id === sh.recordID;
  if (sh.type === 'seatPay') stopSeatCamera(seatCamera);
  U.sheet = same ? { type: 'seat', id: sh.id, recordID: sh.recordID, step: 'menu' } : null;
  show('failure', reason + (sh.type === 'seatPay' ? ' 若已收款，請先核帳，勿重複收款。' : ''));
  render();
}
const SEAT_BILL_OFFLINE = '暫時拿不到後端最新的資料，下面的金額是這台目前的紀錄，請再跟客人核對一次。';
const SEAT_BILL_CHANGED = '入座、會員、帳單明細或金額已變動，請重開帳單核對。';
const SEAT_BILL_UNAVAILABLE = '帳單明細或應收無法核對，請連線後重開帳單。';
function seatBillPending(ss) {
  const matches = ref => Array.isArray(ref) ? ref.includes(ss.id) : ref === ss.id;
  return liveMine().some(op => op.expectedSeatRecordId === ss.id ||
    (op.db === 'seatRecords' && (op.key === ss.id || op.fields?.['座位紀錄編號'] === ss.id)) ||
    (op.db === 'seatAddOns' && (matches(op.relations?.['座位紀錄']) || matches(op.fields?.['座位紀錄']) ||
      ss.addOns.some(a => a.id && (a.id === op.key || a.id === op.fields?.['明細ID'])))));
}
// 連線失敗與「後端已經回覆，這筆不能核價」分開。帳號、權限及業務拒絕不可走離線流程。
async function seatBillRead(load) {
  let timer;
  try {
    return await Promise.race([load(), new Promise(resolve => {
      timer = setTimeout(() => resolve(undefined), 8000);
    })]);
  } catch (e) {
    if (e?.status && e.status < 500 && e.status !== 408) throw new Error(liveMessage(e));
    return undefined;
  } finally { clearTimeout(timer); }
}
async function seatBillSnapshot(ss, billKey, current) {
  // 有其他桌尚未送完時，不用整份快照蓋掉本機待送，也不等其他桌。只拿遠端的這筆座位核對。
  if (!liveMine().length && !LIVE.sending && !LIVE.refreshing) return seatBillRead(() => liveFreshen());
  const snap = await seatBillRead(() => liveFetch('/snapshot'));
  const tables = snap?.tables;
  if (!Array.isArray(tables?.['座位紀錄']) || !Array.isArray(tables['座位加購明細'])) return false;
  const remote = shopFromNotion(k => tables[k] || []).sessions[ss.seatID];
  if (!current() || !seatBillValid(remote) || remote.id !== ss.id) throw new Error(SEAT_BILL_CHANGED);
  if (seatShopBillKey(remote) !== billKey) {
    // 同筆入座確有變動，讓店員可以用新明細重開。不動別桌、已換客或核對中又有本機寫入的桌次。
    if (seatSession(ss.seatID) === ss && seatShopBillKey(ss) === billKey && !seatBillPending(ss)) {
      seatBoard().sessions[ss.seatID] = remote;
      liveSave();
    }
    throw new Error(SEAT_BILL_CHANGED);
  }
  return true;
}
// 開帳和送出前各核對一次。一般桌斷線時保留原已確認的版本，等 /ops 再核價。SHOP 桌必須完整核對。
async function checkSeatBill(sh, billKey) {
  const owner = U.user, token = LIVE?.token, id = sh.id;
  const current = () => U.sheet === sh && U.user === owner && LIVE?.token === token && !LIVE?.mustChange;
  const checkLocal = () => {
    const ss = seatSession(id);
    if (!current() || !seatBillValid(ss) || ss.id !== sh.recordID || seatShopBillKey(ss) !== billKey)
      throw new Error(SEAT_BILL_CHANGED);
    if (LIVE && seatBillPending(ss)) throw new Error('本桌還有資料待送，請同步後再核對。');
    return ss;
  };
  const before = seatSession(id);
  if (LIVE && (!token || !current() || !before)) throw new Error(SEAT_BILL_UNAVAILABLE);
  if (LIVE && seatBillPending(before)) throw new Error('本桌還有資料待送，請同步後再核對。');
  const fresh = !LIVE || await seatBillSnapshot(before, billKey, current);
  const ss = checkLocal();
  const due = seatTotal(ss), result = { billKey, checkedDue: due, services: [], offline: !fresh };
  if (!LIVE) return result;
  const shop = seatShopHas(ss), review = isReviewStaff() || token.startsWith('rs1_');
  if (!fresh && (shop || review)) throw new Error(SEAT_BILL_UNAVAILABLE);
  if (review) {
    if (!isReviewStaff() || !token.startsWith('rs1_') || id !== 'A1' || shop) throw new Error(SEAT_BILL_UNAVAILABLE);
    const d = await seatBillRead(() => liveFetch('/link/shop/todos'));
    if (d?.ok !== true || d.reviewOnly !== true || !Array.isArray(d.groups)) throw new Error(SEAT_BILL_UNAVAILABLE);
    result.services = d.groups.flatMap(g => (g.services || []).filter(s => s.seat === id && s.kind === 'addon' && s.memberCode === ''));
  } else {
    const [quote, detail] = await Promise.all([
      seatBillRead(() => liveFetch('/link/shop/seat-pending?seat=' + encodeURIComponent(id))),
      seatIs520(ss) ? seatBillRead(() => liveFetch('/link/shop/seat-statement?seatRecordId=' + encodeURIComponent(ss.id))) : null
    ]);
    if (quote === undefined) {
      result.offline = true;
      result.billVersion = sh.billVersion;
    } else {
      // 明示 null 包含已結帳、換客、重複或不完整的資料，不能套用離線例外。
      if (quote?.seat !== id || quote.seatRecordId !== ss.id || !Number.isSafeInteger(quote.due) ||
          !Array.isArray(quote.services)) throw new Error(SEAT_BILL_UNAVAILABLE);
      if (quote.due !== due) throw new Error(SEAT_BILL_CHANGED);
      if ('billVersion' in quote && (typeof quote.billVersion !== 'string' || !quote.billVersion.trim()))
        throw new Error(SEAT_BILL_UNAVAILABLE);
      result.quoted = true;
      result.billVersion = quote.billVersion;
      result.services = quote.services;
    }
    if (seatIs520(ss)) {
      const plan = detail?.plan520;
      if (detail != null && (detail.ok !== true || detail.seatRecordId !== ss.id || detail.seat !== id ||
          (detail.status != null && detail.status !== '使用中'))) throw new Error(SEAT_BILL_CHANGED);
      if (plan?.bound == null || (plan.bound === true && (typeof plan.maidId !== 'string' || !plan.maidId.trim()))) {
        result.offline = true;
      } else {
        if (typeof plan.bound !== 'boolean') throw new Error(SEAT_BILL_UNAVAILABLE);
        result.plan520 = plan;
        result.planMaid = plan.bound ? plan.maidId : null;
      }
    }
  }
  checkLocal();
  if (result.offline && shop) throw new Error(SEAT_BILL_UNAVAILABLE);
  if (sh.type === 'seatPay' && (sh.checkedDue !== due || (sh.quoted && sh.billVersion !== result.billVersion) ||
      (sh.planMaid && result.planMaid && sh.planMaid !== result.planMaid) || result.plan520?.bound === false))
    throw new Error(SEAT_BILL_CHANGED);
  return result;
}
const seatShopCurrent = (sh, w) => {
  const ss = seatSession(sh.id);
  return U.sheet === sh && sh.shop === w && w && w.user === U.user?.id && w.gen === LIVE?.gen &&
    seatShopEnabled(ss) && ss.id === w.seatRecordId && ss.memberID === w.memberCode;
};
// SHOP 加購只記 requestId，收款原單另存，兩者均不進自動補送。
const seatShopPending = new Map();
// 店鋪仍用原來的收款本機鍵。個人原單走本人加密帳務，12 初版分頁鍵只用來移轉。
const personalOrderPrefix = 'yv-maid-order-v12:';
const personalOrderScope = () => ledgerPersonal(U.user) ? personalOrderPrefix + JSON.stringify([U.user.id, U.user.coserID]) + ':' : '';
function orderStore() {
  if (!ledgerPersonal(U.user)) return localStorage;
  const orders = ledgerQueue?.vault?.orders;
  if (!orders) throw new Error(maidLedgerWarning);
  const keys = [...orders.keys()];
  return { length: keys.length, key: i => keys[i], getItem: k => orders.get(k) ?? null };
}
function personalOrderNotes() {
  if (!ledgerPersonal(U.user) || !LIVE?.token) return [];
  const result = [], prefix = seatShopPayKey('');
  try {
    const store = orderStore();
    for (let i = 0; i < store.length; i++) {
      const key = store.key(i);
      if (!key?.startsWith(prefix)) continue;
      const retry = seatShopRetry(key.slice(prefix.length));
      if (retry?.by === U.user.id && retry.op?.opId)
        result.push(`${retry.op.key}／${retry.op.opId}／${retry.op.fields?.合計} 元，請先查原單，勿重複收款。`);
    }
  } catch { /* 不影響登入。 */ }
  return result;
}
function saveSeatPayment(id, saved) {
  const key = seatShopPayKey(id);
  if (!ledgerPersonal(U.user)) return persistRows(key, saved);
  if (!maidLedgerReady() || saved.by !== U.user.id || saved.api !== LIVE.api || saved.op?.key !== id ||
      !saved.op.opId || saved.op.fields?.結帳帳號 !== U.user.id || ledgerQueue.vault.orders.has(key)) return false;
  ledgerQueue.vault.orders.set(key, JSON.stringify(saved));
  return savePersonalQueue(U.user, LIVE.outbox, LIVE.rejected);
}
function seatShopToken(key, update) {
  if (ledgerPersonal(U.user)) {
    const v = ledgerQueue?.vault;
    if (!v) return null;
    const name = v.tokenPrefix + key;
    if (update === undefined) return v.orders.get(name) || null;
    if (!maidLedgerReady()) return null;
    if (update) v.orders.set(name, update); else v.orders.delete(name);
    return savePersonalQueue(U.user, LIVE.outbox, LIVE.rejected) ? update : null;
  }
  const name = personalOrderScope() + 'seat-order-v46:' + key;
  if (update !== undefined) {
    if (update) seatShopPending.set(name, update); else seatShopPending.delete(name);
    try { if (update) sessionStorage.setItem(name, update); else sessionStorage.removeItem(name); } catch (_) {}
    return update;
  }
  try { return seatShopPending.get(name) || sessionStorage.getItem(name); } catch (_) { return seatShopPending.get(name); }
}
function seatShopUUID() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = b[6] & 15 | 64;
  b[8] = b[8] & 63 | 128;
  return Array.from(b, (v, i) => ([4, 6, 8, 10].includes(i) ? '-' : '') + v.toString(16).padStart(2, '0')).join('');
}
function seatShopOrderKey(w) { return JSON.stringify([w.seatRecordId, w.item.kind, w.item.id, w.maid.id, w.item.amount]); }
// 名單由後端依當下班別核對。品項與人選都按識別碼匹配，不能用舊的陣列位置改派。
const seatShopShiftItem = x => x?.kind === 'item' && ['letter-paper', 'magic-sparkle', 'magic-disdain'].includes(x.id);
async function seatShopOpen(sh, kind, chosen, maid) {
  const ss = seatSession(sh.id);
  if (!seatShopEnabled(ss) || !['item', 'interact'].includes(kind) || sh.shop?.busy) return;
  sh.step = 'seatShop';
  const w = sh.shop = { seatRecordId: ss.id, memberCode: ss.memberID, kind, user: U.user.id, gen: LIVE.gen, loading: true };
  render();
  try {
    const d = await liveFetch(seatShopPath + '?seatRecordId=' + encodeURIComponent(ss.id));
    if (!seatShopCurrent(sh, w)) return;
    if (d?.ok !== true || d.seatRecordId !== ss.id || d.memberCode !== ss.memberID || d.currency !== 'TWD' || !Array.isArray(d.items)) {
      w.error = '座位或會員資料已變動，請重新整理。'; return;
    }
    w.items = d.items.filter(x => x?.kind === kind && typeof x.id === 'string' && x.id && typeof x.name === 'string' &&
      x.name.trim() && !/愛須|cosplay/i.test(x.name) && (kind !== 'item' || seatShopIDs.includes(x.id)) &&
      Number.isSafeInteger(x.amount) && x.amount > 0 && Array.isArray(x.maids)).map(x => ({
        id: x.id, name: x.name, amount: x.amount, kind,
        maids: x.maids.filter(m => m && typeof m.id === 'string' && m.id && typeof m.name === 'string' && m.name.trim()).map(m => ({ id: m.id, name: m.name }))
      }));
    if (chosen) {
      const matches = w.items.filter(x => x.id === chosen.id);
      if (matches.length !== 1 || matches[0].amount !== chosen.amount || matches[0].name !== chosen.name) {
        w.items = null; w.error = '品項或價格已變動，請重新選擇。'; return;
      }
      w.item = matches[0];
      if (maid) {
        const candidates = w.item.maids.filter(m => m.id === maid.id);
        if (candidates.length !== 1 || candidates[0].name !== maid.name) {
          w.error = '可選女僕已更新，請重新選擇。'; return;
        }
        w.maid = candidates[0]; w.retry = !!seatShopToken(seatShopOrderKey(w));
      }
    }
  } catch (e) { w.error = liveMessage(e); }
  finally { w.loading = false; if (U.sheet === sh && sh.shop === w) render(); }
}
function seatShopSheet(sh) {
  const w = sh.shop;
  const title = seatShopTitle(w.kind);
  const shell = body => sheetFrame({ title, left: tb('返回', 'seatShopBack', null, w.busy), right: tb('關閉', 'closeSheet', null, w.busy), body, cls: 'short seat-sheet' });
  if (!seatShopCurrent(sh, w)) return shell(empty('armchair', '座位或綁定會員已變動，請返回座位圖再確認。'));
  if (w.loading) return shell(card('正在確認會員與可選項目…'));
  const head = `<div class="row g8"><b style="font-size:21px">${esc(sh.id)}</b><span class="pill" style="color:var(--green-deep);background:var(--green-pale)">已綁定</span><span class="sub soft num">會員 ${esc(memberNoText(w.memberCode))}</span></div>`;
  const error = w.error ? `<div class="sub bold" role="alert" style="color:var(--danger)">${esc(w.error)}</div>` : '';
  if (!w.items) return shell(head + error + btn('重新讀取', 'seatShopReload', null, { kind: 'secondary' }));
  const note = `<div class="cap soft">記入本桌，結帳時一起付，不扣儲值餘額。金額為新台幣（TWD）。</div>`;
  if (!w.item) {
    const list = w.items.map((x, i) => `<button class="row g8" style="width:100%;min-height:58px;text-align:left" ${act('seatShopPick', i)}><span style="color:var(--pink-deep)">${icon(x.id.endsWith('paper') ? 'mail' : 'sparkles', 22)}</span><b class="grow" style="min-width:0;overflow-wrap:anywhere">${esc(x.name)}</b><b class="num">${money(x.amount)}</b>${icon('chevron-right', 16, 3)}</button>`);
    return shell(head + card(stitle(w.kind === 'item' ? '選擇道具' : '選擇互動', list.length) + (list.join(HR) || empty('package', '目前沒有可加購的項目'))) + note);
  }
  const x = w.item, line = `<div class="row g8"><b class="grow" style="font-size:19px;overflow-wrap:anywhere">${esc(x.name)}</b><b class="num" style="color:var(--pink-deep);font-size:19px">${money(x.amount)}</b></div>`;
  if (!w.maid) {
    const maids = x.maids.map((m, i) => `<button class="row g8" style="width:100%;min-height:54px;text-align:left" ${act('seatShopMaid', i)}><span style="color:var(--pink-deep)">${icon('user-round', 19)}</span><b class="grow" style="min-width:0;overflow-wrap:anywhere">${esc(m.name)}</b>${icon('chevron-right', 16, 3)}</button>`);
    return shell(head + card(line) + error + card(stitle('選擇女僕', maids.length) + (maids.join(HR) || empty('user-round', '這位會員目前沒有符合條件的女僕，無法加購。'))) +
      (maids.length ? '' : btn('返回選擇其他項目', 'seatShopBack', null, { kind: 'secondary' })));
  }
  const explanation = w.kind === 'item' ? (x.id === 'letter-paper' ? '付款後通知女僕寫信。信寄存到店後，主人下次來學院時出示會員條碼就能領取。' : '會加入「我的道具」。要當場使用，請另外掃描使用碼。') : '';
  return shell(head + card(stitle('確認加購') + line + info('女僕', esc(w.maid.name)) + info('數量', '1') + HR + info('本次加購', money(x.amount))) +
    note + (explanation ? `<div class="sub">${explanation}</div>` : '') + error +
    (w.blocked ? btn('重新讀取', 'seatShopReload', null, { kind: 'secondary' }) :
     btn(w.busy ? '確認中…' : w.retry ? '重試原單' : '確認加購 ' + money(x.amount), 'seatShopSubmit', null, { dis: w.busy, ic: 'check' })));
}
async function seatShopSubmit() {
  const sh = U.sheet, w = sh?.shop;
  if (!w?.maid || w.busy || w.blocked || !seatShopCurrent(sh, w)) return;
  const key = seatShopOrderKey(w), login = U.user, token = LIVE.token;
  const active = () => login === U.user && token === LIVE.token && !ledgerTabChanged();
  w.busy = true; w.error = ''; render();
  try {
    const requestId = seatShopToken(key) || seatShopToken(key, seatShopUUID());
    if (ledgerPersonal(login)) {
      if (!requestId || !await maidLedgerSaved()) { w.error = maidLedgerWarning; return; }
      if (!active() || !seatShopCurrent(sh, w)) return;
    }
    const d = await liveFetch(seatShopPath, { seatRecordId: w.seatRecordId, memberCode: w.memberCode,
      kind: w.kind, itemId: w.item.id, maidId: w.maid.id, requestId, amount: w.item.amount });
    if (d?.ok !== true || !seatShopDetail({ id: d.detailId }) || d.amount !== w.item.amount) throw new Error();
    if (!active()) return;
    seatShopToken(key, null);
    if (w.user !== U.user?.id || w.gen !== LIVE?.gen) return;
    const ok = await liveFreshen();
    w.gen = LIVE.gen;
    if (!seatShopCurrent(sh, w)) return;
    sh.shop = null; sh.step = 'statement'; sh.stmt = null; sh.stmtError = null;
    show(ok ? 'success' : 'info', ok ? `${w.item.name}已加在 ${sh.id}，${money(w.item.amount)}` : '加購已成立，尚未更新座位。請重新整理，不要再下單。');
  } catch (e) {
    if (e.status >= 400 && e.status < 500 && e.status !== 408) {
      if (active()) seatShopToken(key, null); w.blocked = true; w.error = liveMessage(e);
    } else { w.retry = true; w.error = '還沒確認這一筆的結果，請重試原單，避免重複加購。'; }
  } finally { w.busy = false; if (U.sheet === sh) render(); }
}
async function seatShopCancel(sh, ss, detailId) {
  if (U.sheet !== sh || sh.shopCancel || !seatShopEnabled(ss) || seatSession(sh.id)?.id !== ss.id || !seatShopDetail({id:detailId})) return;
  const gen = LIVE.gen;
  sh.shopCancel = detailId; render();
  try {
    const d = await liveFetch(seatShopPath + '/cancel', { seatRecordId: ss.id, detailId });
    if (d?.ok !== true || d.detailId !== detailId) throw new Error();
    if (typeof invalidateStats === 'function') invalidateStats();
    if (LIVE.gen !== gen) return;
    const ok = await liveFreshen();
    if (U.sheet === sh) show(ok ? 'success' : 'info', ok ? '已取消加購' : '已取消，請重新整理座位。');
  } catch (e) { if (U.sheet === sh) { show('failure', liveMessage(e)); if (e.status === 409) await liveFreshen(); } }
  finally { if (U.sheet === sh) { sh.shopCancel = null; sh.stmt = null; sh.stmtError = null; render(); } }
}
function seatShopStatementRow(sh, ss, line) {
  const a = ss.addOns.find(a => a.id === line.detailId);
  const can = line.cancellable === true && seatShopCanCancel(a) && seatShopEnabled(ss);
  const name = [line.label, line.maidName].filter(Boolean).join('・');
  return `<div class="row g8"><span class="grow stack" style="min-width:0;gap:4px"><b class="sub">${esc(name)}</b><span class="cap soft">${seatShopTitle(line.addonKind)}・本桌付款</span></span><b class="num">${money(line.amount)}</b>` +
    (can ? `<button class="cbtn ghost"${act('seatShopCancel', line.detailId)}${sh.shopCancel ? ' disabled' : ''}>取消加購</button>` : '<span class="cap soft">不可取消</span>') + '</div>';
}

// SHOP 收款與加購分開。先存妥原付款操作與核對資料，換分頁或重登仍然只能由原帳號重試原單。
const seatShopPayKey = id => personalOrderScope() + 'seat-checkout-r2:' + LIVE.api + ':' + id;
function seatShopRetry(id) {
  if (!LIVE) return null;
  try {
    const saved = orderStore().getItem(seatShopPayKey(id));
    const legacy = seatShopToken('pay:' + id);
    if (saved === null) return legacy ? { legacy: true } : null;
    const retry = JSON.parse(saved);
    if (!retry?.op?.opId || (legacy && legacy !== retry.op.opId)) return { broken: true };
    return retry;
  } catch { return { broken: true }; }
}
function seatShopForget(id, opId) {
  if (seatShopRetry(id)?.op?.opId !== opId) return;
  if (ledgerPersonal(U.user)) {
    if (!maidLedgerReady()) return;
    ledgerQueue.vault.orders.delete(seatShopPayKey(id));
  } else lsSet(seatShopPayKey(id), null);
  seatShopToken('pay:' + id, null);
}
// 後端已入帳但回覆遺失時，只有同帳號的完整已結帳紀錄能清掉原收款。過期和缺列都不是收據。
function seatShopReconcile(rows) {
  if (!U.user || !LIVE?.token || !Array.isArray(rows) || !rows.length) return;
  const prefix = seatShopPayKey('');
  try {
    const store = orderStore();
    for (let i = store.length - 1; i >= 0; --i) {
      const key = store.key(i);
      if (!key?.startsWith(prefix)) continue;
      const id = key.slice(prefix.length), retry = seatShopRetry(id), op = retry?.op;
      if (!op || op.key !== id || retry.by !== U.user.id || retry.api !== LIVE.api || !op.fields) continue;
      const found = rows.filter(r => r['座位紀錄編號'] === id);
      const row = found[0];
      if (found.length === 1 && row['狀態'] === '已結帳' && row['結帳時間'] && row['結帳帳號'] === retry.by &&
          row['座位'] === op.fields['座位'] && memberCodeFromDb(row['會員編號']) === op.fields['會員編號'] &&
          row['合計'] === op.fields['合計'] && row['收款方式'] === op.fields['收款方式']) seatShopForget(id, op.opId);
    }
  } catch { /* 本機儲存無法讀取時保留原單，不影響重讀。 */ }
}
function seatShopMatches(retry, bill, ss) {
  const op = retry?.op;
  return !!op && retry.by === U.user?.id && retry.api === LIVE.api && seatShopHas(ss) &&
    retry.billKey === bill.billKey && retry.planMaid === bill.planMaid && !bill.offline && bill.quoted &&
    Number.isSafeInteger(retry.closedAt) && seatShopPayments(ss).includes(retry.payment) &&
    op.kind === 'row' && op.db === 'seatRecords' && typeof op.opId === 'string' && !!op.opId &&
    op.expectedSeatRecordId === ss.id && op.key === ss.id && op.expectedBillVersion === bill.billVersion &&
    op.fields?.['座位'] === ss.seatID && op.fields['狀態'] === '已結帳' && op.fields['會員編號'] === ss.memberID &&
    op.fields['合計'] === bill.checkedDue && op.fields['結帳帳號'] === U.user.id &&
    op.fields['收款方式'] === PAY[retry.payment].label;
}
// 含 SHOP- 的帳單必須等原 /ops 回覆成功。重載後也要重新讀取使用中的座位與報價，人工重送，不再次收款。
async function seatShopCheckout(sh, ss) {
  if (sh.busy || sh.finished) return;
  const owner = U.user, token = LIVE.token;
  const active = () => U.user === owner && LIVE.token === token && U.sheet === sh;
  const send = async () => {
    if (!active()) return;
    if (maidDutyAction('seatDoCheckout') && !maidDutyGuard()) return;
    if (!seatShopEnabled(ss) || sh.billKey !== seatShopBillKey(ss) || !seatShopPayments(ss).includes(sh.payment) ||
        seatSession(sh.id) !== ss || !seatBillValid(ss) || seatBillPending(ss) || sh.offline || !sh.quoted)
      return reopenSeatBill(sh, '帳單已變動或尚未同步，請返回重新核對。');
    const retry = seatShopRetry(ss.id);
    if (sh.payRetry ? (!seatShopMatches(retry, sh, ss) || retry.op.opId !== sh.retryOpId ||
        retry.payment !== sh.payment || (retry.op.fields['載具'] || '') !== carrierNorm(sh.carrier)) : !!retry)
      return reopenSeatBill(sh, '原單已變動，請先核對原收款結果。');
    const r = perform(() => seatCheckout(sh.id, sh.payment, U.user, '', retry?.closedAt ?? nowMs(), '', sh.carrier || '', true));
    if (!r) { render(); return; }
    const raw = shopToNotion({ maids: [], sessions: {}, history: [r] })['座位紀錄'][0];
    const fields = Object.fromEntries(Object.entries(raw).filter(([k, v]) => v != null && ![...SHOP_SETTLE_COLS, '登記已收帳號'].includes(k)));
    const op = { kind: 'row', opId: retry?.op.opId ?? liveOpID('seatRecords'), db: 'seatRecords', key: r.id, expectedSeatRecordId: ss.id, fields };
    if (sh.billVersion) op.expectedBillVersion = sh.billVersion;
    if (retry) {
      if (JSON.stringify(op) !== JSON.stringify(retry.op)) return reopenSeatBill(sh, '與原結帳資料不符，請先查原單。');
    } else {
      const saved = { by: owner.id, api: LIVE.api, billKey: sh.billKey, planMaid: sh.planMaid, payment: r.payment, closedAt: r.closedAt, op };
      if (!saveSeatPayment(ss.id, saved))
        return reopenSeatBill(sh, '原結帳資料未存妥，尚未送出，請檢查儲存空間。');
    }
    if (ledgerPersonal(owner)) {
      const stored = await maidLedgerSaved();
      if (!active() || ledgerTabChanged()) return;
      if (!stored) return reopenSeatBill(sh, maidLedgerWarning);
      if (seatShopRetry(ss.id)?.op?.opId !== op.opId || seatSession(sh.id) !== ss ||
          sh.billKey !== seatShopBillKey(ss) || (!retry && maidDutyBlocked()))
        return reopenSeatBill(sh, '帳單或工作階段已變動，請核對原單，勿重複收款。');
    }
    sh.retryOpId = op.opId;
    return seatShopSend(sh, ss, r, op, active, retry?.op);
  };
  sh.busy = true; render();
  try {
    if (navigator.locks?.request) {
      await navigator.locks.request(seatShopPayKey(ss.id), { ifAvailable: true }, lock =>
        lock ? send() : reopenSeatBill(sh, '另一個分頁正在確認本桌收款，請勿重複收款。'));
    } else await send();
  } catch {
    if (active()) reopenSeatBill(sh, '未能確認原收款，請先查原單。');
  } finally { sh.busy = false; render(); }
}
async function seatShopSend(sh, ss, r, op, active, original) {
  try {
    let timer, d;
    try {
      d = await Promise.race([liveFetch('/ops', op, original), new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('收款確認逾時')), 20000);
      })]);
    } finally { clearTimeout(timer); }
    if (!active()) return;
    if (d?.ok !== true || d.warning || d.skipped || (d.queued === true) === (d.duplicate === true)) throw new Error();
    seatShopForget(ss.id, op.opId);
    if (ledgerPersonal(U.user)) {
      await maidLedgerSaved();
      if (!active()) return;
    }
    sh.finished = r;
    if (seatSession(sh.id)?.id === r.id) {
      if (ss.plan || ss.nominatedMaidID) {
        r.plan = ss.plan || null; r.nominatedMaidID = ss.nominatedMaidID || null;
        recordNominatedVisit(r, r.plan, r.nominatedMaidID);
      }
      delete seatBoard().sessions[sh.id];
      if (!seatBoard().history.some(x => x.id === r.id)) seatBoard().history.push(r);
      (seatBoard().leaving ||= {})[sh.id] = r;
    }
    liveSave();
    if (!liveMine().length && !LIVE.sending && !LIVE.refreshing) liveFreshen();
  } catch (e) {
    if (!active()) return;
    if ((e.status === 403 && e.code === 'not_on_shift') ||
        (e.status >= 400 && e.status < 500 && ![401, 403, 408, 429].includes(e.status))) {
      // 重試時的拒絕不能證明上一次未收款。保留原單，等原收據或相符快照。
      if (!original || !ledgerPersonal(U.user)) seatShopForget(ss.id, op.opId);
      reopenSeatBill(sh, e.code === 'bill_changed' ? '帳單版本已變動，請重開帳單。' : liveMessage(e));
      if (!liveMine().length && !LIVE.sending && !LIVE.refreshing) liveFreshen();
    } else {
      sh.payRetry = true;
      show('failure', (ledgerPersonal(U.user) ? op.opId + '／' : '') + '尚未確認收款結果，請重送原結帳紀錄，勿再次收款。');
    }
  }
}

// 整桌作廢。預覽和提交都由後端核對桌次，本機只做身分篩選和第二道確認。
const SEAT_CANCEL_PAID = '此座位已結帳或付款中，不能在此取消，請找店長另外處理';
const SEAT_CANCEL_NO_PIN = '尚未設定共用取消密碼，暫時無法取消座位。';
let seatCancelRevision = 0;
function canCancelSeat() {
  const u = U.user;
  return !!(LIVE?.token && !LIVE.mustChange && u?.id && !/^(review(?:[:.]|$)|maid\.)/i.test(u.id) &&
    (u.role === 'shopManager' || u.role === 'maidManager'));
}
// 密碼是否已設定由後端回報（cancel_pin_not_configured），前端一律顯示輸入框。
function seatCancelHasPin() { return true; }
function seatCancelButton(ss) {
  return canCancelSeat() ? btn('取消座位', 'seatCancelOpen', ss.id,
    { kind: 'secondary', ic: 'circle-x', cls: 'seat-act-cancel', style: '--b:var(--danger)' }) : '';
}
function seatCancelSheet(sh) {
  const bill = sh.cancelBill, busy = sh.cancelBusy;
  const valid = canCancelSeat() && seatSession(sh.id)?.id === sh.recordID;
  const error = !valid ? '座位或登入帳號已變更，請重新確認。' : sh.cancelError;
  let body = busy === 'preview' ? '<div role="status">正在核對這桌的帳單…</div>' : '';
  if (valid && bill) {
    const rows = bill.lines.map(line =>
      `<div class="row g8"><span class="grow stack" style="min-width:0;overflow-wrap:anywhere"><b>${esc(line.item)}</b>` +
      `<span class="cap soft">${money(line.unitPrice)} × ${line.qty}</span></span><b class="num">${money(line.subtotal)}</b></div>`);
    body += card(stitle('整桌作廢明細') + info('座位費', money(bill.seatFeeAmount)) + rows.join(HR)
      + HR + info('作廢合計', money(bill.totalVoidedAmount), 'var(--danger)'))
      + '<div class="sub">座位費和所有加購都會作廢，包含已完成的項目。已核銷的道具不退回。取消後無法復原。</div>';
    if (seatCancelHasPin() && !busy) body += '<div class="field"><label for="f-sheet-cancelPin">取消密碼</label>'
      + inp('sheet.cancelPin', { type: 'password', ph: '請輸入取消密碼' }) + '</div>';
  }
  if (error) body += `<div class="bold sub" role="alert" style="color:var(--danger)">${esc(error)}</div>`;
  if (valid && bill) body += btn(busy ? '作廢中…' : '確認作廢整桌', 'seatCancelSubmit', null,
    { dis: !!busy || !seatCancelHasPin(), style: 'background:var(--danger)' });
  return sheetFrame({ title: `取消座位 ${sh.id}`, left: tb('返回', 'seatCancelBack', null, !!busy), body, cls: 'short seat-sheet' });
}
function seatCancelMessage(e) {
  if (['seat_checked_out', 'seat_payment_active'].includes(e?.code)) return SEAT_CANCEL_PAID;
  return liveMessage(e);
}
function invalidateCancelledSeatStats() {
  ++seatCancelRevision;
  invalidateStats();
}
function seatCancelPaying(ss) {
  return !!seatShopRetry(ss.id) ||
    liveMine().some(op => op.db === 'seatRecords' && op.key === ss.id &&
      (op.fields?.狀態 === '已結帳' || op.fields?.結帳時間 || op.fields?.已收時間 || op.fields?.收款方式));
}
function seatCancelPending(ss) {
  return SHOP_TODOS.busy || seatBillPending(ss);
}
function seatCancelValid(bill, sh) {
  const moneyOK = n => Number.isSafeInteger(n) && n >= 0;
  return bill?.ok === true && bill.seatRecordId === sh.recordID && bill.seatLabel === sh.id &&
    typeof bill.version === 'string' && !!bill.version && moneyOK(bill.seatFeeAmount) && moneyOK(bill.totalVoidedAmount) &&
    Array.isArray(bill.lines) && bill.lines.every(a => a?.detailId && typeof a.item === 'string' && a.item &&
      Number.isSafeInteger(a.qty) && a.qty > 0 && moneyOK(a.unitPrice) && moneyOK(a.subtotal) && a.subtotal === a.qty * a.unitPrice) &&
    bill.totalVoidedAmount === bill.lines.reduce((n, a) => n + a.subtotal, bill.seatFeeAmount);
}
async function seatCancelOpen(recordID) {
  const sh = U.sheet, login = U.user;
  if (!canCancelSeat() || sh?.type !== 'seat' || sh.step !== 'menu' || sh.cancelBusy) return;
  const ss = seatSession(sh.id);
  if (!recordID || ss?.id !== recordID || (sh.recordID && sh.recordID !== recordID)) {
    show('failure', '座位已變更，請重新開啟桌單。'); return;
  }
  if (seatCancelPaying(ss)) { show('failure', SEAT_CANCEL_PAID); return; }
  if (seatCancelPending(ss)) { show('failure', '這桌還有資料正在同步，請稍後再試。'); return; }
  Object.assign(sh, { recordID, step: 'seatCancel', cancelBusy: 'preview', cancelBill: null, cancelError: '', cancelPin: '' });
  render();
  try {
    const bill = await liveFetch('/link/shop/seat-cancel', { seatRecordId: recordID, preview: true });
    if (login !== U.user || U.sheet !== sh || !canCancelSeat()) return;
    if (!seatCancelValid(bill, sh) || seatSession(sh.id)?.id !== recordID) {
      sh.cancelError = '無法核對這桌的明細，請重新整理。'; return;
    }
    sh.cancelBill = bill;
    if (!seatCancelHasPin()) sh.cancelError = SEAT_CANCEL_NO_PIN;
  } catch (e) { if (login === U.user && U.sheet === sh) sh.cancelError = seatCancelMessage(e); }
  finally { sh.cancelBusy = null; if (login === U.user && U.sheet === sh) render(); }
}
async function seatCancelSubmit() {
  const sh = U.sheet, login = U.user;
  if (!canCancelSeat() || sh?.type !== 'seat' || sh.step !== 'seatCancel' || sh.cancelBusy || !sh.cancelBill) return;
  const ss = seatSession(sh.id), bill = sh.cancelBill;
  const pin = sh.cancelPin;
  sh.cancelPin = '';
  if (ss && seatCancelPaying(ss)) { sh.cancelBill = null; sh.cancelError = SEAT_CANCEL_PAID; return; }
  if (!ss || ss.id !== sh.recordID || !seatCancelValid(bill, sh) || seatCancelPending(ss)) {
    sh.cancelBill = null; sh.cancelError = '座位已變動或仍在同步，請重新核對。'; return;
  }
  if (!seatCancelHasPin()) { sh.cancelError = SEAT_CANCEL_NO_PIN; return; }
  if (!pin || !String(pin).trim()) { sh.cancelError = '請輸入取消密碼。'; return; }
  sh.cancelBusy = 'submit'; sh.cancelError = '';
  render();
  let accepted = false;
  try {
    const result = await liveFetch('/link/shop/seat-cancel', { seatRecordId: bill.seatRecordId, version: bill.version, cancelPin: String(pin).trim() });
    if (login !== U.user) return;
    if (result?.ok !== true || result.seatRecordId !== bill.seatRecordId || typeof result.duplicated !== 'boolean') throw new Error();
    accepted = true;
    if (U.sheet === sh) U.sheet = null;
    // 只釋放後端已確認的原桌次，不產生「離店」、結帳或待送的 /ops 操作。
    for (const [seatID, row] of Object.entries(seatBoard().sessions))
      if (row.id === bill.seatRecordId) delete seatBoard().sessions[seatID];
    invalidateCancelledSeatStats();
    Object.assign(SHOP_TODOS, { data: null, error: null, lastTry: nowMs() });
    liveSave();
    const [loaded, fresh] = await Promise.all([refreshShopTodos(), liveFreshen()]);
    if (login !== U.user) return;
    if (fresh && loaded && !Object.values(seatBoard().sessions).some(s => s.id === bill.seatRecordId))
      show('success', `座位 ${sh.id} 已取消，整桌已作廢。`);
    else show('info', '整桌已作廢，座位或待辦尚未同步，請重新整理。');
  } catch (e) {
    if (login !== U.user) return;
    if (accepted) show('info', '整桌已作廢，請重新整理座位與待辦。');
    else if (U.sheet === sh) {
      sh.cancelBill = null;
      sh.cancelError = e?.status ? seatCancelMessage(e) : '無法確認作廢結果，請重新整理座位與待辦後再操作。';
    }
  } finally { sh.cancelBusy = null; if (login === U.user) render(); }
}
// 整桌作廢結束

function sheetSeat(sh) {
  const ss = seatSession(sh.id);
  if (sh.step === 'seatCancel') return seatCancelSheet(sh);
  if (sh.step === 'seatShop' && sh.shop) return seatShopSheet(sh);
  // 返回（2026-11-06）：選單畫面「返回」＝回座位圖；加購、續座畫面「返回」＝回選單。左上角和最下面都有
  const inMenu = sh.step === 'menu';
  const back = inMenu ? tb('返回', 'closeSheet') : tb('返回', 'seatStep', 'menu');
  const backBtn = inMenu ? btn('返回座位圖', 'closeSheet', null, { kind: 'secondary', ic: 'chevron-left', cls: 'seat-back' }) : btn('返回', 'seatStep', 'menu', { kind: 'secondary', ic: 'chevron-left', cls: 'seat-back' });
  if (!ss) return sheetFrame({ title: `座位 ${sh.id}`, left: tb('返回', 'closeSheet'), cls: 'short seat-sheet', body: empty('circle-check', `${sh.id} 目前是空位`) });
  const now = nowMs(), r = seatRemain(ss, now), lv = seatLevel(r), addOnTotal = seatAddOnTotal(ss), fee = seatFee(ss), total = addOnTotal;
  // 已加購清單：每一行「－ 數量 ＋」調整（2026-11-03：格子只管加 1，減少在這裡）
  let body = card(`<div class="row g8"><b style="font-size:22px">${sh.id}</b><span class="seat-pill lv-${lv}">${SEAT_LEVEL[lv]}</span></div>
    ${info(lv === 'overtime' ? '已超時' : '剩餘時間', seatClock(r))}${info('入座', clockText(ss.startedAt))}${info('到期', clockText(ss.endsAt))}
    ${ss.extensions.length ? info('續座', ss.extensions.map(e => extLabel(e.minutes)).join('、')) : ''}${ss.memberID ? info('會員', memberNoText(ss.memberID)) : ''}${info('來源', ss.openedBy === 'guest-app' ? `學院 App（${seatIs520(ss) ? '520 女僕套餐' : seatPlanID(seatFee(ss)) === '300' ? '300 方案・可指名' : '200 方案'}）` : `店員開桌（${seatPlanOf(seatFee(ss)).label}）`)}${ss.openedBy === 'guest-app' ? '<div class="cap soft">學院 App 選完方案自動安排，不用再手動開桌。</div>' : ''}${info('座位費', money(fee))}${ss.plan520MaidName ? info('套餐綁定女僕', esc(ss.plan520MaidName)) : ''}${info('加購', ss.addOns.length ? money(addOnTotal) : '沒有')}<div class="row" id="seat-running-total"><b class="grow">目前合計</b><b class="num" style="font-size:20px;color:var(--pink-deep)">${money(fee + addOnTotal)}</b></div>`, 'seat-head');
  if (sh.step === 'menu') {
    body += seatTimeline(ss) + seatSyncNote(ss);
    if (ss.billUncertain) body += card('部分帳單明細重複或不完整，請重新整理後核對。暫停收款。');
    if (U.user?.role === 'maidManager') {
      if (seatIs520(ss)) body += btn('520 套餐綁定女僕', 'seatStep', 'plan520', { kind: 'secondary', ic: 'users' });
      return sheetFrame({ title: `座位 ${sh.id}`, left: back, cls: 'short seat-sheet', body: body + seatCancelButton(ss) + backBtn });
    }
    const tools = card(`<b class="row g8" style="color:var(--orange-deep)">${icon('puzzle', 18)}調整剩餘時間</b><div class="seat-test">${SEAT_TEST.map(([sec, t, h]) => `<button class="seat-test-btn" id="seat-test-${sec}"${act('seatTest', sec)}><b>${t}</b><small>${h}</small></button>`).join('')}</div><div class="cap soft">不算續座、不留紀錄。</div>`);
    body += `<div class="stack g8">${[['addOn', '基礎加購', 'shopping-bag'], ...(seatShopEnabled(ss) ? [['item', '道具加購', 'package'], ['interact', '專屬互動', 'sparkles']] : []), ['statement', '明細', 'file-text'], ...(ss.memberID ? [['guest', '客人資訊', 'user-round']] : []), ['extend', '續座', 'history'], ...(ss.memberID ? [] : [['bind', isReviewStaff() ? (ss.reviewMemberBound ? '已綁定測試會員・管理' : '綁定測試會員') : '綁定會員', 'user-plus']]), ...(seatIs520(ss) ? [['plan520', '520 套餐綁定女僕', 'users']] : []), ['checkout', '結帳', 'circle-check']].map(([k, t, ic]) => btn(t, k === 'checkout' ? 'seatAskCheckout' : k === 'bind' ? 'seatOpenBind' : 'seatStep', k, { kind: 'secondary', ic, cls: `seat-act-${k}`, style: '--b:var(--pink-deep)' })).join('')}</div>` + (LIVE ? '' : tools); // 接資料庫時不顯示測試工具
    body += seatCancelButton(ss);
  } else if (sh.step === 'addOn') {
    // 跟 Coser 記帳畫面一樣：一位女僕一個資料夾，點開是色塊格子；點格子 +1，下方「已加購」清單用 －／＋ 調整
    // 2026-12-11 修復（第二輪 R2-B7 的鏡像這一面）：後端現在會擋「幫不在班的女僕登記加購」（409）。
    // 接後端時，資料夾只列現在在班的女僕（今天已報到、還沒下班——跟原生端加購畫面、核銷選人同一個判斷），
    // 不會選了才被擋。沒接後端（測試資料）照舊列全部。
    const allFolders = maidFolders();
    const dutyIDs = LIVE ? new Set(onDutyMaidsForRedeem().map(m => m.id)) : null;
    const folders = dutyIDs ? allFolders.filter(f => dutyIDs.has(f.maid.id)) : allFolders;
    body += folders.length ? `<div class="folders">${folders.map(f => maidFolder(f, ss, folders.length === 1, sh)).join('')}</div>` : card(`<div id="seat-items-pending">${empty(allFolders.length ? 'user-round' : 'package', allFolders.length ? '目前沒有正在上班的女僕' : '還沒有可以加購的品項')}</div>`);
    // S03（2026-11-13）：點格子就直接加在這桌（沒有另外的送單），點錯用 － 減回來；接資料庫時顯示有沒有存好
    body += `<div class="cap soft" id="addon-hint">點品項會先跳確認（品項／數量／金額），確認後才加在這桌；已成立的加購請到「明細」看。</div>`;
    if (seatSyncNote(ss)) body += card(seatSyncNote(ss));
  } else if (sh.step === 'plan520') {
    // 520 套餐綁定女僕（2026-12-10 裁示第 2 項）：選一位，套餐三項服務的待辦與女僕份 200 歸她；2026-12-11 裁示第 9 項：綁定後不能改綁（同日 §9 第 5 題改成：店家帳號可以改綁，見下面）
    const maids = seatBoard().maids.filter(m => m.active !== false);
    // 2026-12-11 修復（終審 F-N2）：接後端時，這台不知道這一桌綁了沒有（綁定記在後端）。原本一律列出全部女僕，
    // 已經綁定的座位要點下去才被後端擋。現在進這一頁會先向後端問（A.seatStep → loadSeatPlan520），已綁定就只顯示綁給誰。
    if (role() === 'maidManager' && LIVE && (sh.plan520Loading || typeof sh.plan520?.bound !== 'boolean')) {
      return sheetFrame({ title: '520 套餐綁定女僕', left: back, cls: 'short seat-sheet', body: body +
        (sh.plan520Loading ? card('正在核對綁定狀態…') : card('無法核對綁定狀態。') + btn('重新讀取', 'seatStep', 'plan520')) + backBtn });
    }
    const boundID = ss.plan520MaidID || (sh.plan520?.bound ? (sh.plan520.maidId || '?') : '');
    const boundName = ss.plan520MaidName || (sh.plan520?.bound ? (sh.plan520.maidName || sh.plan520.maidId || '一位女僕') : '');
    // 2026-12-11 最終核對（核對清單 3.5）：店家帳號可以改綁（還沒做完的服務跟新女僕走、做完的業績留給原本那位）；
    // 女僕個人帳號和其他帳號照舊不能改，後端也會擋。已綁定時，店家帳號在綁定對象下面多列出其他女僕可以選。
    const canRebind520 = U.user?.role === 'shopManager';
    const maidBtn520 = m => `<button class="row" style="width:100%;min-height:50px" id="plan520-${esc(m.id)}"${act('seatPlan520Bind', m.id)}><i class="dot" style="background:#${m.colorHex || 'CCCCCC'}"></i><b class="grow" style="text-align:left">${esc(m.name)}</b>${icon('chevron-right', 16, 3)}</button>`;
    const others520 = maids.filter(m => m.id !== boundID);
    body += card(stitle('520 套餐綁定女僕') + (boundID
      ? `<div class="cap soft">${canRebind520 ? '這桌已經綁定套餐女僕了。' : '這桌已經綁定套餐女僕了；要改綁請用店家帳號（iPad）操作。'}</div>` + `<div class="row" id="plan520-bound" style="width:100%;min-height:50px"><i class="dot" style="background:#${(maids.find(m => m.id === boundID)?.colorHex) || 'CCCCCC'}"></i><b class="grow" style="text-align:left">${esc(boundName || boundID)}</b><span class="pill" style="background:var(--green-pale);color:var(--green-deep)">已綁定</span></div>`
        + (canRebind520 ? `<div class="cap soft" id="plan520-rebind-hint">要改綁給別的女僕，點下面的名字。還沒做完的套餐服務會改由她服務；已經做完的，業績留給原本那位。</div>` + (others520.length ? others520.map(maidBtn520).join('') : empty('user-round', '沒有其他女僕可以改綁')) : '')
      : `<div class="cap soft">選一位女僕，套餐的拍立得、畫盤、施魔法由她服務，待辦和業績都歸她。綁定之後只有店家帳號（iPad）可以改綁，請先跟客人確認好再綁。</div>` + (maids.length ? maids.map(maidBtn520).join('') : empty('user-round', '目前沒有女僕名冊'))));
  } else if (sh.step === 'statement') {
    body += seatStatementHTML(sh, ss);
  } else if (sh.step === 'guest') {
    body += seatGuestHTML(sh, ss);
  } else if (sh.step === 'extend') {
    body += card(stitle('續座') + `<div class="cap soft">從目前的到期時間（${clockText(ss.endsAt)}）往後加。</div>` + [...SEAT_EXT].reverse().map(m => btn(`續座 ${extLabel(m)}・${money(SEAT_FEE_EXT[m])}（到 ${clockText(ss.endsAt + m * SEAT_MIN)}）`, 'seatExtend', m, { kind: 'secondary', cls: `seat-ext-${m}`, style: '--b:var(--pink-deep)' })).join(''));
  }
  body += backBtn;
  return sheetFrame({ title: `座位 ${sh.id}`, left: back, right: inMenu ? '' : tb('關閉', 'closeSheet'), cls: 'short seat-sheet', body });
}

/** 這一桌是不是 520 套餐（跟選單要不要出現「520 套餐綁定女僕」同一個判斷） */
const seatIs520 = ss => !!ss && seatPlanID(seatFee(ss)) === '520';
/**
 * 向後端問這一桌 520 套餐的綁定狀態（2026-12-11 修復・終審 F-X2、F-N2），結果放在 sh.plan520：
 * { bound: true／false／null, maidId, maidName }。bound 是 null＝後端讀不到綁定資料；整個是 undefined＝還沒問到或問失敗。
 * 只有接後端才問；fresh＝就算剛問過也重問一次（結帳前用）。
 */
async function loadSeatPlan520(sh, fresh = false) {
  if (!LIVE?.token || !sh || sh.type !== 'seat') return;
  const ss = seatSession(sh.id); if (!ss || !seatIs520(ss)) return;
  if (sh.plan520Loading && !fresh) return;
  sh.plan520Loading = true;
  try { const d = await liveFetch(`/link/shop/seat-statement?seatRecordId=${encodeURIComponent(ss.id)}`); sh.plan520 = d?.plan520 || undefined; }
  catch (e) { if (fresh) sh.plan520 = undefined; } // 結帳前問不到：不拿舊答案擋人，交給後端寫入時把關
  finally { sh.plan520Loading = false; if (U.sheet === sh) render(); }
}

/** 座位的「會員」輸入欄（結帳、開桌共用）：輸入電話或會員編號，一支電話好幾位時列出來選；required 時標必填（綁定會員用） */
function seatMemberField(sh, pickAction, required = false) {
  const look = seatMemberLookup(sh.member, sh.memberPick);
  let hint = '';
  if (look.st === 'ok') { const m = shopMemberByID(look.id); hint = `<div class="row g8 cap bold" id="member-no-ok" style="color:var(--green-deep)">${icon('heart', 14)}會員：${esc(m.name || '（沒有稱呼）')}${contactBadge(m.id)}・${esc(memberNoText(m.id))}</div>`; }
  if (look.st === 'pick' || (look.st === 'ok' && look.list.length > 1)) hint += `<div class="stack g8" id="member-pick"><div class="cap bold soft">這支電話有 ${look.list.length} 位會員，請選一位：</div>${look.list.map(m => `<button class="paybtn${look.id === m.id ? ' on' : ''}" id="member-pick-${m.id}" style="--fg:var(--pink-deep)"${act(pickAction, m.id)} aria-pressed="${look.id === m.id}">${icon('heart', 18)}${esc(m.name || '（沒有稱呼）')}${contactBadge(m.id)}・${esc(birthdayText(m.birthday))}生・${esc(memberNoText(m.id))}</button>`).join('')}</div>`;
  if (look.st === 'bad') hint = `<div class="cap bold" id="member-no-bad" style="color:var(--danger)">找不到這支電話或會員編號的會員。還不是會員的話，可以先到「會員」登記。</div>`;
  if (look.st === 'checking') hint = `<div class="cap soft" id="member-no-checking">本地名單還沒有這位，正在向後台確認最新會員名單…</div>`;
  if (look.st === 'typing') hint = look.notNumber ? `<div class="cap bold" id="member-no-typing8" style="color:var(--orange-deep)">找不到會員編號 ${esc(memberNoText(look.notNumber))}；如果是電話，請繼續輸入完整號碼。</div>` : `<div class="cap soft">請輸入完整的電話（或會員編號：8 碼數字或 L＋7 碼）。</div>`;
  // 2026-12-12：這個欄位不能再用 num（打字當下會把 L 削掉，L 碼會員永遠輸入不了）；格式交給 seatMemberLookup 的 normalizeMemberInput 把關
  return `<div class="field"><label for="f-sheet-member">會員（${required ? '必填' : '選填'}，輸入電話或會員編號）</label>${inp('sheet.member', { ph: '例如 0912345089 或 L0000001', upper: true, cls: look.st === 'bad' ? 'bad' : '' })}${sh.type === 'seatPay' && !isReviewStaff() ? memberScanBlock(sh) : ''}${hint}</div>`;
}

// ----- 店鋪座位：開桌（2026-11-11：90 分鐘；可以帶客人的會員，客人 App 會看到自己的座位） -----
// 套餐（2026-12-04 定案）：開桌當下選 200 一般座位／520 女僕套餐，座位費照套餐；熟客走綁定流程（2)(i) 也共用這個選擇
function sheetSeatOpen(sh) {
  if (seatSession(sh.id)) return sheetFrame({ title: `座位 ${sh.id}`, left: tb('返回', 'closeSheet'), cls: 'short', body: empty('armchair', `${sh.id} 已經有人入座`) });
  const shopCode = LIVE?.token && !isReviewStaff() && !!(sh.redeemCode || '').trim();
  const bad = sh.busy || (!shopCode && !['none', 'ok'].includes(seatMemberLookup(sh.member, sh.memberPick).st));
  const plan = SEAT_PLANS.find(p => p.id === String(sh.plan || '200')) || SEAT_PLANS[0];
  const planBtns = `<div class="stack g8"><b class="sub">套餐</b>${(isReviewStaff() ? SEAT_PLANS.slice(0, 1) : SEAT_PLANS).map(p => `<button class="paybtn${plan.id === p.id ? ' on' : ''}" id="seat-plan-${p.id}" style="--fg:var(--pink-deep)"${act('seatPlanPick', p.id)} aria-pressed="${plan.id === p.id}"><span class="stack" style="gap:2px;text-align:left"><b>${p.label}・${money(p.fee)}</b><span class="cap soft">${p.detail}</span></span></button>`).join('')}</div>`;
  const body = card(`<div class="row g8"><b style="font-size:22px">${sh.id}</b><span class="seat-pill lv-plenty">空位</span></div>${info('開桌', `90 分鐘・${money(plan.fee)}`)}${info('續座', `90 分鐘 ${money(SEAT_FEE_EXT[90])}`)}`)
    + planBtns
    + (isReviewStaff() ? reviewMemberBlock(sh) : seatMemberField(sh, 'seatOpenMemberPick')
        + (LIVE?.token ? `<div class="field"><label for="f-sheet-redeemCode">一次性核銷碼（選填，有填時以此碼為準）</label>${inp('sheet.redeemCode', { ph: '或輸入客人畫面上的核銷碼', upper: true })}</div>` : '')
        + memberScanBlock(sh))
    + (sh.error ? `<div class="cap" role="alert" style="color:var(--danger)">${esc(sh.error)}</div>` : '')
    + btn(`入座，開始計時 90 分鐘（${plan.label} ${money(plan.fee)}）`, 'seatDoOpen', null, { ic: 'check', dis: bad, cls: 'seat-open-confirm' });
  return sheetFrame({ title: `${sh.id} 開始入座`, left: tb('取消', 'closeSheet'), cls: 'short seat-sheet', body });
}

// ----- 女僕個人座位圖：開桌與座位資訊（2026-12-09） -----
// 開桌：選方案（200／520）＋會員編號（選填，原始編號直送後端驗證）；接後端走 /link/shop/seat-open，
// 本機模式用店家身分代行本機 seatOpen（展示用；正式權限以後端端點為準）。
function sheetMaidSeatOpen(sh) {
  if (seatSession(sh.id)) return sheetFrame({ title: `座位 ${sh.id}`, left: tb('返回', 'closeSheet'), cls: 'short', body: empty('armchair', `${sh.id} 已經有人入座`) });
  const plan = SEAT_PLANS.find(p => p.id === String(sh.plan || '200')) || SEAT_PLANS[0];
  const planBtns = `<div class="stack g8"><b class="sub">套餐</b>${SEAT_PLANS.map(p => `<button class="paybtn${plan.id === p.id ? ' on' : ''}" id="seat-plan-${p.id}" style="--fg:var(--pink-deep)"${act('seatPlanPick', p.id)} aria-pressed="${plan.id === p.id}"><span class="stack" style="gap:2px;text-align:left"><b>${p.label}・${money(p.fee)}</b><span class="cap soft">${p.detail}</span></span></button>`).join('')}</div>`;
  const body = card(`<div class="row g8"><b style="font-size:22px">${sh.id}</b><span class="seat-pill lv-plenty">空位</span></div>${info('開桌', `90 分鐘・${money(plan.fee)}`)}`)
    + planBtns
    + `<div class="stack g8"><b class="sub">一次性核銷碼（選填，有客人 App 的會員才有，掃了就綁定）</b><span class="cap soft">新客沒有核銷碼，選完套餐直接入座就好。</span>${inp('sheet.redeemCode', { ph: '或輸入客人畫面上的核銷碼', upper: true })}</div>`
    + `<div class="row g8 wrap"><button class="cbtn ghost seat-member-scan"${act('seatMemberScan')}>${icon('camera', 16)}${sh.memberScan ? '停止掃描' : '掃核銷碼'}</button></div>${sh.memberScan ? '<video id="seat-member-video" playsinline muted style="width:100%;max-height:280px;border-radius:12px;background:#000"></video>' : ''}`
    + (sh.error ? `<div class="cap" style="color:var(--danger)">${esc(sh.error)}</div>` : '')
    + btn(`入座，開始計時 90 分鐘（${plan.label} ${money(plan.fee)}）`, 'maidSeatDoOpen', null, { ic: 'check', cls: 'seat-open-confirm' });
  return sheetFrame({ title: `${sh.id} 開始入座`, left: tb('取消', 'closeSheet'), cls: 'short seat-sheet', body });
}
// 點已開座位的資訊面（唯讀）：客人、方案、剩餘時間、本次消費；沒有任何操作按鈕
function sheetMaidSeatDetail(sh) {
  const now = nowMs(), ss = seatSession(sh.id), lv = seatLeaving(sh.id);
  let body;
  if (ss) {
    const plan = seatPlanOf(seatFee(ss));
    const addRows = (ss.addOns || []).map(a => info(`${a.maidName}・${a.name} ×${a.quantity}`, money(a.unitPrice * a.quantity))).join('');
    body = card(`${info('會員', ss.memberID ? memberNoText(ss.memberID) : '未綁定')}${info('方案', `${plan.label}・${money(plan.fee)}`)}${info('入座', timeText(ss.startedAt))}${info('到期', timeText(ss.endsAt))}${info('剩餘時間', seatClock(seatRemain(ss, now)))}${info('座位費', money(seatFee(ss)))}`)
      + (addRows ? card(`<div class="stack g8">${stitle('加購', (ss.addOns || []).reduce((n, a) => n + a.quantity, 0))}${addRows}</div>`) : '')
      + card(info('本次消費合計', money(seatTotal(ss))));
  } else if (lv) {
    const plan = seatPlanOf(lv.seatFee ?? seatFee(lv));
    body = card(`${info('狀態', '已結帳・使用中')}${info('會員', lv.memberID ? memberNoText(lv.memberID) : '未綁定')}${info('方案', `${plan.label}・${money(plan.fee)}`)}${info('本次消費合計', money(lv.total))}`);
  } else {
    body = empty('armchair', `${sh.id} 目前是空位`);
  }
  return sheetFrame({ title: `${sh.id} 座位資訊`, left: tb('關閉', 'closeSheet'), cls: 'short seat-sheet', body });
}

// ----- 店鋪座位：客人打卡核銷（2026-11-20） -----
// 客人選完方案在 App 打卡、出示 QR Code（內容 YUME-REDEEM|<核銷碼>，畫面上也有核銷碼文字）。
// 手動輸入或相機掃描都可以：送後端 POST /link/shop/seat-redeem → 後端安排空位、建立座位紀錄、開始計時 90 分鐘。
// 本機模式（沒接後端）沒有「待核銷」的概念：只能提示要接後端，不硬湊本機入座。
function sheetSeatRedeem(sh) {
  if (!LIVE) {
    return sheetFrame({ title: '核銷打卡', left: tb('取消', 'closeSheet'), cls: 'short', body: card(`<div class="stack center" style="gap:10px"><span style="color:var(--pink)">${icon('info', 36)}</span><b>核銷打卡要接後端才能用</b><span class="cap soft">打卡資料在後端，本機模式沒有待核銷的來店紀錄。網址加上 ?api= 接後端再試。</span></div>`, 'p24') });
  }
  let body = `<div class="stack g8"><b class="sub">對方畫面上的核銷碼</b>${inp('sheet.code', { ph: '例如 AB12CD34EF56GH78', upper: true, enter: 'seatRedeemSubmit' })}
    <div class="row g8 wrap"><button class="cbtn ghost seat-redeem-scan"${act('seatRedeemScan')}>${icon('camera', 16)}${sh.scanning ? '停止掃描' : '掃描 QR Code'}</button></div>
    ${sh.scanning ? '<video id="seat-redeem-video" playsinline muted style="width:100%;max-height:280px;border-radius:12px;background:#000"></video>' : ''}
    <div class="cap soft">來賓選完方案打卡後，App 會顯示 QR Code 和一組核銷碼。掃描 QR Code 或輸入核銷碼按「核銷入座」，後端會安排空位、開始計時 90 分鐘（核銷碼只能用一次）。</div></div>`
    + btn(sh.busy ? '核銷中…' : '核銷入座', 'seatRedeemSubmit', null, { ic: 'check', dis: sh.busy || !(sh.code || '').trim(), cls: 'seat-redeem-submit' });
  if (sh.last) {
    const x = sh.last, t0 = Date.parse(x.startedAt || ''), t1 = Date.parse(x.endsAt || '');
    body += card(`<div class="row g8" id="seat-redeem-result"><span style="color:${x.ok ? 'var(--green-deep)' : 'var(--danger)'}">${icon(x.ok ? 'circle-check' : 'circle-x', 28)}</span><div class="grow stack" style="gap:2px"><b>${esc(x.message)}</b>${x.ok ? `<span class="cap soft">座位 ${esc(x.seatId || '')}・${esc(x.plan || '')} 方案・會員 ${esc(x.memberCode || '')}</span>${isFinite(t0) && isFinite(t1) ? `<span class="cap soft">入座 ${clockText(t0)}・結束 ${clockText(t1)}</span>` : ''}` : ''}</div></div>`);
  }
  return sheetFrame({ title: '核銷打卡', left: tb('取消', 'closeSheet'), cls: 'short seat-sheet', body });
}
// 2026-12-10（審查 M-02）：原本這裡是「掃女僕碼打卡」視窗（sheetMaidScan／startMaidScan），已整段移除——
// 女僕碼 QR 2026-12-08 廢除，打卡改走座位圖的姓名＋生日快捷打卡（shopQuickCheckInHTML、sheetBirthdayCheck）。

// 核銷掃描：照「兌換道具」頁的掃描模式（getUserMedia＋內嵌 ZXing 逐幀解碼）。
// 掃到的內容就是 QR 原文（YUME-REDEEM|<核銷碼>）或裸碼，跟手動輸入同格式，帶進既有的 seatRedeemSubmit 流程。
// 視窗關掉/換掉時 tick 會自己停相機；closeSheet 與送出核銷時也會停。
let seatRedeemStream = null;
function stopSeatRedeemScan() { if (seatRedeemStream) { seatRedeemStream.getTracks().forEach(t => t.stop()); seatRedeemStream = null; } if (U.sheet?.type === 'seatRedeem') U.sheet.scanning = false; }
async function startSeatRedeemScan() {
  const sh = U.sheet; if (sh?.type !== 'seatRedeem') return;
  if (!navigator.mediaDevices?.getUserMedia || typeof ZXing === 'undefined') { show('info', '這個瀏覽器不能掃描，請直接輸入核銷碼。'); render(); return; }
  try {
    seatRedeemStream = await openScanCamera();
    sh.scanning = true; render();
    const tick = async () => {
      if (!seatRedeemStream) return;
      if (U.sheet !== sh || !sh.scanning) { stopSeatRedeemScan(); return; } // 視窗已關/已換，相機收起來
      const v = document.getElementById('seat-redeem-video');
      if (v && !v.srcObject) { v.srcObject = seatRedeemStream; v.play().catch(() => {}); }
      try {
        const found = v && v.readyState >= 2 ? await detectFrameCodes(v) : [];
        const raw = found.map(x => x.rawValue).find(t => /[A-Za-z0-9]{6,}/.test(t || ''));
        if (raw) { stopSeatRedeemScan(); sh.code = String(raw).trim(); render(); A.seatRedeemSubmit(); return; }
      } catch (e) { /* 這張畫面讀不到，下一張再試 */ }
      setTimeout(tick, 300);
    };
    tick();
  } catch (e) { stopSeatRedeemScan(); show('failure', scanFailText(e, '直接輸入核銷碼。')); render(); }
}

// 會員 QR 掃描（開桌／綁定共用，2026-12-04）：客人 App 會員 QR 內容 YUME-MEMBER|<會員編號>，掃到把編號帶進會員欄。
// 2026-12-10：女僕個人開桌（maidSeatOpen）也共用這支掃描，掃到帶進它的會員編號欄（memberCode），跟手填走同一個開桌綁定流程。
// 客人 App 會員 QR 解析：定案格式 YUME-MEMBER|<會員編號>；會員編號兩種形狀——正式編號 8 碼數字、
// LINE 流水帳號 L＋7 位數字（2026-12-10 改版）；直接掃到編號、或 URL／深連結包住整段時都抽出編號；
// 其他 QR 回 null（掃描當下給白話提示，不默默沒反應）。舊格式 LINE-L… 原生端本來就不認，這裡照同口徑不認。
// 規則與原生端 YumeverseCore.MemberQRCode（commit e791629f）逐條一致。
function isMemberCodeShape(s) { return /^\d{8}$/.test(s) || /^L\d{7}$/.test(s); }
function memberCodeFromQR(raw) {
  const t = String(raw || '').trim().replace(/%7C/gi, '|');
  const i = t.indexOf('YUME-MEMBER|');
  if (i >= 0) { const tok = (t.slice(i + 'YUME-MEMBER|'.length).match(/^[A-Za-z0-9]+/) || [''])[0]; return isMemberCodeShape(tok) ? tok : null; }
  if (isMemberCodeShape(t)) return t;
  if (t.includes('://')) { const hit = (t.match(/[A-Za-z0-9]+/g) || []).find(r => isMemberCodeShape(r)); if (hit) return hit; }
  return null;
}
// 收款不把一般網址中的八位日期、訂單號或其他種類的 QR 當成會員編號。
function checkoutMemberCode(raw) {
  const code = memberCodeFromQR(raw);
  if (!code) return null;
  const text = String(raw).trim().replace(/%7C/gi, '|');
  if (text === code || text === 'YUME-MEMBER|' + code) return code;
  if (!text.includes('://')) return null;
  return text.includes('YUME-MEMBER|' + code) || /\/member[/?#]/i.test(text) ? code : null;
}
// 收款的載具與會員共用一台相機。取消或換頁後，舊的授權或辨識結果都不能再回填。
let seatCamera = null;
function stopSeatCamera(scan) {
  if (!scan || seatCamera !== scan) return;
  seatCamera = null;
  scan.sh[scan.key] = false;
  scan.stream?.getTracks().forEach(t => t.stop());
}
function beginSeatCamera(sh, key) {
  stopSeatCamera(seatCamera);
  const user = U.user, token = LIVE?.token, sessionID = sh.type === 'seatPay' ? seatSession(sh.id)?.id : null;
  const scan = seatCamera = { sh, key, stream: null };
  scan.active = () => {
    if (seatCamera !== scan) return false;
    if (U.sheet === sh && U.user === user && !sh.finished && !sh.checkoutPending &&
        (!isReviewStaff() || (key === 'memberScan' && token === LIVE?.token && canScanReviewMember(sh))) &&
        (sh.type !== 'seatPay' || (sessionID && seatSession(sh.id)?.id === sessionID))) return true;
    stopSeatCamera(scan);
    return false;
  };
  if (sh.type === 'seatPay') { sh[key] = true; render(); }
  return scan;
}
async function openSeatCamera(scan) {
  const stream = await openScanCamera();
  if (!scan.active()) { stream.getTracks().forEach(t => t.stop()); return false; }
  scan.stream = stream;
  return true;
}
function stopSeatMemberScan() { if (seatCamera?.key === 'memberScan') stopSeatCamera(seatCamera); }
// 綁定會員掃到完整會員碼時只提醒，不阻擋原操作、不代領、不將會員碼放入可持久化的 UI 狀態。
async function hintStoredLetters(sh, found, code) {
  if (!storageAllowed()) return;
  const qr = found.map(x => x.rawValue).find(t => t === 'YUME-MEMBER|' + code);
  if (!qr) return;
  const owner = storageOwner();
  try {
    const data = await storageRequest('/link/shop/storage/letters-for-member', { qr });
    if (storageSame(owner) && storageAllowed() && U.sheet === sh && sh.member === code &&
        Array.isArray(data.letters) && data.letters.length) {
      show('info', '有信可領，請到「店內寄存」掃會員碼交信。'); render();
    }
  } catch { /* 查信失敗不攔截原本的座位操作。 */ }
}
// 只接受固定的測試會員，掃到其他 QR 在本機丟棄。不可送進一般會員欄位或查詢。
const reviewMemberQR = 'YUME-REVIEW|A1|SAMPLE';
function canScanReviewMember(sh) {
  return isReviewStaff() && LIVE?.token?.startsWith('rs1_') && !LIVE.mustChange && U.sheet === sh && sh?.id === 'A1' &&
    !sh.finished && !sh.checkoutPending && !sh.busy && !sh.payRetry &&
    (sh.type === 'seatOpen' ? !seatSession('A1') : ['seatPay', 'seatBind'].includes(sh.type) && sameSeatRecord(sh) &&
      seatSession('A1')?.openedBy === 'review:staff');
}
// 使用這頁現有的掃碼套件在本機畫範例，不傳給外部 QR 服務。
function reviewSampleSvg() {
  try {
    const matrix = new ZXing.QRCodeWriter().encode(reviewMemberQR, ZXing.BarcodeFormat.QR_CODE, 0, 0, new Map());
    const n = matrix.getWidth();
    let cells = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if (matrix.get(x,y)) cells += `M${x} ${y}h1v1h-1z`;
    }
    return `<svg viewBox="0 0 ${n} ${n}" width="198" height="198" shape-rendering="crispEdges"><path fill="black" d="${cells}"/></svg>`;
  } catch { return qrSvg(reviewMemberQR); }
}
function reviewMemberBlock(sh) {
  if (sh.busy) return card('審查示範・正在核對 A1 綁定…');
  if (!canScanReviewMember(sh)) return card('審查示範・請重新整理 A1 桌。');
  const bound = seatSession('A1')?.reviewMemberBound === true;
  const label = sh.type === 'seatOpen' ? '掃描測試會員 QR 即開桌，90 分鐘 NT$200。' :
    bound ? 'A1 已綁定測試會員' : 'A1 尚未綁定測試會員';
  const sample = sh.memberScan ? '' : `<details><summary>顯示範例 QR</summary>
    <div class="qr" role="img" aria-label="A1 測試會員 QR" style="background:white;padding:8px">${reviewSampleSvg()}</div>
    <div class="cap soft">請用另一台裝置顯示或列印這個範例，再用本機掃描。</div></details>`;
  return card(`<div class="stack g8" role="status"><b>審查示範・A1</b><span>${label}</span>
    ${sample}${memberScanBlock(sh)}${bound ? btn('重設綁定', 'resetReviewMember', null, { kind: 'secondary' }) : ''}</div>`);
}
async function changeReviewMember(sh, reset) {
  if (!canScanReviewMember(sh) || (reset && !seatSession('A1')?.reviewMemberBound)) return;
  const owner = U.user, token = LIVE.token;
  const active = () => U.user === owner && LIVE.token === token;
  const action = reset ? 'reset' : sh.type === 'seatOpen' ? 'open' : 'bind';
  const opId = window.crypto?.randomUUID?.() || liveOpID('qr') + rid() + rid() + rid();
  const key = action === 'open' ? 'SEAT-' + opId : sh.recordID;
  stopSeatMemberScan();
  sh.busy = sh.reviewBusy = true; render();
  try {
    const result = await liveFetch('/ops', { kind: 'reviewMember', opId, key, seat: 'A1', action,
      ...(reset ? {} : { qr: reviewMemberQR }) });
    if (!active()) return;
    const fresh = result?.ok === true && await liveFreshen();
    if (!active()) return;
    const current = seatSession('A1');
    if (!fresh || current?.id !== key || !!current.reviewMemberBound !== !reset) {
      show('failure', '無法確認最新綁定，請重新整理座位圖。'); return;
    }
    if (U.sheet === sh && action === 'open') U.sheet = null;
    show('success', reset ? 'A1 已重設綁定' : 'A1 已綁定測試會員');
  } catch (e) {
    if (active()) show('failure', liveMessage(e));
  } finally {
    if (active()) { sh.busy = sh.reviewBusy = false; render(); }
  }
}
async function startSeatMemberScan() {
  const sh = U.sheet, review = isReviewStaff();
  if (!sh || (review && !canScanReviewMember(sh)) || !['seatOpen', 'seatBind', 'maidSeatOpen', 'seatPay'].includes(sh.type)) return;
  const checkout = sh.type === 'seatPay';
  if (checkout && (sh.finished || sh.checkoutPending || !sameSeatRecord(sh) || seatTotal(seatSession(sh.id)) <= 0)) return;
  const opening = sh.type === 'maidSeatOpen' || (sh.type === 'seatOpen' && !!LIVE?.token);
  const manualHint = review ? '檢查相機權限後再試。' : opening ? '請直接輸入核銷碼。' : '請直接輸入電話或會員編號。';
  if (!navigator.mediaDevices?.getUserMedia || typeof ZXing === 'undefined') { show('info', `這個瀏覽器不能掃描，${manualHint}`); render(); return; }
  const scan = beginSeatCamera(sh, 'memberScan');
  try {
    if (!await openSeatCamera(scan)) return;
    sh.memberScan = true; sh.memberScanWarned = false; render();
    const tick = async () => {
      if (!scan.active()) return;
      const v = document.getElementById('seat-member-video');
      if (v && !v.srcObject) { v.srcObject = scan.stream; v.play().catch(() => {}); }
      try {
        const found = v && v.readyState >= 2 ? await detectFrameCodes(v) : [];
        if (!scan.active()) return;
        if (review && found.length) {
          stopSeatMemberScan();
          if (found.some(x => x.qr === true && x.rawValue === reviewMemberQR)) await changeReviewMember(sh, false);
          else { show('failure', '審查示範只接受 A1 測試會員 QR，請掃描範例。'); render(); }
          return;
        }
        // 開桌掃一次性核銷碼，綁定及收款仍讀會員 QR。
        const parse = checkout ? checkoutMemberCode : memberCodeFromQR;
        const code = opening ? found.map(x => String(x.rawValue || '').trim()).find(t => /[A-Za-z0-9]{6,}/.test(t)) : found.map(x => parse(x.rawValue)).find(Boolean);
        if (code) {
          stopSeatMemberScan();
          if (opening) { sh.redeemCode = code; sh.error = null; }
          else {
            if (checkout) document.getElementById('f-sheet-member')?.blur();
            sh.member = code; sh.memberPick = null;
            if (sh.type === 'seatBind') void hintStoredLetters(sh, found, code);
          }
          render(); return;
        }
        if (checkout && found.length) { stopSeatMemberScan(); show('failure', '這不是有效的會員 QR，請再掃一次。'); render(); return; }
        // 有掃到 QR 但不是會員 QR：提示一次，不要默默沒反應（同一次掃描只提示一次，免得反覆洗版）
        if (found.length && !sh.memberScanWarned) { sh.memberScanWarned = true; show('failure', opening ? '請掃客人 App 入座畫面上的核銷碼。' : '這不是會員 QR 喔，請客人把會員卡翻面，出示會員 QR 再掃一次。'); render(); }
      } catch (e) { /* 這張畫面讀不到，下一張再試 */ }
      setTimeout(tick, 300);
    };
    tick();
  } catch (e) { if (!scan.active()) return; stopSeatMemberScan(); show('failure', scanFailText(e, manualHint)); render(); }
}
const memberScanBlock = sh => `<div class="row g8 wrap"><button class="cbtn ghost seat-member-scan"${act('seatMemberScan')}>${icon('camera', 16)}${sh.memberScan ? '停止掃描' : isReviewStaff() ? '掃描測試會員 QR' : sh.type === 'seatOpen' && LIVE?.token ? '掃核銷碼' : sh.type === 'seatPay' ? '掃描會員QR' : '掃會員 QR'}</button></div>${sh.memberScan ? '<video id="seat-member-video" playsinline muted style="width:100%;max-height:280px;border-radius:12px;background:#000"></video>' : ''}`;

// LINE 臨時編號掃描（登記會員表單，2026-12-05）：掃客人 LINE 會員卡 QR（YUME-MEMBER|L＋7 碼）帶進臨時編號欄。
let lineTempStream = null;
function stopLineTempScan() { if (lineTempStream) { lineTempStream.getTracks().forEach(t => t.stop()); lineTempStream = null; } if (U.sheet?.type === 'shopMember') U.sheet.lineTempScan = false; }
async function startLineTempScan() {
  const sh = U.sheet; if (sh?.type !== 'shopMember') return;
  if (!navigator.mediaDevices?.getUserMedia || typeof ZXing === 'undefined') { show('info', '這個瀏覽器不能掃描，請直接輸入臨時編號。'); render(); return; }
  try {
    lineTempStream = await openScanCamera();
    sh.lineTempScan = true; render();
    const tick = async () => {
      if (!lineTempStream) return;
      if (U.sheet !== sh || !sh.lineTempScan) { stopLineTempScan(); return; }
      const v = document.getElementById('line-temp-video');
      if (v && !v.srcObject) { v.srcObject = lineTempStream; v.play().catch(() => {}); }
      try {
        const found = v && v.readyState >= 2 ? await detectFrameCodes(v) : [];
        const raw = found.map(x => String(x.rawValue || '').trim()).find(t => /^(YUME-MEMBER\|)?L\d{7}$/i.test(t));
        if (raw) { stopLineTempScan(); sh.lineTemp = raw.replace(/^YUME-MEMBER\|/i, '').toUpperCase(); render(); return; }
      } catch (e) { /* 這張畫面讀不到，下一張再試 */ }
      setTimeout(tick, 300);
    };
    tick();
  } catch (e) { stopLineTempScan(); show('failure', scanFailText(e, '直接輸入臨時編號。')); render(); }
}
// 未完成的建檔請求和回條以店員分隔。先保存與讀回，再送出。切換登入後不自動送出。
function registrationKey(owner) { return 'ledger-shop-registration-v1:' + encodeURIComponent(owner); }
function readRegistrations(owner) {
  const raw = localStorage.getItem(registrationKey(owner));
  if (raw == null) return [];
  const rows = JSON.parse(raw);
  if (!Array.isArray(rows) || !rows.every(j => j?.member?.registeredBy === owner && j.member.phone &&
      j.op?.opId && j.op.key === j.member.id && j.op.db === 'shopMembers' && j.op.memberAction === 'create' &&
      j.op.fields?.['電話'] === j.member.phone && typeof j.confirmed === 'boolean')) throw Error('無法核對會員登記回條。');
  return rows;
}
function memberRegistration(owner, birthday, phone) {
  return readRegistrations(owner).find(j => j.member.birthday === birthday && j.member.phone === phone);
}
function canResumeRegistration(owner, birthday, phone) {
  try { return !!owner && !!memberRegistration(owner, birthday, phone); } catch { return false; }
}
function saveRegistration(owner, previous, next) {
  const rows = readRegistrations(owner), key = registrationKey(owner);
  if (previous) {
    const i = rows.findIndex(j => j.op.opId === previous.op.opId && j.confirmed === previous.confirmed);
    if (i < 0) throw Error('會員登記進度已變更，請重新核對。');
    rows.splice(i, 1);
  }
  if (next) {
    if (rows.some(j => j.member.phone === next.member.phone && j.member.birthday === next.member.birthday))
      throw Error('會員登記進度已變更，請重新核對。');
    rows.push(next);
  }
  const data = JSON.stringify(rows);
  localStorage.setItem(key, data);
  if (localStorage.getItem(key) !== data) throw Error('無法保存會員登記回條，請暫停登記並核對原單。');
}
// 登記完成後把 LINE 臨時編號綁到正式編號（後端 POST /line-bind）；失敗只提示，會員登記本身已完成。
async function bindLineTempAfterRegister(tempCode, memberCode, registrationOpId) {
  if (!LIVE?.token) { show('info', '本機模式沒接後端，LINE 綁定要接上後端才會生效。'); return; }
  const owner = U.user, token = LIVE.token;
  try { await liveFetch('/line-bind', { tempCode, memberCode, registrationOpId }); if (owner !== U.user || token !== LIVE.token) return; show('success', `已綁定 LINE 會員（${memberNoText(memberCode)}）`); }
  catch (e) { if (owner !== U.user || token !== LIVE.token) return; show('failure', `會員已登記，但 LINE 綁定失敗：${e.message}`); }
}

// 載具掃描（結帳頁，2026-12-04）：手機條碼載具是 Code 39；掃到符合格式的原文就帶進載具欄。
function stopSeatCarrierScan() { if (seatCamera?.key === 'carrierScan') stopSeatCamera(seatCamera); }
async function startSeatCarrierScan() {
  const sh = U.sheet; if (sh?.type !== 'seatPay' || sh.finished || sh.checkoutPending || !sameSeatRecord(sh) || isReviewStaff()) return;
  if (!navigator.mediaDevices?.getUserMedia || typeof ZXing === 'undefined') { show('info', '這個瀏覽器不能掃描，請直接輸入載具。'); render(); return; }
  const scan = beginSeatCamera(sh, 'carrierScan');
  try {
    if (!await openSeatCamera(scan)) return;
    const tick = async () => {
      if (!scan.active()) return;
      const v = document.getElementById('seat-carrier-video');
      if (v && !v.srcObject) { v.srcObject = scan.stream; v.play().catch(() => {}); }
      try {
        const found = v && v.readyState >= 2 ? await detectFrameCodes(v) : [];
        if (!scan.active()) return;
        const raw = found.map(x => carrierNorm(x.rawValue)).find(t => CARRIER_RE.test(t));
        if (raw) { stopSeatCarrierScan(); sh.carrier = raw; render(); return; }
      } catch (e) { /* 這張畫面讀不到，下一張再試 */ }
      setTimeout(tick, 300);
    };
    tick();
  } catch (e) { if (!scan.active()) return; stopSeatCarrierScan(); show('failure', scanFailText(e, '直接輸入載具。')); render(); }
}

// ----- 店鋪座位：綁定會員（2026-12-04，進店流程 (1a)(i)／(2)(i)） -----
// 女僕點已入座的位置 →「綁定會員」→ 掃客人 App 的會員 QR 或手選會員；只補會員編號，不重設計時。
// 接後端走 /link/shop/seat-bind 端點；本機模式走 seatBind 核心函式（規則一致）。
function sheetSeatBind(sh) {
  const ss = seatSession(sh.id);
  if (!ss) return sheetFrame({ title: `座位 ${sh.id}`, left: tb('返回', 'closeSheet'), cls: 'short', body: empty('armchair', `${sh.id} 目前是空位`) });
  if (isReviewStaff()) return sheetFrame({ title: 'A1 綁定會員', left: tb('返回', 'seatBackToPanel'),
    cls: 'short seat-sheet', body: reviewMemberBlock(sh) });
  if (ss.memberID) return sheetFrame({ title: `${sh.id} 綁定會員`, left: tb('返回', 'seatBackToPanel'), cls: 'short seat-sheet', body: card(`<div class="stack center" style="gap:8px"><span style="color:var(--green-deep)">${icon('badge-check', 32)}</span><b>已經綁定會員 ${esc(memberNoText(ss.memberID))}</b></div>`, 'p24') });
  const look = seatMemberLookup(sh.member, sh.memberPick);
  const body = card(`<div class="row g8"><b style="font-size:22px">${sh.id}</b><span class="seat-pill lv-plenty">入座中</span></div>${info('入座', clockText(ss.startedAt))}${info('到期', clockText(ss.endsAt))}`)
    + seatMemberField(sh, 'seatBindMemberPick', true)
    + memberScanBlock(sh)
    + (sh.error ? `<div class="cap bold" style="color:var(--danger)">${esc(sh.error)}</div>` : '')
   
    + btn('綁定會員', 'seatDoBind', null, { ic: 'user-plus', dis: look.st !== 'ok', cls: 'seat-bind-confirm' });
  return sheetFrame({ title: `${sh.id} 綁定會員`, left: tb('返回', 'seatBackToPanel'), cls: 'short seat-sheet', body });
}

// ----- 店鋪會員：店內儲值（2026-12-06 Yume 定案） -----
// 櫃檯收現金後，店家管理帳號掃客人會員 QR（YUME-MEMBER|<編號>）或用電話/編號查會員 → 確認暱稱/編號/餘額是本人 →
// 輸入金額 →「已收現金」入帳（後端 /link/shop/member-lookup、/link/shop/member-topup；txId 防重複入帳）。
// 客人端 App 內模擬儲值已停用，正式儲值只走這裡；本機模式沒有錢包資料，只能接後端用。
let topupStream = null;
function stopTopupScan() { if (topupStream) { topupStream.getTracks().forEach(t => t.stop()); topupStream = null; } if (U.sheet?.type === 'shopTopup') U.sheet.scan = false; }
async function startTopupScan() {
  const sh = U.sheet; if (sh?.type !== 'shopTopup') return;
  if (!navigator.mediaDevices?.getUserMedia || typeof ZXing === 'undefined') { show('info', '這個瀏覽器不能掃描，請直接輸入電話或會員編號。'); render(); return; }
  try {
    topupStream = await openScanCamera();
    sh.scan = true; render();
    const tick = async () => {
      if (!topupStream) return;
      if (U.sheet !== sh || !sh.scan) { stopTopupScan(); return; }
      const v = document.getElementById('topup-video');
      if (v && !v.srcObject) { v.srcObject = topupStream; v.play().catch(() => {}); }
      try {
        const found = v && v.readyState >= 2 ? await detectFrameCodes(v) : [];
        const raw = found.map(x => String(x.rawValue || '').trim()).find(t => /^(YUME-MEMBER\|)?(\d{8}|L\d{7})$/.test(t));
        if (raw) { stopTopupScan(); sh.query = raw; render(); A.topupLookup(); return; }
      } catch (e) { /* 這張畫面讀不到，下一張再試 */ }
      setTimeout(tick, 300);
    };
    tick();
  } catch (e) { stopTopupScan(); show('failure', scanFailText(e, '直接輸入電話或會員編號。')); render(); }
}
// 先記收據才送出，結果不明不能靠重選金額或重開畫面換交易編號。
const topupIntentKey = (staff, member) => 'yv-topup-' + JSON.stringify([staff, member]);
function readTopupIntent(staff, member) {
  const value = localStorage.getItem(topupIntentKey(staff, member));
  if (value == null) return null;
  const r = JSON.parse(value);
  if (!r?.txId || r.staff !== staff || r.memberCode !== member) throw new Error('無法核對原收款');
  return r;
}
function selectTopupMember(sh, m) {
  const staff = U.user?.id;
  if (!staff) return;
  const r = readTopupIntent(staff, m.memberCode);
  Object.assign(sh, { found: m, candidates: [], step: 'confirm', confirmedBy: staff,
    txId: r?.txId || 'st-' + Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join(''),
    error: r ? '上筆結果待確認，請重送原收款，勿重複收款。' : null });
  if (r) Object.assign(sh, { amount: String(r.amount), quick: null, method: r.method });
}
const topupAmountOf = sh => (sh.amount ? parseInt(sh.amount, 10) : (sh.quick || null));
function sheetShopTopup(sh) {
  if (!LIVE) return sheetFrame({ title: '會員儲值', left: tb('取消', 'closeSheet'), cls: 'short', body: card(`<div class="stack center" style="gap:10px"><span style="color:var(--pink)">${icon('info', 36)}</span><b>會員儲值要接後端才能用</b><span class="cap soft">錢包資料在後端，本機模式沒有餘額資料。網址加上 ?api= 接後端再試。</span></div>`, 'p24') });
  if (sh.step === 'done' && sh.result) {
    const r = sh.result;
    const body = `<div class="success" id="shop-topup-done"><span class="mark" style="--b:var(--green)">${icon('check', 40, 3)}</span><div class="t-big" style="font-size:28px">儲值完成</div><div class="num" style="font-size:40px;font-weight:900;color:var(--pink-deep)">+${money(sh.doneAmount)}</div><div class="sub bold soft">${esc(r.name)}${contactBadge(r.memberCode, r.contactReported)}・會員 ${esc(memberNoText(r.memberCode))}・目前餘額 ${money(r.balance)}${r.duplicate ? '・這筆已經入帳過了，沒有重複入帳' : ''}</div></div>`
      + btn('再儲值一筆', 'topupAgain', null, { kind: 'secondary', ic: 'coins', cls: 'shop-topup-again' });
    return sheetFrame({ title: '完成', body, footer: btn('完成', 'closeSheet', null, { ic: 'arrow-right', cls: 'shop-topup-finish' }), cls: 'short' });
  }
  if (sh.step === 'confirm' && sh.found) {
    const m = sh.found, amount = topupAmountOf(sh);
    let body = card(`<div class="stack" style="gap:2px"><b style="font-size:20px">${esc(m.name)}${contactBadge(m.memberCode, m.contactReported)}</b><span class="cap soft num">會員 ${esc(memberNoText(m.memberCode))}</span><span class="sub bold">目前餘額 ${money(m.balance)}</span></div>`, 'p16');
    body += `<div class="stack g8"><b class="sub">儲值金額</b><div class="row g8 wrap">${[500, 1000, 3000, 5000].map(v => `<button class="paybtn${sh.quick === v && !sh.amount ? ' on' : ''}" style="--fg:var(--pink-deep)"${act('topupQuick', v)} aria-pressed="${sh.quick === v && !sh.amount}">${money(v)}</button>`).join('')}</div>${inp('sheet.amount', { ph: '自訂金額（NT$）', num: true, cls: 'big num' })}</div>`;
    body += `<div class="stack g8"><b class="sub">收款方式</b><div class="paygrid">${['現金', '轉帳', 'LINE Pay', '街口支付'].map(k => `<button class="paybtn${sh.method === k ? ' on' : ''}" style="--fg:var(--pink-deep)"${act('topupMethod', k)} aria-pressed="${sh.method === k}">${k}</button>`).join('')}</div></div>`;
    if (sh.error) body += `<div class="cap bold" style="color:var(--danger)">${esc(sh.error)}</div>`;
    body += btn(sh.busy ? '入帳中…' : amount ? (sh.method === '現金' ? `已收現金 ${money(amount)}，確認儲值` : `已收 ${sh.method} ${money(amount)}，確認儲值`) : '確認儲值', 'topupSubmit', null, { ic: 'check', dis: sh.busy || !amount, cls: 'shop-topup-confirm' })
      + btn('換一位會員', 'topupChangeMember', null, { kind: 'secondary', ic: 'user-round' });
    return sheetFrame({ title: '會員儲值', left: tb('取消', 'closeSheet'), cls: 'short', body });
  }
  let body = `<div class="row g8 wrap"><button class="cbtn ghost shop-topup-scan"${act('topupScan')}>${icon('camera', 16)}${sh.scan ? '停止掃描' : '掃會員 QR'}</button></div>${sh.scan ? '<video id="topup-video" playsinline muted style="width:100%;max-height:280px;border-radius:12px;background:#000"></video>' : ''}`;
  body += `<div class="field"><label for="f-sheet-query">掃不到時，輸入電話或會員編號</label><div class="row g8"><span class="grow">${inp('sheet.query', { ph: '例如 0912345089', num: true, cls: 'num' })}</span>${btn(sh.busy ? '查詢中…' : '查詢', 'topupLookup', null, { ic: 'search', dis: sh.busy || !(sh.query || '').trim(), cls: 'shop-topup-lookup' })}</div></div>`;
  if (sh.candidates?.length > 1) body += `<div class="stack g8" id="topup-pick"><div class="cap bold soft">有 ${sh.candidates.length} 位符合，請點選本人：</div>${sh.candidates.map(m => `<button class="paybtn" style="--fg:var(--pink-deep)"${act('topupPick', m.memberCode)}>${icon('heart', 18)}${esc(m.name)}${contactBadge(m.memberCode, m.contactReported)}・${esc(memberNoText(m.memberCode))}・餘額 ${money(m.balance)}</button>`).join('')}</div>`;
  if (sh.error) body += `<div class="cap bold" style="color:var(--danger)">${esc(sh.error)}</div>`;
  return sheetFrame({ title: '會員儲值', left: tb('取消', 'closeSheet'), cls: 'short', body });
}

// 實收只存在收款視窗，空白和 0 不同。預覽、確認及完成頁共用同一套整數檢查。
function seatCashState(raw, total, payment) {
  const text = String(raw ?? '').trim();
  if (payment !== 'cash' || total <= 0 || !text) return {};
  const given = Number(text);
  if (!/^[0-9]+$/.test(text) || !Number.isSafeInteger(given)) return { error: '請輸入有效的台幣整數金額。' };
  if (given < total) return { error: `實收不足，還差 ${money(total - given)}。` };
  return { given, change: given - total };
}
function seatPaymentAmounts(record, cashGiven) {
  // 本機示範沒有 Worker 回覆，沿用原來的總額畫面。
  if (!LIVE || record.payment !== 'cash' || record.total <= 0) {
    return `<div class="num" style="font-size:40px;font-weight:900;color:var(--pink-deep)">${money(record.total)}</div>`;
  }
  const cash = seatCashState(cashGiven, record.total, record.payment);
  const line = (title, value, cls = '') => `<div class="cash-line ${cls}"><span>${title}</span><span class="num">${money(value)}</span></div>`;
  return `<div class="cash-summary">${line('應收', record.total)}${cash.given == null ? '' : line('實收', cash.given) + line('找零', cash.change, 'cash-change')}</div>`;
}
// ----- 店鋪座位：收款（照 Coser 收款畫面；2026-11-03） -----
// 懸浮視窗按「結帳」→「你確定要結帳嗎><」→ 這裡；「返回」回到懸浮視窗。應收＝座位費（開桌＋續座）＋加購。
// LINE Pay（2026-11-20）：選了顯示店家收款 QR（用 LINE_PAY_URL 固定連結產生），客人掃描並輸入相同金額付款；店員確認收到才按「已收款，完成結帳」。
// 每次開桌單固定紀錄編號，重整後即使座號與金額相同也不能換單。
function sameSeatRecord(sh) {
  const ss = sh?.recordID && seatSession(sh.id ?? sh.seatID);
  return !!ss && ss.id === sh.recordID && (sh.checkedDue == null || sh.checkedDue === seatTotal(ss));
}
function keepSeatRecord(sh) {
  if (!sh || U.sheet !== sh) return false;
  if (sameSeatRecord(sh)) return true;
  U.confirm = null;
  A.closeSheet();
  show('failure', sh.checkedDue != null && seatSession(sh.id)?.id === sh.recordID
    ? '金額已變動，請重新確認。' : '這桌已結帳或換客，請重新開啟桌單。');
  return false;
}

function sheetSeatPay(sh) {
  if (sh.checkoutPending) {
    const r = sh.checkoutPending;
    const title = sh.checkoutError ? '結帳未受理' : '結帳待同步';
    const body = `<div class="stack g8" role="status" id="seat-pay-status"><b>座位 ${esc(r.seatID)}・${money(r.total)}</b>`
      + (sh.checkoutError ? `<div>${esc(sh.checkoutError)}</div>` : '<div>尚未收到後端確認。</div>')
      + '<div>如已收款，請先核帳，勿重複收款。</div></div>';
    const reopen = sh.billRejected ? btn(sh.busy ? '重讀中…' : '重開帳單', 'seatReopenBill', null, { dis: !!sh.busy }) : '';
    return sheetFrame({ title, body: body + reopen, footer: btn('關閉', 'closeSheet', null, { kind: 'secondary' }), cls: 'short' });
  }
  if (sh.finished) {
    const r = sh.finished, n = r.addOns.reduce((k, a) => k + a.quantity, 0);
    let d = `座位 ${r.seatID}`; if (r.payment) d += `・${PAY[r.payment].label}`; if (n) d += `・加購 ${n} 件`; if (r.debtor) d += `・${r.debtor}`; if (r.memberID) d += `・會員 ${memberNoText(r.memberID)}`; if (r.carrier) d += `・載具 ${r.carrier}`;
    const title = r.total === 0 ? '結帳完成' : '收款完成';
    const body = `<div class="success" id="seat-pay-done"><span class="mark" style="--b:var(--green)">${icon('check', 40, 3)}</span><div class="t-big" style="font-size:28px">${title}</div>${seatPaymentAmounts(r, sh.cashGiven)}<div class="sub bold soft">${esc(d)}</div></div>`;
    return sheetFrame({ title: '完成', body, footer: btn('完成', 'closeSheet', null, { ic: 'arrow-right', cls: 'seat-pay-finish' }), cls: 'short' });
  }
  const ss = seatSession(sh.id);
  if (!sameSeatRecord(sh)) return sheetFrame({ title: '收款', left: tb('返回', 'closeSheet'), body: empty('armchair', '這桌已結帳或換客，請重新開啟桌單。'), cls: 'short' });
  const total = seatTotal(ss), lv = seatLevel(seatRemain(ss));
  if (sh.billKey && sh.billKey !== seatShopBillKey(ss)) return sheetFrame({ title: '收款', left: tb('返回', 'seatPayBack'), body: card('帳單已變動，請返回重新核對金額。'), cls: 'short' });
  if (sh.reviewBusy && isReviewStaff()) return sheetFrame({ title: '收款', body: reviewMemberBlock(sh), cls: 'short' });
  if (sh.busy || sh.payRetry) return sheetFrame({ title: '收款', body: card(info('本桌應收', money(total)) +
    (sh.busy ? '正在核對收款，請稍候…' : info('原收款方式', PAY[sh.payment].label) + '尚未確認結帳結果。請勿再次收款，請重試原單。')) +
    (sh.busy ? '' : btn('重試原結帳', 'seatDoCheckout')), cls: 'short' });
  const cash = seatCashState(sh.cashGiven, total, sh.payment);
  const carrierBad = total > 0 && !carrierValid(sh.carrier);
  const feeLines = seatFeeLines(ss).map(([t, v], i) => `<div class="row" id="seat-fee-line-${i}"><div class="grow"><div class="bold sub">座位費・${esc(t)}</div></div><b class="num">${money(v)}</b></div>`).join('');
  const lines = feeLines + (ss.addOns.length ? ss.addOns.map(a => `<div class="row"><div class="grow"><div class="bold sub">${esc(`${a.maidName}・${a.name}`)}</div><div class="cap soft num">${money(a.unitPrice)} × ${a.quantity}</div></div><b class="num">${money(a.unitPrice * a.quantity)}</b></div>`).join('') : `<div class="sub soft">沒有加購。</div>`);
  let body = card(`<div class="row g8 heavy sub soft">${icon('armchair', 16)}座位 ${sh.id}・${clockText(ss.startedAt)}～${clockText(ss.endsAt)}</div><div class="row g8 heavy sub soft">${icon('coins', 16)}幣別：台幣（NT$）</div>${lines}${HR}<div class="row"><b class="grow">應收</b><b class="num" id="seat-pay-total" style="font-size:34px;font-weight:900;color:var(--pink-deep)">${money(total)}</b></div>`);
  body += seatPaidItemsHTML(sh, ss);
  if (total > 0) {
    // 載具（2026-12-04，只記錄）：在選收款方式之前先刷／輸入；存進結帳紀錄，不即時開立電子發票。可略過。
    if (!isReviewStaff()) body += `<div class="field"><label for="f-sheet-carrier">載具（選填，手機條碼）</label><div class="row g8"><span class="grow">${inp('sheet.carrier', { ph: '例如 /AB12C+3', cls: carrierBad ? 'bad' : '' })}</span><button class="cbtn ghost seat-carrier-scan"${act('seatCarrierScan')}>${icon('camera', 16)}${sh.carrierScan ? '停止掃描' : '掃描載具'}</button></div>${sh.carrierScan ? '<video id="seat-carrier-video" playsinline muted style="width:100%;max-height:280px;border-radius:12px;background:#000"></video>' : ''}${carrierBad ? '<div class="cap bold" style="color:var(--danger)">格式不對：要是「/」開頭加 7 碼（數字、大寫英文字母或 . + -）。</div>' : ''}</div>`;
    body += `<div class="stack g8"><b style="font-size:17px">收款方式</b><div class="paygrid">${(isReviewStaff() ? ['cash'] : seatShopPayments(ss)).map(k => `<button class="paybtn${sh.payment === k ? ' on' : ''}" id="seat-pay-${k}" style="--fg:${PAY[k].fg}"${act('seatPayMethod', k)} aria-pressed="${sh.payment === k}">${payIcon(PAY[k])}${PAY[k].label}</button>`).join('')}</div></div>`;
    if (sh.payment === 'cash') {
      const keys = [100, 500, 1000, 'exact'].map(v => `<button type="button" style="min-height:44px"${act('seatCashPick', v)}>${v === 'exact' ? '剛好' : v}</button>`).join('');
      const hint = cash.error ?? (cash.change == null ? '' : `找零 ${money(cash.change)}`);
      body += `<div class="field"><label for="f-sheet-cashGiven">實收金額（選填）</label>${inp('sheet.cashGiven', { ph: '例如 1000（NT$）', num: true, cls: cash.error ? 'big num bad' : 'big num' })}<div class="seg" role="group" aria-label="快速填入實收金額">${keys}</div>${hint ? `<b id="seat-change" role="status" style="font-size:20px;color:${cash.error ? 'var(--danger)' : 'var(--green-deep)'}">${esc(hint)}</b>` : ''}</div>`;
    }
    if (!isReviewStaff() && sh.payment === 'linePay') body += `<div class="stack g8"><b class="sub">請對方掃描 QR Code，並輸入相同金額付款。</b><div class="qr" id="seat-linepay-qr" role="img" aria-label="LINE Pay 收款 QR code">${qrSvg(LINE_PAY_URL)}<div class="sub heavy" style="text-align:center;margin-top:8px">${LINE_PAY_MERCHANT}</div></div><a class="btn secondary" style="text-decoration:none;--b:var(--line-pay)" href="${LINE_PAY_URL}" target="_blank" rel="noopener">${icon('arrow-up-right', 20, 2.6)}<span>開啟 LINE Pay 付款頁</span></a></div>`;
    // 2026-11-10：店鋪會員（選填），消費記在這位會員名下。現場通常問客人電話：輸入電話（完整號碼）或會員編號都可以
    body += isReviewStaff() ? reviewMemberBlock(sh) : seatShopHas(ss) ? card(info('綁定會員', esc(memberNoText(ss.memberID)))) : seatMemberField(sh, 'seatMemberPick');
  }
  const memberBad = total > 0 && !seatShopHas(ss) && !['none', 'ok'].includes(seatMemberLookup(sh.member, sh.memberPick).st);
  body += btn(total === 0 ? '確認結帳（不用收錢）' : sh.payment === 'linePay' ? '已收款，完成結帳' : `確認收款 ${money(total)}`, 'seatDoCheckout', null, { ic: 'check', dis: memberBad || carrierBad || !!cash.error, cls: 'seat-confirm' })
    + testNotice();
  return sheetFrame({ title: '收款', left: tb('返回', 'seatPayBack'), body });
}

// ----- 女僕管理帳號：錢箱、女僕表單（2026-11-05） -----
function sheetShopCash(sh) {
  const t = sh.kind === 'opening' ? '起始現金' : '下班前清點';
  const opts = cashRegistrarOptions(sh.day);
  const reg = `<div class="stack g8"><b class="sub">登記人（必選）</b>${opts.fallback ? '<div class="cap soft">這天還沒有公布的班表，先列全部在職女僕。</div>' : ''}<div class="row g8 wrap" id="shop-cash-registrars">${opts.names.map(n => `<button class="cbtn ${sh.registrar === n ? '' : 'ghost'}" data-reg="${esc(n)}"${act('shopCashRegistrar', n)} aria-pressed="${sh.registrar === n}">${esc(n)}</button>`).join('')}</div></div>`;
  const body = `<b>營業日 ${esc(sh.day)}　開表帳號 ${esc(sh.owner)}</b><div class="field">${inp('sheet.amount', { ph: '例如 2000（NT$）', num: true, cls: 'big num', enter: 'saveShopCash' })}</div>` + reg + btn('儲存', 'saveShopCash', null, { ic: 'check', dis: sh.amount === '' || !sh.registrar, cls: 'shop-cash-save' });
  return sheetFrame({ title: t, left: tb('取消', 'closeSheet'), body, cls: 'short' });
}
function sheetMaidForm(sh) {
  const f = sh.form;
  let body = `<div class="field"><label for="f-sheet-form-name">名字</label>${inp('sheet.form.name', { ph: '例如 小雪' })}</div>`;
  body += `<div class="stack g8"><b class="sub">顏色（加購資料夾的底色）</b><div class="swatches">${PALETTE.map(h => `<button class="swatch-btn${f.colorHex === h ? ' on' : ''}" style="background:#${h};color:${readableInk(h)}"${act('maidColor', h)} aria-label="顏色 ${h}" aria-pressed="${f.colorHex === h}">${f.colorHex === h ? icon('check', 18, 3) : ''}</button>`).join('')}</div></div>`;
  body += `<div class="row g8"><div class="field grow"><label for="f-sheet-form-studentNo">學號</label>${inp('sheet.form.studentNo', { ph: '例如 07' })}</div><div class="field grow"><label for="f-sheet-form-joinedAt">到職日</label>${inp('sheet.form.joinedAt', { type: 'date' })}</div></div>`;
  body += `<div class="stack g8"><b class="sub">公式照</b><div class="row g8">${f.photo && f.photo === publicMaidPhoto(sh.id) ? `<img src="${esc(f.photo)}" alt="公式照" id="maid-photo-preview" style="width:72px;height:96px;object-fit:cover;border-radius:12px">` : f.photo ? `<div style="width:72px;height:96px;border-radius:12px;background:var(--cream);display:grid;place-items:center"><span class="cap soft">待公布</span></div>` : `<div class="cap soft">還沒有公式照</div>`}<span class="grow"></span>${f.photoBusy ? '<span class="cap soft">上傳中…</span>' : `<label class="cbtn ghost filebtn">${icon('image', 16)}${f.photo ? '換一張' : '上傳'}<input type="file" accept="image/*" data-photos="maidPhoto"></label>`}${f.photo ? `<button class="cbtn ghost"${act('maidPhotoClear')}>移除</button>` : ''}</div><div class="cap soft">學院 App、女僕端「我的資料」會顯示。</div></div>`;
  body += `<div class="field"><label for="f-sheet-form-coserID">CoserID（排班識別）</label>${inp('sheet.form.coserID', { ph: '例如 xiaoyan（排班與歸屬用的 Coser 代號）' })}</div>`;
  // 2026-12-06 Yume 指示：名冊不顯示價目敘述，原「價格（台幣）」固定價列表整段移除（儲存仍照固定價帶入）
  if (sh.id) body += `<button class="switch" role="switch" id="maid-active" aria-checked="${f.active}"${act('maidActive')}><span class="stack" style="gap:2px;text-align:left"><b>在店裡（出現在座位加購）</b></span><span class="knob"></span></button>`;
  body += btn(sh.id ? '儲存' : '新增女僕', 'saveMaid', null, { ic: 'check', cls: 'save-maid' });
  return sheetFrame({ title: sh.id ? '修改女僕' : '新增女僕', left: tb('取消', 'closeSheet'), body });
}

function maidFolder(f, ss, only, sh) {
  const m = f.maid, open = sh.openMaids?.[m.id] ?? only;
  const picked = f.items.reduce((n, i) => n + seatQty(ss, i.id), 0);
  const label = [m.name, `${f.items.length} 項`, open ? '已展開' : '已收起'].filter(Boolean).join('，');
  const tiles = f.items.map(it => {
    const qty = seatQty(ss, it.id), hex = m.colorHex, bar = shadeHex(hex);
    return `<div class="ptile-wrap"${isSeatCheki(it.kind) ? ' data-cheki' : ''} id="seat-item-${esc(it.id)}"><button class="ptile" style="--pbg:#${hex};--pink-on:${readableInk(hex)};--pbar:#${bar};--pbar-on:${readableInk(bar)}"${act('seatAddPick', it.id)} aria-label="${esc(`${it.name}，${money(it.price)}`)}"><span class="pn">${esc(it.name)}</span><span class="pb"><b>${money(it.price)}</b></span></button></div>`;
  }).join('');
  return `<section class="folder${open ? ' open' : ''}" style="${tintVars(m.colorHex)}"><button class="folder-h" id="maid-folder-${esc(m.id)}"${act('seatMaidFolder', m.id, only ? 1 : 0)} aria-expanded="${open}" aria-label="${esc(label)}"><span class="grow stack" style="min-width:0"><span class="c ellip">${esc(m.name)}</span></span><span class="cnt">${f.items.length} 項</span><span class="chev">${icon('chevron-down', 22, 3)}</span></button>${open ? `<div class="folder-b"><div class="tile-grid">${tiles}</div></div>` : ''}</section>`;
}

function sheetCalendar(sh) {
  // 女僕管理帳號：列有座位結帳的日子（2026-11-05）
  const shopMode = role() === 'maidManager';
  const recent = (shopMode ? [...new Set(seatBoard().history.map(scDay))].sort().reverse() : activeDays(U.user)).slice(0, 10);
  const body = btn(`今天・${dayText(today())}`, 'calPick', today(), { ic: 'sun' }) + monthGrid(sh.month, selDay(), null, today(), 'calPick', 'calMonth')
    + (recent.length ? card(stitle(shopMode ? '有座位結帳的日子' : '有記帳的日子') + recent.map(d => `<button class="row" style="min-height:44px;width:100%"${act('calPick', d)}><b class="sub">${esc(relDay(d))}</b>${dayInfo(d)?.label ? `<span class="cap bold ellip" style="color:var(--pink-deep)">${esc(dayInfo(d).label)}</span>` : ''}<span class="grow"></span>${d === selDay() ? `<span style="color:var(--pink)">${icon('check', 18, 3)}</span>` : ''}</button>`).join(HR)) : '');
  return sheetFrame({ title: '選日期', left: tb('關閉', 'closeSheet'), body });
}

// ----- 收款 -----
function sheetPayment(sh) {
  if (sh.checkoutPending) {
    const title = sh.checkoutError ? '未受理，請核對收款' : '收款待送，請勿重複收款';
    const body = card('<b>' + title + '</b><div>' + esc(sh.checkoutError || '') + '</div><div>' + esc(sh.checkoutPending.id) + '</div>'
      + money(sh.checkoutPending.total, sh.checkoutPending.currency));
    return sheetFrame({ title: '收款', body, footer: btn('下一位', 'closeSheet', null, { ic: 'arrow-right' }), cls: 'short' });
  }
  if (sh.finished) {
    const s = sh.finished;
    let d = `${payOf(s).label}・${saleItems(s)} 件`;
    if (s.day !== today()) d += `・記在 ${dayText(s.day)}`; if (s.debtor) d += `・${s.debtor}`; if (s.memberID) d += `・會員 ${memberNoText(s.memberID)}`;
    const body = `<div class="success"><span class="mark" style="--b:var(--green)">${icon('check', 40, 3)}</span><div class="t-big" style="font-size:28px">收款完成</div><div class="num" style="font-size:40px;font-weight:900;color:var(--pink-deep)">${money(s.total, s.currency)}</div><div class="sub bold soft">${esc(d)}</div></div>`;
    return sheetFrame({ title: '完成', body, footer: btn('下一位', 'closeSheet', null, { ic: 'arrow-right' }), cls: 'short' });
  }
  if (!U.cart.length) return sheetFrame({ title: '收款', left: tb('返回', 'closeSheet'), body: empty('shopping-bag', '購物車是空的，回到結帳畫面選商品。'), cls: 'short' });
  const held = paymentStockHold(sh);
  if (!held && !currentPayment(sh)) return sheetFrame({ title: '收款', left: tb('返回', 'closeSheet'), body: empty('search', paymentReviewMessage(sh)), cls: 'short' });
  const { total, owner, cur, day } = sh.opening, mc = isMemberCardOn(owner), isCurrentDay = day === today();
  let body = card(`<div class="row g8 heavy sub" style="color:${isCurrentDay ? 'var(--ink-soft)' : 'var(--orange-deep)'}">${icon('calendar', 16)}${esc(isCurrentDay ? `記在今天・${dayText(day)}` : `補記在 ${dayText(day)}`)}</div><div class="row g8 heavy sub" id="pay-currency" style="color:${cur === 'TWD' ? 'var(--ink-soft)' : 'var(--pink-deep)'}">${icon('coins', 16)}幣別：${CUR[cur].label}（${CUR[cur].symbol}）</div>${cartLines(cur, sh.opening.prices)}${HR}<div class="row"><b class="grow">應收</b><b class="num" style="font-size:34px;font-weight:900;color:var(--pink-deep)">${money(total, cur)}</b></div>`);
  body += `<div class="stack g8"><b style="font-size:17px">收款方式</b><div class="paygrid">${['cash', 'transfer', 'linePay', 'jkoPay', 'credit'].map(k => `<button class="paybtn${sh.payment === k ? ' on' : ''}" style="--fg:${PAY[k].fg}"${act('payMethod', k)} aria-pressed="${sh.payment === k}">${payIcon(PAY[k])}${PAY[k].label}</button>`).join('')}</div></div>`;
  const cash = saleCashState(sh.cashGiven, sh.payment, total, cur);
  if (sh.payment === 'cash') {
    const hint = cash.error || (cash.change != null ? '找零 ' + money(cash.change, cur) : '');
    body += `<div class="field"><label for="f-sheet-cashGiven">收到多少？（選填，幫你算找零）</label>${inp('sheet.cashGiven', { ph: `例如 2000（${CUR[cur].symbol}）`, num: true, cls: 'big num' })}${hint ? `<b style="font-size:20px;color:${cash.error ? 'var(--danger)' : 'var(--green-deep)'}">${esc(hint)}</b>` : ''}</div>`;
  }
  if (sh.payment === 'credit') {
    // 賒帳（2026-12-05 在 Coser 販售重新啟用）：記欠款人，之後在自己的對帳「待收款項」登記收回
    body += `<div class="field"><label for="f-cartDebtor">賒帳對象（名字或稱呼；有填會員就不用）</label>${inp('cartDebtor', { ph: '例如 小明' })}</div>`;
  }
  if (mc) {
    // 2026-11-10：輸入客人電話或店鋪會員編號（店鋪登記過的才行）；第一次在你這裡消費會自動加入你的會員
    const look = coserMemberLookup(U.cartMember, U.cartMemberPick);
    body += `<div class="field"><label for="f-cartMember">會員（選填，輸入電話或會員編號）</label>${inp('cartMember', { ph: '例如 0912345089', num: true, cls: look.st === 'bad' ? 'bad num' : 'num' })}${coserMemberHint(look, owner, 'cartMemberPick')}</div>`;
  }
  const memberBad = mc && !['none', 'ok'].includes(coserMemberLookup(U.cartMember, U.cartMemberPick).st);
  if (held) {
    // 原輸入只供人工核對。保留確認動作，不能再改動報價、實收或建立交易。
    body = `<fieldset disabled style="display:contents">${body}</fieldset>`
      + `<b class="sub">${stockIntentNotice}，勿重複收款。</b>`
      + btn(sh.intentSaved ? '已留存待核' : '庫存待核，確認留存', 'doCheckout', null,
        { ic: 'check', dis: sh.intentSaved || cash.change == null });
  } else body += btn(`確認收款 ${money(total, cur)}`, 'doCheckout', null, { ic: 'check', dis: memberBad || !!cash.error });
  body += testNotice();
  return sheetFrame({ title: '收款', left: tb('返回', 'closeSheet'), body });
}
function sheetSettle(sh) {
  const s = saleByID(sh.saleID);
  if (!s) return sheetFrame({ title: '登記已收到', left: tb('取消', 'closeSheet'), body: empty('search', '找不到這筆款項'), cls: 'short' });
  if (!currentCollection(sh, s) || collectionWaiting(s.id)) return sheetFrame({ title: '登記已收到', left: tb('取消', 'closeSheet'), body: empty('search', '款項已異動或待核對，請同步後重新確認。'), cls: 'short' });
  const body = card(saleRow(s, true)) + `<b style="font-size:17px">用什麼方式收到的？</b>` + SALE_SETTLE_METHODS.map(k => btn(PAY[k].label, 'settleWith', k, { ich: payIcon(PAY[k], 20, 2.6), style: `--b:${PAY[k].fg};--bs:rgba(0,0,0,.25)` })).join('');
  return sheetFrame({ title: '登記已收到', left: tb('取消', 'closeSheet'), body, cls: 'short' });
}
// 2026-12-05 定案：App 內不再登記新 Coser、不建立登入帳號、不設定／重設 Coser 密碼——帳號密碼一律由後台直接分配。
function sheetCash(sh) {
  const kind = sh.kind; const title = kind === 'opening' ? '起始現金' : '收攤實點現金'; const c = coser(sh.coserID);
  const body = `<div class="row g8 bold sub soft">${icon('calendar', 16)}${esc(dayText(sh.day))}</div>${c ? `<div class="row g8 bold sub soft" id="cash-coser">${icon('user', 16)}${esc(c.shortName)} 的錢箱</div>` : ''}${inp('sheet.text', { ph: `金額（${CUR[sh.currency].symbol}）`, num: true, cls: 'big num', enter: 'saveCash' })}${btn('儲存', 'saveCash', null, { ic: 'check', dis: sh.text === '' })}`;
  return sheetFrame({ title, left: tb('取消', 'closeSheet'), body, cls: 'short' });
}

// ----- 預約服裝（3 步驟：先選服裝 → 日曆選日期 → 借用單，2026-10-22） -----
function periodSummary(start, due) {
  if (!start) return `<div class="sub soft">先在日曆上點借用日。</div>`;
  if (!due) return `<div class="stack g8"><div class="row"><span class="grow sub soft">借用</span><b style="font-size:17px">${esc(dayText(start))}</b></div><div class="row"><span class="grow sub soft">歸還</span><b class="soft">再點歸還日（只借一天就再點同一天）</b></div></div>`;
  const res = diffDays(today(), start) > 0; const n = diffDays(start, due) + 1;
  return `<div class="stack g8"><div class="row"><span class="grow sub soft">借用</span><b style="font-size:17px">${esc(dayText(start))}</b></div><div class="row"><span class="grow sub soft">歸還</span><b style="font-size:17px;color:var(--pink-deep)">${esc(dayText(due))}</b></div><div class="cap bold" style="color:${res ? 'var(--blue-deep)' : 'var(--green-deep)'}">${res ? `共 ${n} 天・這是預約，到借用日才算借出` : `共 ${n} 天・今天就借出`}</div></div>`;
}
const md = k => { const d = dayDate(k); return `${d.getMonth() + 1}/${d.getDate()}`; };
const LEND_FILTERS = [['all', '全部'], ['now', '現在可借'], ['later', '之後可借']];
function lendFilterMatch(k, c) { const busy = !!activeLoan(c.id); return k === 'all' || (k === 'now' ? !busy && !c.suspended : busy); }
/** 卡片第二行：現在的狀況，讓人知道什麼時候有空 */
function availabilityText(c) {
  const st = costumeStatus(c);
  if (st === 'suspended') return '暫停借用・整理中';
  if (st === 'onLoan' || st === 'overdue') { const l = activeLoan(c.id); return st === 'overdue' ? '逾期未還' : `借用中・${md(l.dueDay)} 還`; }
  if (st === 'reserved') return `${md(upcomingLoans(c.id)[0].lentDay)} 起已預約`;
  return infoLine(c);
}
/** 這段日子中間有沒有被借走：有的話說明是哪一套、哪幾天 */
function lendClash(ids, start, due) {
  for (const id of ids) {
    const l = conflicting(id, start, due);
    if (l) return `${costumeDisplay(costumeByID(id))} 在 ${md(l.lentDay)}～${md(l.dueDay)} 已經借給 ${l.renter.name}，請改選日期。`;
  }
  return null;
}
function sheetLend(sh) {
  const left = sh.step > 1 ? tb('上一步', 'lendBack') : tb('取消', 'closeSheet');
  const right = sh.step > 1 ? tb('取消', 'closeSheet') : '';
  if (sh.step === 1) {
    const kw = sh.search.trim().toLowerCase();
    const list = S.costumes.filter(c => lendFilterMatch(sh.avail, c) && (!kw || [c.code, c.name, c.series, c.location || ''].some(x => x.toLowerCase().includes(kw))));
    const grid = list.length ? `<div class="costume-grid" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">${list.map(c => {
      const st = costumeStatus(c), on = sh.selected.includes(c.id), sus = st === 'suspended';
      return `<button class="ccard${on ? ' on' : ''}"${act('lendToggle', c.id)}${sus ? ' disabled style="opacity:.55"' : ''} aria-pressed="${on}">${photo(c, { overlay: `<span class="corner">${statusBadge(st)}</span>${sus ? '' : `<span class="corner-r" style="color:${on ? 'var(--pink)' : '#fff'};filter:drop-shadow(0 1px 2px rgba(0,0,0,.3))">${icon(on ? 'circle-check' : 'circle-plus', 30, 2.4)}</span>`}` })}<span class="nm">${esc(costumeDisplay(c))}</span><span class="sb" style="${st === 'overdue' ? 'color:var(--danger)' : ''}">${esc(availabilityText(c))}</span></button>`;
    }).join('')}</div>` : `<div class="stack center" style="gap:8px;padding:20px 0"><span class="soft">${icon('shirt', 40)}</span><b>找不到符合的服裝</b><span class="sub soft">換個關鍵字，或改選「全部」。</span></div>`;
    const body = stepHeader(1, 3, '借哪幾套？')
      + `<div class="search">${icon('search', 18)}${inp('sheet.search', { ph: '搜尋編號、角色、作品或位置' })}</div>`
      + `<div class="hscroll">${LEND_FILTERS.map(([k, t]) => chip(t, sh.avail === k, 'lendAvail', k, S.costumes.filter(c => lendFilterMatch(k, c)).length)).join('')}</div>` + grid;
    return sheetFrame({ title: '預約服裝', left, right, body, footer: btn(sh.selected.length ? `下一步：選日期（已選 ${sh.selected.length} 套）` : '請先選服裝', 'lendNext', null, { dis: !sh.selected.length }), cls: 'tall' });
  }
  const sel = sh.selected.map(costumeByID).filter(Boolean);
  const selBar = `<div class="stack g8" style="padding:10px;border-radius:14px;background:var(--pink-pale)"><span class="cap bold soft">要借 ${sel.length} 套</span><div class="hscroll">${sel.map(c => `<span class="row g8" style="padding:6px 12px 6px 6px;border-radius:999px;background:#fff;flex:none">${photo(c, { w: 32, r: 8, code: false })}<b class="sub">${esc(costumeDisplay(c))}</b></span>`).join('')}</div></div>`;
  if (sh.step === 2) {
    const latest = latestBookable();
    const body = stepHeader(2, 3, '什麼時候借？') + selBar
      + calGrid({ month: sh.month, min: today(), max: latest, picked: [sh.start, sh.due].filter(Boolean), range: [sh.start, sh.due], blocked: occupiedDayKeys(sh.selected), pick: 'lendPick', nav: 'lendMonth' })
      + (sh.start ? `<div class="row g8 wrap">${[[3, '借 3 天'], [7, '借 1 週'], [14, '借 2 週']].map(([n, t]) => chip(t, !!sh.due && addDays(sh.start, n) === sh.due, 'lendLen', n)).join('')}</div>` : '')
      + (sh.warning ? `<div class="row g8 bold sub" style="color:var(--danger);align-items:flex-start">${icon('triangle-alert', 18)}<span>${esc(sh.warning)}</span></div>` : '')
      + card(periodSummary(sh.start, sh.due)) + `<div class="cap soft">只能預約 ${BOOKING_WINDOW_MONTHS} 個月內（${esc(dayText(latest))} 以前）。</div>`;
    return sheetFrame({ title: '預約服裝', left, right, body, footer: btn(sh.due ? '下一步：填借用單' : (sh.start ? '再點歸還日' : '請先點借用日'), 'lendNext', null, { dis: !sh.start || !sh.due }), cls: 'tall' });
  }
  const recent = recentRenters(U.user);
  const name = sh.renterName.trim(); const res = diffDays(today(), sh.start) > 0;
  const body = stepHeader(3, 3, '填借用單') + selBar
    + (recent.length ? `<div class="stack g8"><span class="cap bold soft">最近的借用人</span><div class="hscroll">${recent.map((r, i) => chip(r.name, sh.renterName === r.name, 'lendRenter', i)).join('')}</div></div>` : '')
    + `<div class="field"><label for="f-sheet-renterName">借用人姓名（必填）</label>${inp('sheet.renterName', { ph: '例如 王小姐', cls: name ? '' : 'bad' })}</div>`
    + `<div class="field"><label for="f-sheet-renterPhone">聯絡方式（選填）</label>${inp('sheet.renterPhone', { ph: '電話、LINE 或 IG' })}</div>`
    + `<div class="field"><span class="flabel">借用用途</span><div class="row g8 wrap">${PURPOSES.map(p => chip(p, sh.purpose === p, 'lendPurpose', p)).join('')}</div></div>`
    + `<div class="field"><label for="f-sheet-event">活動名稱（選填）</label>${inp('sheet.event', { ph: '例如 FF45' })}</div>`
    + card(`<b style="font-size:17px">請確認</b>${periodSummary(sh.start, sh.due)}${HR}${info('借用人', [name, sh.renterPhone.trim()].filter(Boolean).join('・'))}${info('服裝', `${sel.length} 套`)}`)
    + btn(res ? `確認預約 ${sel.length} 套` : `確認借用 ${sel.length} 套`, 'doLend', null, { ic: 'check', dis: !name || !sel.length });
  return sheetFrame({ title: '預約服裝', left, right, body, cls: 'tall' });
}

// ----- 登記歸還 -----
function sheetReturn(sh) {
  const l = loanByID(sh.loanID), c = l && costumeByID(l.costumeID);
  if (!l || !c || !loanActive(l)) return sheetFrame({ title: '登記歸還', left: tb('關閉', 'closeSheet'), body: empty('circle-check', '這筆借用已處理或不存在'), cls: 'short' });
  const noteMissing = sh.condition && sh.condition !== 'normal' && !sh.note.trim();
  let body = card(`<div class="row" style="gap:14px">${photo(c, { w: 80 })}<div class="grow stack g8"><b style="font-size:17px">${esc(costumeDisplay(c))}</b><div class="row g8 bold sub">${icon('user-round', 16)}${esc([l.renter.name, l.renter.phone].filter(Boolean).join('・'))}</div><div>${dueBadge(dueState(l))}</div></div></div>${info('借用日期', dayText(l.lentDay))}${info('應歸還日', dayText(l.dueDay))}`);
  if (c.accessories.length) body += card(`<b style="font-size:17px">對照配件</b>${c.itemRemarks.length ? `<div class="row g8 cap bold" style="color:var(--orange-deep);align-items:flex-start">${icon('info', 16)}<span>借出時本來就沒有：${esc(c.itemRemarks.join('；'))}</span></div>` : ''}${c.accessories.map((a, i) => { const on = sh.checked.includes(a); return `<button class="check"${act('retCheck', i)} aria-pressed="${on}"><span style="color:${on ? 'var(--green)' : 'var(--ink-soft)'}">${icon(on ? 'square-check' : 'square', 24)}</span>${esc(a)}</button>`; }).join('')}`);
  body += card(`<b style="font-size:17px">服裝狀況</b><div class="cond">${Object.entries(CONDITION).map(([k, v]) => `<button class="${sh.condition === k ? 'on' : ''}" style="--fg:${v.fg}"${act('retCond', k)} aria-pressed="${sh.condition === k}">${icon(v.icon, 26)}${v.label}</button>`).join('')}</div>${sh.condition && sh.condition !== 'normal' ? `<div class="field"><label for="f-sheet-note">${sh.condition === 'damaged' ? '哪裡損壞？（必填）' : '少了什麼？（必填）'}</label>${inp('sheet.note', { ph: '簡單寫一下就好', area: true, cls: noteMissing ? 'bad' : '' })}</div>` : ''}`);
  body += btn('確認收到，完成歸還', 'doReturn', null, { ic: 'badge-check', cls: 'green', dis: !sh.condition || noteMissing });
  if (!sh.condition) body += `<div class="cap bold soft" style="text-align:center">請先選擇服裝狀況</div>`;
  return sheetFrame({ title: '登記歸還', left: tb('取消', 'closeSheet'), body });
}

// ----- 預約場地 -----
function qrSvg(text) {
  try {
    if (!window.qrcode) throw 0;
    qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
    const q = qrcode(0, 'M'); q.addData(text, 'Byte'); q.make();
    return q.createSvgTag({ cellSize: 6, margin: 0 });
  } catch (e) { return `<div class="stack center soft" style="padding:30px 0">${icon('qr-code', 120, 1.5)}<span class="cap">QR code 載入失敗</span></div>`; }
}
function venueInfo(b) {
  const v = VENUES[b.venue];
  return (v.qr && vActive(b) ? `<div class="qr" role="img" aria-label="預約 QR code">${qrSvg(vPayload(b))}</div><div class="cap soft" style="text-align:center">QR code 內容：預約編號、場地和時間（用途之後再決定）</div>` : '')
    + card(`${info('預約編號', b.id)}${info('場地', v.label)}${info('日期', dayText(b.day))}${info('時間', `${vTime(b)}（${b.endHour - b.startHour} 小時）`)}${b.note ? info('備註', b.note) : ''}${!vActive(b) ? info('狀態', '已取消', 'var(--danger)') : ''}`);
}
function sheetVenue(sh) {
  if (sh.done) {
    const b = venueBooking(sh.done);
    const body = `<div class="success" style="padding-bottom:0"><span class="mark">${icon('check', 40, 3)}</span><div class="t-big" style="font-size:28px">預約成功</div></div>` + venueInfo(b);
    return sheetFrame({ title: '預約成功', body, footer: btn('完成', 'closeSheet', null, { ic: 'check' }) });
  }
  // 日期用月曆（3 個月內），藍點＝選的場地那天已經有人預約（2026-10-22）
  const dayCal = calGrid({ month: sh.month, min: today(), max: latestBookable(), picked: [sh.day], dots: bookedVenueDays(sh.venue), pick: 'vDay', nav: 'vMonth', idPrefix: 'venueDay' })
    + `<div class="row g8 cap bold soft">${icon('calendar', 14)}${esc(dayText(sh.day))}</div>`;
  const slots = [];
  for (let h = OPEN_HOUR; h < CLOSE_HOUR; h++) {
    const sel = sh.start != null && h >= sh.start && h < sh.end;
    const past = slotPast(h, sh.day), taken = !!bookingAt(h, sh.day, sh.venue);
    const state = sel ? 'sel' : past ? 'past' : taken ? 'taken' : 'free';
    slots.push(`<button class="slot${sel ? ' sel' : ''}"${act('vSlot', h)}${state === 'past' || state === 'taken' ? ' disabled' : ''} aria-pressed="${sel}"><b>${clock(h)}</b><span>${state === 'taken' ? '已被預約' : state === 'past' ? '已過' : `到 ${clock(h + 1)}`}</span></button>`);
  }
  let body = stepHead(1, '哪一天？') + dayCal
    + stepHead(2, '哪個場地？') + `<div class="venue-pick">${VENUE_KEYS.map(v => `<button class="${sh.venue === v ? 'on' : ''}"${act('vVenue', v)} aria-pressed="${sh.venue === v}">${icon(VENUES[v].icon, 26)}${VENUES[v].label}</button>`).join('')}</div>`
    + stepHead(3, '幾點到幾點？') + `<div class="slots">${slots.join('')}</div>`;
  if (sh.start != null) body += card(`<b style="font-size:17px">請確認</b>${info('場地', VENUES[sh.venue].label)}${info('日期', dayText(sh.day))}${info('時間', `${clock(sh.start)}–${clock(sh.end)}（${sh.end - sh.start} 小時）`)}${inp('sheet.note', { ph: '備註（選填），例如 拍攝主題', cls: 'cream' })}`);
  body += btn(sh.start == null ? '請先選時段' : '確認預約', 'doVenue', null, { ic: 'check', dis: sh.start == null });
  return sheetFrame({ title: '預約場地', left: tb('取消', 'closeSheet'), body, cls: 'tall' });
}
function sheetVenueDetail(sh) {
  const b = venueBooking(sh.id);
  if (!b) return sheetFrame({ title: '場地預約', left: tb('關閉', 'closeSheet'), body: empty('search', '找不到這筆預約'), cls: 'short' });
  const can = isCoserUser() && b.coserID === U.user.coserID && vActive(b) && !slotPast(b.startHour, b.day);
  return sheetFrame({ title: '場地預約', left: tb('關閉', 'closeSheet'), body: venueInfo(b) + (can ? btn('取消這筆預約', 'askCancelVenue', b.id, { kind: 'secondary', ic: 'circle-x', style: '--b:var(--danger)' }) : ''), cls: 'short' });
}

// ----- 商品 -----
function productDraft(sh) {
  // 售價可以先留空（＝未定價），之後再補；大項目必填，之前建、還沒有大項目的商品可以空著（照 iOS）
  const category = (sh.category || '').trim();
  const legacy = sh.productID ? !categoryOf(productByID(sh.productID)) : false;
  if ((!category && !legacy) || !sh.name.trim()) return null;
  const prices = {};
  for (const c of CURRENCIES) { const t = sh.prices[c]; if (t !== '') prices[c] = parseInt(t, 10); }
  const digital = !!sh.digital;
  return { category, name: sh.name, prices, stock: digital || sh.stock === '' ? null : parseInt(sh.stock, 10), digital };
}
const palette = (sel, a) => `<div class="palette">${PALETTE.map((h, i) => `<button class="${sel === h ? 'on' : ''}" style="background:#${h};color:${readableInk(h)}"${act(a, h)} aria-label="顏色 ${i + 1}" aria-pressed="${sel === h}">${sel === h ? icon('check', 20, 3.2) : ''}</button>`).join('')}</div>`;
function sheetProduct(sh) {
  const u = U.user, themes = visibleThemes(u); const p = sh.productID ? productByID(sh.productID) : null;
  // 女僕個人帳號不能改價、不能刪除商品（2026-12-10 裁示第 14 項，後端也硬擋）：售價唯讀顯示，刪除鈕不出現；商品管理歸 Coser 端
  const maidPersonal = !!(maidOf(u) || (LIVE && u?.maidAccount));
  const cats = u.coserID ? ranked(categoriesOfCoser(u.coserID), displayOrder().categories) : [];
  const cat = (sh.category || '').trim();
  const match = sh.name.trim() && u.coserID ? themeForItem(sh.name, u.coserID) : null;
  // 1. 大項目：自己打種類，或點已經有的（大項目用自己的顏色，跟記帳資料夾一樣）
  let body = stepHead(1, '大項目') + `<div class="cap bold soft">例如 寫真、明信片</div>` + inp('sheet.category', { ph: '例如 寫真、明信片、套組' });
  if (cats.length) body += `<div class="row g8 wrap">${cats.map(c => seriesChip({ id: 'cat-' + c, coserID: u.coserID, work: c, character: '', tintHex: categoryTintHex(c, u.coserID) }, c === cat, 'pfCategory', c)).join('')}</div>`;
  // 2. 小項目：打完整名稱（＝品名）；點作品・角色會填「角色＋大項目」
  body += stepHead(2, '小項目') + `<div class="cap bold soft">例如 花火單書、芙莉蓮單書</div>` + inp('sheet.name', { ph: cat ? `例如 花火${cat}` : '例如 花火單書、芙莉蓮單書' });
  if (themes.length) body += `<div class="row g8 wrap">${themes.map(t => seriesChip(t, match?.id === t.id, 'pfItemTheme', t.id)).join('')}</div>`;
  // 3. 數量（＋售價）
  body += stepHead(3, '數量') + `<div class="cap bold soft">不知道可以先空著</div>`
    + (sh.digital ? '' : `<div class="field"><label for="f-sheet-stock">${sh.productID ? '目前庫存（點過的正確數量）' : '現在有幾件？（不知道可以先空著）'}</label>${inp('sheet.stock', { ph: '例如 30', num: true, cls: 'big num' })}</div>`)
    + `<button class="switch" role="switch" aria-checked="${sh.digital}"${act('pfDigital')}><b class="sub">電子檔（不計庫存）</b><span class="knob"></span></button>`
    + (maidPersonal
      ? `<div class="field"><label>售價（女僕帳號不能改價，售價請由 Coser 端管理）</label><div class="cap bold">${p ? (CURRENCIES.filter(c => p.prices?.[c] != null).map(c => `${CUR[c].label} ${CUR[c].symbol}${p.prices[c]}`).join('、') || '尚未定價') : '尚未定價'}</div></div>`
      : `<div class="field"><label>售價（不賣的幣別空著＝未定價，之後可以補）</label><div class="pricegrid">${CURRENCIES.map(c => `<div class="field" style="gap:4px"><label class="cap bold soft" for="f-sheet-prices-${c}">${CUR[c].label}（${CUR[c].symbol}）</label>${inp(`sheet.prices.${c}`, { ph: '未定價', num: true, cls: 'num' })}</div>`).join('')}</div></div>`)
    + btn(sh.productID ? '儲存' : '新增商品', 'pfSave', null, { ic: 'check', dis: !productDraft(sh) });
  if (p) body += `${HR}${btn(p.discontinued ? '恢復販售' : '停售（先不賣，之後可以恢復）', 'pfDiscontinue', null, { kind: 'secondary', ic: p.discontinued ? 'circle-play' : 'circle-pause' })}${maidPersonal ? '' : `${btn('刪除商品', 'askDeleteProduct', null, { kind: 'secondary', ic: 'trash-2', style: '--b:var(--danger)' })}<div class="cap soft">刪除後找不回來；過去的交易紀錄不受影響。只是暫時不賣的話，用「停售」就好。</div>`}`;
  return sheetFrame({ title: sh.productID ? '修改商品' : '新增商品', left: tb('取消', 'closeSheet'), body, cls: 'tall' });
}
// ----- 今日菜單幣別（2026-10-27） -----
function sheetMenuCurrency(sh) {
  const cur = menuCurrencyOf(U.user.coserID, sh.day);
  const body = `<div class="sub soft">選了之後，商品格子顯示這個幣別的售價，交易也用這個幣別記。每天各自記住，預設台幣；沒有這個幣別售價的商品會灰掉（未定價）。</div><div class="curopts">${CURRENCIES.map(c => `<button class="${c === cur ? 'on' : ''}" id="menucur-${c}"${act('setMenuCur', c)} aria-pressed="${c === cur}">${CUR[c].label}<span>${CUR[c].symbol}</span></button>`).join('')}</div>`;
  return sheetFrame({ title: `今日菜單幣別・${dayText(sh.day)}`, left: tb('關閉', 'closeSheet'), body, cls: 'short' });
}

// ----- 合約照片（名冊檢視用；「登記新 Coser」表單已於 2026-12-05 移除，改由後台直接建立） -----
const photoPages = (srcs, delAct) => srcs.length ? `<div class="pages">${srcs.map((x, i) => `<div class="cpage"><img src="${esc(safeMediaUrl(x.src))}" alt="合約第 ${i + 1} 頁">${delAct ? `<button class="del"${act(delAct, x.id)} aria-label="刪除第 ${i + 1} 頁">${icon('x', 16, 3)}</button>` : ''}<span class="cap bold soft">第 ${i + 1} 頁</span></div>`).join('')}</div>` : '';
const photoButtons = target => `<div class="row g8 wrap"><label class="cbtn filebtn">${icon('camera', 16)}拍照<input type="file" accept="image/*" capture="environment" data-photos="${target}"></label><label class="cbtn ghost filebtn">${icon('image', 16)}從相簿選<input type="file" accept="image/*" multiple data-photos="${target}"></label></div>`;
function sheetProfile(sh) {
  const r = rosterProfile(sh.id); if (!r) return sheetFrame({ title: 'Coser 資料', left: tb('關閉', 'closeSheet'), body: empty('search', '找不到這位 Coser') });
  let body = `<div class="row" style="gap:14px">${avatar(coser(r.id), 54)}<div class="grow"><div class="t-big">${esc(r.cosName)}</div><div class="cap soft">CoserID：${esc(r.id)}・登入帳號：${esc(r.loginEmail || '未填')}</div></div></div>`;
  body += card(info('狀態', r.status) + info('本名', r.realName) + info('方案', (r.plan ? planLabel(r.plan) : '未填') + (r.planNote ? `（${r.planNote}）` : '')) + info('簽約日期', r.contractDate ? dayText(r.contractDate) : '未填') + info('合約到期日', r.contractEndDate ? dayText(r.contractEndDate) : '未填') + info('IG', r.igAccount || '—') + info('簽約時 IG 粉絲', r.igFollowers != null ? String(r.igFollowers) : '—') + r.socials.map(so => info(socialName(so), so.handle + (so.followers != null ? `・粉絲 ${so.followers}` : ''))).join(''));
  // 2026-12-05：不在 App 裡重試建立帳號——帳號密碼由後台直接分配
  const notionOnly = LIVE && !r.photosLoaded && r.notionPhotos ? `<div class="cap soft">Notion 上有 ${r.notionPhotos} 張合約照片${r.photos.length ? '（有些是直接在 Notion 上傳的，這裡看不到）' : '，是直接在 Notion 上傳的，請到 Notion 查看'}。</div>` : '';
  body += card(stitle('合約照片', Math.max(r.photos.length, LIVE ? r.notionPhotos || 0 : 0)) + notionOnly + (r.photos.length && COSER_PHOTOS_PUBLISHED ? photoPages([...r.photos].sort((a, b) => a.page - b.page), 'profDelPhoto') : r.photos.length ? `<div class="cap soft">合約照片先不公布（待公布）。</div>` : notionOnly ? '' : `<div class="cap soft">還沒有合約照片。</div>`) + (sh.photoBusy ? '<div class="cap soft">照片上傳中…</div>' : notionOnly ? '' : photoButtons('profile')));
  return sheetFrame({ title: 'Coser 資料', left: tb('關閉', 'closeSheet'), body, cls: 'tall' });
}
function sheetRestock(sh) {
  const p = productByID(sh.productID); if (!p) return sheetFrame({ title: '進貨', left: tb('取消', 'closeSheet'), body: empty('search', '找不到這個商品'), cls: 'short' });
  const add = parseInt(sh.text || '0', 10), cur = p.stock ?? 0;
  const body = `<div class="t-title">${esc(p.name)}</div><div class="sub soft">目前：${p.stock != null ? `${p.stock} 件` : '未盤點（從 0 開始算）'}</div><b style="font-size:17px">這次進了幾件？</b>${inp('sheet.text', { ph: '數量', num: true, cls: 'big num' })}<div class="row g8 wrap">${[1, 5, 10, 50].map(n => `<button class="cbtn ghost"${act('rsAdd', n)}>+${n}</button>`).join('')}</div>${add > 0 ? `<b style="font-size:20px;color:var(--green-deep)">進貨後：${cur + add} 件</b>` : ''}${btn('確認進貨', 'doRestock', null, { ic: 'package', dis: !(add > 0) })}<button class="link" style="align-self:center;color:var(--pink-deep)"${act('openCount', p.id)}>數量不對？直接改成點到的數量</button>`;
  return sheetFrame({ title: '進貨', left: tb('取消', 'closeSheet'), body, cls: 'short' });
}
// 舊快取可能比退件更早。不論離線或重開，該商品必須等到重讀完成。
function rejectedProducts(op) {
  // 舊退件的 true 代表整筆待核對。部分核實後只記未解鎖的 ID，原單與異動明細不變。
  if (Array.isArray(op.recheck)) return op.recheck;
  if (op.kind === 'stock') return [op['商品ID']];
  return op.kind === 'sale' ? (op.movements || []).map(m => m['商品ID']) : [];
}
// 只追蹤既有商品的改價（含清價和併盤點），不改建檔或純盤點。
const hasPrices = fields => CURRENCIES.some(c => CUR_PRICE_COL[c] in (fields || {}));
function priceEdit(op) {
  const edit = op.db === 'products' ? op : op.productEdit;
  if (edit?.expectedProductVersion === undefined || !hasPrices(edit.fields)) return null;
  return { id: op.db === 'products' ? op.key : op['商品ID'], fields: edit.fields };
}
function priceWaiting(id) {
  if (!LIVE) return false;
  const matches = o => o.by === U.user?.id && priceEdit(o)?.id === id;
  return productByID(id)?._pricePending || LIVE.outbox.some(o => !o.rejectedAt && matches(o)) ||
    LIVE.rejected.some(o => o.recheck && matches(o));
}
const priceReviewMessage = '售價已變動或待核對，請同步後重新開啟收款並確認。';
// 「今天」在開收款頁時固定。只容許本人從原表單調整數量，不用隔日菜單改寫報價。
function paymentPrices() {
  if (!U.user || U.cart.some(i => priceWaiting(i.productID))) return null;
  const openedOn = today(), picked = U.pickedDay, day = picked ?? openedOn;
  const owner = activeCheckoutCoser(), cur = menuCurrencyOf(owner, day);
  if (!dayCurrencyMatches(owner, day, cur)) return null;
  return { session: U.user, account: U.user.id, owner, openedOn, picked, day, cur,
    items: JSON.stringify(U.cart), total: cartTotal(U.cart, cur),
    prices: Object.fromEntries(U.cart.map(i => [i.productID, priceIn(productByID(i.productID), cur)])) };
}
function samePaymentLedger(quote) {
  return quote && quote.session === U.user && quote.account === U.user?.id &&
    quote.owner === activeCheckoutCoser() && quote.picked === U.pickedDay;
}
function paymentReviewMessage(sh) {
  const owner = activeCheckoutCoser(), day = selDay();
  if (!dayCurrencyMatches(owner, day, menuCurrencyOf(owner, day))) return recheckCurrencyMessage;
  return !sh.opening || samePaymentLedger(sh.opening) ? priceReviewMessage : '帳本或日期已變動，請重新開啟收款並確認。';
}
const stockIntentNotice = '尚未成交、實際交付待核';
function unverifiedRestocks() {
  return LIVE ? LIVE.rejected.filter(op => op.by === U.user?.id && needsRestockProof(op) &&
    U.cart.some(item => item.productID === op['商品ID'])) : [];
}
// 同一張已開的報價，一旦收到原盤點或進貨退件就永久作廢。重讀核實後只能重新開單。
function paymentStockHold(sh) {
  if (sh?.type !== 'payment' || sh.finished || sh.checkoutPending || !samePaymentLedger(sh.opening) ||
      sh.opening.items !== JSON.stringify(U.cart)) return false;
  for (const op of unverifiedRestocks()) {
    sh.stockHold ||= [];
    if (!sh.stockHold.some(r => r.opId === op.opId))
      sh.stockHold.push({ productID: op['商品ID'], opId: op.opId });
  }
  return !!sh.stockHold;
}
function saveStockIntent(sh) {
  if (sh.intentSaved) return;
  const { account, owner, day, cur, total, prices } = sh.opening;
  const { change } = saleCashState(sh.cashGiven, sh.payment, total, cur);
  if (change == null) return show('failure', stockIntentNotice + '，請核對原盤點及實收。');
  // 獨立本機憑據，只入待核清單，不建售單、不占幣、不進待送。
  sh.intentID ||= liveOpID('intent');
  const receipt = { kind: 'stockIntent', opId: sh.intentID, by: account, at: nowMs(),
    CoserID: owner, day, currency: cur, method: PAY[sh.payment].label, message: stockIntentNotice,
    restocks: sh.stockHold, items: U.cart.map(i => ({ productID: i.productID, quantity: i.quantity, unitPrice: prices[i.productID] })),
    tender: { due: total, received: Number(sh.cashGiven), change } };
  const next = [...LIVE.rejected, receipt];
  if (!persistRows(LIVE_KEY.rejected, next)) return show('failure', '待核憑據未存妥，請保留畫面核對，勿重複收款。');
  LIVE.rejected = next;
  sh.intentSaved = true;
  show('failure', stockIntentNotice + '，已留存本機憑據，勿重複收款。');
}
function currentPayment(sh) {
  if (paymentStockHold(sh)) return false;
  const quote = sh.opening;
  return samePaymentLedger(quote) && dayCurrencyMatches(quote.owner, quote.day, quote.cur) &&
    quote.cur === menuCurrencyOf(quote.owner, quote.day) &&
    quote.items === JSON.stringify(U.cart) && quote.total === cartTotal(U.cart, quote.cur) && U.cart.every(i =>
      !priceWaiting(i.productID) && quote.prices[i.productID] === priceIn(productByID(i.productID), quote.cur));
}
// 升級前的已收原單可能緊接在改價後面。只隔離依賴該價的原單，不換價重送。
function dependsOnPrice(sale) {
  const column = CUR_PRICE_COL[sale.sale?.['幣別']];
  const matches = o => {
    if (!o.recheck || o.by !== sale.by) return false;
    const edit = priceEdit(o);
    return Number.isFinite(edit?.fields[column]) && (sale.lines || []).some(l => l['商品ID'] === edit.id && l['成交單價'] === edit.fields[column]);
  };
  return LIVE.rejected.some(matches) || LIVE.outbox.some(o => o.priceCheck && matches(o));
}
function stockRecheck(id) {
  return LIVE && LIVE.rejected.some(o => o.recheck && o.by === U.user?.id &&
    (o.db === 'products' ? o.key === id : rejectedProducts(o).includes(id)));
}
function stockObservation(p) {
  return { observedStock: p.stock ?? null, observedVersion: p._stockVersion };
}
function countIsCurrent(sh, p) {
  return !!p && !stockRecheck(p.id) && sh.observedStock === (p.stock ?? null) &&
    (!LIVE || (!!sh.observedVersion && sh.observedVersion === p._stockVersion));
}
const recountMessage = '庫存已異動或未確認，請同步後重新開啟盤點並清點。';
function sheetCount(sh) {
  const p = productByID(sh.productID); if (!p) return sheetFrame({ title: '盤點', left: tb('取消', 'closeSheet'), body: empty('search', '找不到這個商品'), cls: 'short' });
  if (!countIsCurrent(sh, p)) return sheetFrame({ title: '盤點', left: tb('取消', 'closeSheet'), body: empty('search', recountMessage), cls: 'short' });
  const stepB = (ic, n, label) => `<button style="width:56px;height:56px;border-radius:50%;background:var(--pink-pale);color:var(--pink-deep);display:grid;place-items:center;flex:none"${act('cntStep', n)} aria-label="${label}">${icon(ic, 24, 3)}</button>`;
  const body = `<div class="t-title">${esc(p.name)}</div><div class="sub soft">目前：${p.stock != null ? `${p.stock} 件` : '未盤點'}</div><b style="font-size:17px">實際點到幾件？</b><div class="row">${stepB('minus', -1, '減一')}<div class="grow">${inp('sheet.text', { ph: '數量', num: true, cls: 'big num' })}</div>${stepB('plus', 1, '加一')}</div>${btn('儲存盤點數量', 'doCount', null, { ic: 'check', dis: sh.text === '' })}`;
  return sheetFrame({ title: '盤點', left: tb('取消', 'closeSheet'), body, cls: 'short' });
}
function sheetSeries(sh) {
  const t = themeByID(sh.themeID); if (!t) return sheetFrame({ title: '改名／換顏色', left: tb('取消', 'closeSheet'), body: empty('search', '找不到這個作品・角色'), cls: 'short' });
  const preview = { ...t, work: sh.work, character: sh.character, tintHex: sh.tint };
  const emptyName = !sh.work.trim() && !sh.character.trim();
  const body = `<div style="border-radius:14px;overflow:hidden;${tintVars(sh.tint)}">${seriesHeader(preview)}</div><div class="field"><label for="f-sheet-work">作品（動漫名稱）</label>${inp('sheet.work', { ph: '例如 葬送的芙莉蓮' })}</div><div class="field"><label for="f-sheet-character">角色（選填）</label>${inp('sheet.character', { ph: '例如 芙莉蓮' })}</div><span class="flabel">底色</span>${palette(sh.tint, 'sfTint')}${btn('儲存', 'saveSeries', null, { ic: 'check', dis: emptyName })}${productsIn(t.id).length ? `<div class="cap soft">裡面的商品都刪除後，才能刪除這個作品・角色。</div>` : btn('刪除這個作品・角色', 'askDeleteSeries', null, { kind: 'secondary', ic: 'trash-2', style: '--b:var(--danger)' })}`;
  return sheetFrame({ title: '改名／換顏色', left: tb('取消', 'closeSheet'), body });
}
function sheetMember(sh) {
  // 2026-11-10：輸入客人電話或店鋪會員編號（店鋪登記過的才能加）
  const editing = !!sh.memberID, look = editing ? { st: 'ok', id: sh.fanID, list: [] } : coserMemberLookup(sh.fanID, sh.pick);
  const exists = !editing && look.st === 'ok' && !!memberByFan(look.id, U.user.coserID);
  const can = editing || (look.st === 'ok' && !exists);
  const field = editing ? `<div class="input num" style="display:flex;align-items:center;opacity:.6">${esc(memberNoText(sh.fanID))}</div>` : inp('sheet.fanID', { ph: '例如 0912345089', num: true, cls: look.st === 'bad' ? 'bad num' : 'num' });
  const hint = editing ? '' : exists ? `<div class="cap bold" style="color:var(--danger)">這位已經是你的會員了。</div>` : coserMemberHint(look, U.user.coserID, 'memberSheetPick');
  const body = `<div class="field"><label for="f-sheet-fanID">${editing ? '會員編號' : '會員（輸入電話或會員編號，必填）'}</label>${field}${hint}${editing ? '' : `<div class="cap soft">要先在店裡登記會員。</div>`}</div><div class="field"><label for="f-sheet-nickname">暱稱（選填）${contactBadge(sh.memberID ? sh.fanID : null)}</label>${inp('sheet.nickname', { ph: '例如 小雪' })}</div><div class="field"><label for="f-sheet-note">備註（選填）</label>${inp('sheet.note', { ph: '例如 喜歡芙莉蓮' })}</div>${btn(editing ? '儲存' : '新增會員', 'saveMember', null, { ic: 'check', dis: !can })}`;
  return sheetFrame({ title: editing ? '編輯會員' : '新增會員', left: tb('取消', 'closeSheet'), body, cls: 'short' });
}

// ----- 意見回饋（存在這個網頁的共用資料庫，巧可以看到） -----
function sheetFeedback(sh) {
  const where = U.user ? `${currentContent().title}・${U.user.displayName}` : '登入畫面';
  let body = `<div class="sub soft">哪裡不好用、看不懂、或壞掉了，都可以寫下來。會一起記下你現在在哪個畫面。</div><div class="row g8 cap bold soft">${icon('info', 14)}目前畫面：${esc(where)}</div>${inp('sheet.text', { ph: '例如：記帳時找不到某個商品', area: true })}`;
  if (sh.error) body += `<div class="row g8 bold sub" style="color:var(--danger);align-items:flex-start">${icon('circle-x', 18)}<span>${esc(sh.error)}</span></div>`;
  if (sh.sent) body += `<div class="row g8 bold sub" style="color:var(--green-deep)">${icon('circle-check', 18)}已送出，謝謝！</div>`;
  body += btn(sh.sending ? '送出中…' : '送出意見', 'sendFeedback', null, { ic: 'message-square-text', dis: sh.sending || !sh.text.trim() });
  if (FB.items.length) body += card(stitle('大家的意見', FB.items.length) + FB.items.map(f => `<div class="fb-item"><p class="sub">${esc(f.text)}</p><span class="cap soft">${esc([f.screen, f.at ? timeText(Date.parse(f.at)) : ''].filter(Boolean).join('・'))}</span></div>`).join(''));
  return sheetFrame({ title: '意見回饋', left: tb('關閉', 'closeSheet'), body });
}

// ================= 確認對話框、提示 =================
function viewConfirm() {
  const c = U.confirm;
  if (c.maidImage) return viewMaidImage(c);
  const logout = isMaidUser() && !c.buttons.some(b => b.label === '登出') ? maidSignOutButton() : '';
  const done = c.doneCount == null ? '' : `<label style="display:block;margin-top:10px;font-size:15px">無法取得完成數，請核對已完成件數
    <input class="input" id="f-confirm-done" inputmode="numeric" autocomplete="off" data-bind="confirm.doneCount" value="${esc(c.doneCount)}"></label>
    <small style="font-size:15px;line-height:1.6" aria-live="polite">${esc(c.preview(c.doneCount))}</small>`;
  const pin = c.pin == null ? '' : `<input class="input" id="f-confirm-pin" type="password" inputmode="numeric" autocomplete="off" aria-label="取消密碼" placeholder="取消密碼" data-bind="confirm.pin" value="${esc(c.pin)}" style="margin-top:12px">`;
  return `<div class="dialog-wrap"${act('confirmCancel')}>${logout ? `<div style="position:absolute;z-index:1;top:max(8px, var(--sat,env(safe-area-inset-top,0px)));right:max(12px, var(--sar,env(safe-area-inset-right,0px)))">${logout}</div>` : ''}<div class="dialog"${c.addonCancel || c.ledgerReview || pin ? ' style="max-height:100%;overflow-y:auto"' : ''} role="alertdialog" aria-modal="true"${act('noop')}><div class="box"${c.addonCancel || c.ledgerReview || pin ? ' style="flex-shrink:0"' : ''}><div class="q">${esc(c.title)}${contactBadge(c.reportMember)}${c.message ? `<small${c.addonCancel || pin ? ' style="font-size:15px;line-height:1.6;white-space:pre-line"' : ''}>${esc(c.message)}</small>` : ''}${done}${pin}</div>${c.buttons.map((b, i) => `<button class="opt${b.danger ? ' danger' : ''}"${b.dis ? ' disabled' : ''}${act('confirmPick', i)}>${esc(b.label)}</button>`).join('')}</div><button class="cancel"${act('confirmCancel')}>${esc(c.cancel || '不要')}</button></div></div>`;
}
const ledgerConfirmOwner = new WeakMap();
function ask(title, message, buttons, cancel) {
  U.confirm = { title, message, buttons, cancel };
  if (maidDutyApplies() && (dutyPrompt || dutySheet(U.sheet) || currentSectionName() === 'redeem' && U.redeem?.busy) &&
      !buttons.some(b => b.label === '登出')) U.confirm.duty = true;
  ledgerConfirmOwner.set(U.confirm, U.user);
  // 單獨套用音效補丁時，舊版仍透過原有完成視窗通知。
  if (title === '加購已完成!') playLedgerSound('success');
}
let toastSeq = 0, toastOwner;
function todoDetailsVisible() {
  return isMaidUser() && !U.sheet && !U.confirm && currentSectionName() === 'mHome';
}
function toastHTML() {
  if (!U.toast || (toastOwner !== undefined && toastOwner !== U.user)) return '';
  const todo = U.toast.todo;
  if (todo && (!canHearMaidTodos() || document.hidden)) return '';
  const text = todo && !todoDetailsVisible() ? '有新待辦' : U.toast.text;
  return U.toast ? `<div class="toast t-${U.toast.kind}" id="toast-${U.toast.id}" role="status"${act(todo ? 'openTodoNotice' : 'toastClose')}>${icon(U.toast.kind === 'success' ? 'circle-check' : U.toast.kind === 'failure' ? 'circle-x' : 'info', 22, 2.4)}<span>${esc(text)}${todo ? '' : contactBadge(U.toast.reportMember, U.toast.contactReported)}</span></div>` : '';
}
function show(kind, text, todo = false) {
  // 待辦探針不蓋過收款或退件提示，等提示結束後再顯示，換人或退至背景即取消。
  if (todo && U.toast && !U.toast.todo) {
    const login = U.user;
    if (!U.toast.todoQueued) {
      U.toast.todoQueued = true;
      setTimeout(() => {
        if (login === U.user && !document.hidden && !LIVE?.mustChange && maidTodoBaseline?.size) show(kind, text, true);
      }, U.toast.kind === 'failure' ? 4000 : 2600);
    }
    return;
  }
  if (kind === 'success' || kind === 'failure') playLedgerSound(kind);
  toastOwner = U.user;
  const id = ++toastSeq; U.toast = { id, kind, text };
  // 其他分頁只掛上既有提示，不重畫正在編輯的內容。
  if (todo) {
    U.toast.todo = true;
    APP?.querySelector?.('.toast')?.remove();
    APP?.insertAdjacentHTML?.('beforeend', toastHTML());
  }
  setTimeout(() => {
    if (U.toast?.id !== id) return;
    U.toast = null;
    if (todo) document.getElementById('toast-' + id)?.remove();
    else render();
  }, kind === 'failure' ? 4000 : 2600);
}
function perform(fn, success) {
  try { const r = fn(); if (success) show('success', typeof success === 'function' ? success(r) : success); return r ?? true; }
  catch (e) { if (e instanceof AppError) { show('failure', e.message); return false; } throw e; }
}
// ================= 模擬裝置外框（選 iPhone／iPad，App 放在裡面的畫面） =================
const DEVICES = {
  iphone: { label: 'iPhone', w: 393, h: 852, bezel: 14, radius: 56, status: 50, home: 22, note: 'iPhone 16（6.1 吋，393×852）' },
  ipad: { label: 'iPad 橫放', w: 1180, h: 820, bezel: 22, radius: 38, status: 26, home: 14, note: 'iPad Air 11 吋橫放（1180×820）' },
  'ipad-portrait': { label: 'iPad 直放', w: 820, h: 1180, bezel: 22, radius: 38, status: 26, home: 14, note: 'iPad Air 11 吋直放（820×1180）' }
};
function deviceURL(device) { const u = new URL(location.href); u.search = `?device=${device}`; u.hash = ''; return u.href; }
function bootHost() {
  document.body.classList.add('host');
  let cur = null;
  try { cur = localStorage.getItem('yv-device'); } catch (e) { /* 不能存就用預設 */ }
  if (!DEVICES[cur]) cur = window.innerWidth >= 900 ? 'ipad' : 'iphone';
  const app = document.getElementById('app');
  app.innerHTML = `<div class="host-wrap">
    <header class="host-bar"><div class="host-title"><b>Yumeverse 夢次元記帳</b><span>網頁版・選擇要預覽的裝置</span></div>
      <div class="seg host-seg" role="tablist" aria-label="預覽裝置">${Object.entries(DEVICES).map(([k, d]) => `<button role="tab" id="dev-${k}" data-dev="${k}">${d.label}</button>`).join('')}</div>
      <button class="host-reset" id="host-reset" type="button">${icon('rotate-ccw', 16, 2.6)}清除狀態</button>
      <a class="host-full" id="host-full" target="_blank" rel="noopener">${icon('arrow-up-right', 16, 2.6)}不用外框，全螢幕開啟</a></header>
    <div class="host-stage" id="host-stage"><div class="device-box" id="device-box"><div class="device" id="device"><div class="screen"><div class="sbar" id="sbar"><b id="sbar-time"></b><span class="island" aria-hidden="true"></span><span class="sbar-r">●●●● 100%</span></div><iframe id="frame" title="App 畫面"></iframe><div class="homebar" id="homebar"><i></i></div></div></div></div></div>
    <p class="host-note" id="host-note"></p></div>`;
  const frame = document.getElementById('frame');
  // 目前的登入、購物車與記帳資料：切換裝置時交給新的畫面（這個分頁關掉才清掉）
  let hostState = null;
  try { hostState = sessionStorage.getItem('yv-state'); } catch (e) { /* 不能存就只放記憶體 */ }
  window.addEventListener('message', e => {
    if (e.source !== frame.contentWindow || !e.data) return;
    if (e.data.type === 'yv-hello') frame.contentWindow.postMessage({ type: 'yv-restore', state: hostState }, '*');
    else if (e.data.type === 'yv-state' && typeof e.data.state === 'string') {
      hostState = e.data.state;
      try { sessionStorage.setItem('yv-state', hostState); } catch (err) { /* 只放記憶體 */ }
    }
  });
  document.getElementById('host-reset').addEventListener('click', () => {
    hostState = null;
    try { sessionStorage.removeItem('yv-state'); } catch (e) { /* 沒存過 */ }
    frame.src = deviceURL(cur);
  });
  function tick() { const d = new Date(); document.getElementById('sbar-time').textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}`; }
  function fit() {
    const d = DEVICES[cur]; const W = d.w + d.bezel * 2, H = d.h + d.bezel * 2;
    const stage = document.getElementById('host-stage');
    const availW = stage.clientWidth - 8;
    const availH = Math.max(320, window.innerHeight - stage.getBoundingClientRect().top - 56);
    const s = Math.min(1, availW / W, availH / H);
    const box = document.getElementById('device-box');
    box.style.width = `${W * s}px`; box.style.height = `${H * s}px`;
    document.getElementById('device').style.transform = `scale(${s})`;
    document.getElementById('host-note').textContent = `${d.note}・目前縮放 ${Math.round(s * 100)}%・切換裝置會保留目前的登入、購物車與記帳資料。`;
  }
  function select(k) {
    cur = k; const d = DEVICES[k];
    try { localStorage.setItem('yv-device', k); } catch (e) { /* 不能存就算了 */ }
    for (const b of document.querySelectorAll('[data-dev]')) { const on = b.dataset.dev === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); }
    const dev = document.getElementById('device');
    dev.className = `device ${k.startsWith('ipad') ? 'is-ipad' : 'is-iphone'}`;
    Object.assign(dev.style, { width: `${d.w + d.bezel * 2}px`, height: `${d.h + d.bezel * 2}px`, padding: `${d.bezel}px`, borderRadius: `${d.radius}px` });
    dev.querySelector('.screen').style.borderRadius = `${d.radius - d.bezel}px`;
    document.getElementById('sbar').style.height = `${d.status}px`;
    document.getElementById('homebar').style.height = `${d.home}px`;
    frame.style.height = `${d.h - d.status - d.home}px`;
    frame.src = deviceURL(k);
    document.getElementById('host-full').href = deviceURL('full');
    fit();
  }
  document.querySelector('.host-seg').addEventListener('click', e => { const b = e.target.closest('[data-dev]'); if (b && b.dataset.dev !== cur) select(b.dataset.dev); });
  window.addEventListener('resize', fit);
  tick(); setInterval(tick, 30000);
  select(cur);
}
// ================= 動作 =================
function goSection(s) {
  if (isMaidUser() && !MAID_LAYOUT.includes(s)) return;
  stopQrTopupScan(); if (s !== 'redeem') stopRedeemScan();
  U.section = s; U.stack = []; U.rosterMaid = null; U.sideCollapsed = s === 'checkout'; scrollTop();
}
function push(entry) {
  if (isMaidUser() && !maidEntryAllowed(entry)) return;
  stopQrTopupScan(); U.stack.push(entry); scrollTop();
}
let wantScrollTop = false;
let scrollAnchorID = null; // 側欄錨點跳轉（2026-12-14）：點側欄的待辦事項／快捷打卡／帳務明細 → 到座位頁後捲到該區塊，render 完才捲
function scrollTop() { wantScrollTop = true; }
function signIn(acc) {
  seatRedeems = null;
  if (LIVE && (!ledgerAllowed(acc) || !LIVE.token)) return;
  if (typeof resetMaidDuty === 'function') resetMaidDuty();
  if (!LIVE || (acc.role === 'shopManager' && onsitePrefill(acc.id))) lsSet(LAST_ACCOUNT_KEY, acc.id);
  if (LIVE_API_NOTE) { LIVE_API_NOTE = null; lsSet(LIVE_API_NOTE_KEY, null); } // 後端說明看過了（審查 M-03）
  if (!LIVE) rememberQuick(acc.id); // 快速登入清單（多筆）：本機模式登入成功就把這筆加到最前面
  U.user = { ...acc }; U.section = acc.role === 'shopManager' ? 'seats' : ((maidOf(acc) || (LIVE && acc.maidAccount === true)) ? 'mHome' : 'home'); U.stack = []; U.rateSnooze = []; U.maidStoryDraft = null; S.liveMaid = null; if (LIVE) LIVE.maidAt = null; U.sideCollapsed = false; U.costumeFilter = 'all'; U.pickedDay = null;
  if (LIVE) Object.freeze(U.user);
  // 每次登入都建立新的 U.user。前一人的待辦和未完成請求不得沿用到這次登入。
  if (LIVE) {
    // 冷啟與重新登入都先綁定帳號，再於第一次顯示前還原本人的獨立回條。
    if (!isMaidUser()) restoreMoneyReceipts(U.user.id);
    Object.assign(LIVE, { maidLoading: false, maidBusy: false, link: undefined, accounts: null, serverSync: null, lastError: null });
    stopRedeemScan(); stopQrTopupScan();
    Object.assign(U, { sheet: null, confirm: null, toast: null, redeem: null, qrTopup: null, guestBk: null });
    Object.assign(SHOP_TODOS, { loading: false, busy: false, lastTry: 0, updatedAt: 0 });
    Object.assign(CLAIMS, { loading: false, reviewLoading: false });
    Object.assign(STORE_TODO_COUNT, { total: null, loading: false, lastTry: 0 });
    Object.assign(PUSH_PREFS, { loaded: false, loading: false, lastTry: 0, pushEnabled: true, soundEnabled: true });
    Object.assign(MAID_INCOME, { user: null, maidID: null, byMonth: {}, loading: {}, error: {} });
    SLOT_STATS = {};
    for (const cache of [MEMBER_LOOKUP, statsLiveCache, cstatsLiveCache, dayExtrasCache, dayExtrasBusy, dayExtrasTried])
      for (const key of Object.keys(cache)) delete cache[key];
    MAID_PENDING_DONE.clear();
  }
  SHOP_TODOS.data = null; SHOP_TODOS.error = null; SHOP_CHECKIN.done = null; maidTodoBaseline = null; CLAIMS.mine = null; CLAIMS.mineError = null; CLAIMS.review = null; CLAIMS.reviewError = null; U.pwForm = null;
  U.cart = []; U.cartMember = ''; U.cartMemberPick = null; U.cartDebtor = ''; U.login = { account: '', password: '', error: null }; U.reportCur = null; U.openFolders = {}; U.justOpened = null; U.cashCoserID = null;
  // 2026-11-05：登入、登出都不重設測試資料（換帳號測試時資料都在）；要從頭開始用「重設測試資料」
  scrollTop();
}
function addToCart(p) {
  const cur = U.sheet?.type === 'payment' && U.sheet.opening ? U.sheet.opening.cur : menuCurrency();
  if (priceIn(p, cur) == null) return show('failure', `「${p.name}」還沒有${CUR[cur].label}售價（未定價），請先到「我的商品」補上，或換今日菜單幣別。`);
  const first = U.cart[0] && productByID(U.cart[0].productID);
  if (first && coserOfProduct(first) !== coserOfProduct(p)) return show('failure', '一筆交易只能是同一位 Coser 的商品，請先結清目前的購物車。');
  const inCart = qtyInCart(p.id);
  if (!p.digital && p.stock != null && inCart >= p.stock) return show('failure', p.stock === 0 ? `「${p.name}」已售完。` : `「${p.name}」庫存只剩 ${p.stock} 件。`);
  changeQty(p.id, 1);
}
function changeQty(id, d) {
  const sh = U.sheet?.type === 'payment' ? U.sheet : null;
  if (sh && (U.confirm || sh.checkoutPending || sh.finished || !currentPayment(sh))) return;
  const i = U.cart.findIndex(x => x.productID === id);
  if (i >= 0) { U.cart[i].quantity += d; if (U.cart[i].quantity <= 0) U.cart.splice(i, 1); }
  else if (d > 0) U.cart.push({ productID: id, quantity: d });
  if (sh) sh.opening = { ...sh.opening, items: JSON.stringify(U.cart), total: cartTotal(U.cart, sh.opening.cur) };
}
const resetCart = () => { U.cart = []; U.cartMember = ''; U.cartMemberPick = null; U.cartDebtor = ''; };
function openProductForm(pid, tid, cat) {
  const sh = { type: 'product', productID: pid || null, category: '', name: '', prices: { TWD: '', HKD: '', JPY: '', USD: '' }, stock: '', digital: false };
  const p = pid ? productByID(pid) : null;
  if (p) Object.assign(sh, { ...stockObservation(p), observedProduct: JSON.stringify([liveProductRow(p), p.themeID, p._productVersion]), category: p.category || '', name: p.name, prices: Object.fromEntries(CURRENCIES.map(c => [c, priceIn(p, c) != null ? String(priceIn(p, c)) : ''])), stock: p.stock != null ? String(p.stock) : '', digital: p.digital });
  else if (cat) sh.category = cat; // 大項目卡片的「在這裡加商品」：大項目先填好
  else if (tid) { const t = themeByID(tid); if (t) sh.name = t.character || t.work || ''; } // 照 iOS：從小項目卡來，先填角色名
  U.sheet = sh;
}

// ================= 接資料庫（2026-11-06）：登入、讀 Notion、結帳寫回 Notion =================
// 現場入口固定使用與原生版相同的正式後端。
// 寫入先放在這台的「待上傳」清單，一筆一筆送到後端；後端收到就先存起來，再依序寫進 Notion。
// 網路斷掉時資料留在這台，連上網路會自動補送；同一筆重送後端只會寫一次。
const LIVE_KEY = { api: 'yv-api', session: 'yv-live-session', data: 'yv-live-data', outbox: 'yv-live-outbox', rejected: 'yv-live-rejected' };
const LAST_ACCOUNT_KEY = 'yv-last-account'; // 快速登入：只記上次帳號名，不存密碼（2026-12-05）
const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* 存不了就只在這個分頁 */ } };
const lsJSON = k => { try { return JSON.parse(lsGet(k) || 'null'); } catch (e) { return null; } };
// 快速登入清單（2026-12-05 改多筆）：本機模式只存帳號代號（測試帳號登入不用密碼），最近登入的排最前面
const QUICK_ACCOUNTS_KEY = 'yv-quick-accounts';
/** 已存的快速登入帳號清單；舊版只有「上次帳號」一筆時自動併入（遷移，不讓那筆消失） */
const quickAccounts = () => {
  const v = lsJSON(QUICK_ACCOUNTS_KEY);
  if (Array.isArray(v)) return [...new Set(v.filter(id => ACCOUNTS.some(a => a.id === id)))];
  const last = lsGet(LAST_ACCOUNT_KEY);
  return last && ACCOUNTS.some(a => a.id === last) ? [last] : [];
};
function rememberQuick(id) { lsSet(QUICK_ACCOUNTS_KEY, JSON.stringify([id, ...quickAccounts().filter(x => x !== id)].slice(0, 12))); }
function forgetQuickAccount(id) { lsSet(QUICK_ACCOUNTS_KEY, JSON.stringify(quickAccounts().filter(x => x !== id))); }
// LIVE 快速登入清單（多筆）：接後端時帳密只存這台瀏覽器，不送後端、不寫 Notion；點一列直接登入，每列可移除
const LIVE_QUICK_KEY = 'yv-live-quick';
const liveQuickList = () => { const v = lsJSON(LIVE_QUICK_KEY); return Array.isArray(v) ? v.filter(x => x && ONSITE_SHOP_IDS.includes(x.account) && x.password) : []; };
// 共用平板的快速登入清單只保留店鋪管理帳號（shop／yume.shop）。
const ONSITE_SHOP_IDS = ['shop', 'yume.shop'];
// 審查帳號只預填帳號，永遠不加入儲存密碼的快速登入清單。
const onsitePrefill = id => id === 'review:staff' || ONSITE_SHOP_IDS.includes(id);
function saveLiveQuick(account, password) {
  if (U.user?.role !== 'shopManager' || isReviewStaff() || !ONSITE_SHOP_IDS.includes(account) || !ONSITE_SHOP_IDS.includes(U.user.id)) return;
  lsSet(LIVE_QUICK_KEY, JSON.stringify([{ account, password }, ...liveQuickList().filter(x => x.account !== account)].slice(0, 12))); }
function forgetLiveQuick(account) { lsSet(LIVE_QUICK_KEY, JSON.stringify(liveQuickList().filter(x => x.account !== account))); }
// 固定正式來源。隔離先前不同後端尚未送出的紀錄。
const LIVE_API_HOSTS = ['yumeverse-api.yume-verse-studio.workers.dev'];
const LIVE_API_NOTE_KEY = 'yv-api-note';
const LIVE = (() => {
  let api = lsGet(LIVE_KEY.api), note = null;
  if (api !== 'https://' + LIVE_API_HOSTS[0]) {
    lsSet(LIVE_KEY.data, null);
    const quarantine = source => {
      const value = lsGet(source);
      if (!value || value === '[]') return;
      const key = source + '-quarantine';
      const dest = lsGet(key) == null ? key : key + '-' + Date.now();
      lsSet(dest, value);
      if (lsGet(dest) !== value) {
        const message = '待送紀錄仍在本機，請先騰出裝置儲存空間再重新開啟頁面。';
        document.getElementById('app').textContent = message;
        throw new Error(message);
      }
      lsSet(source, null);
    };
    try { sessionStorage.removeItem(LIVE_KEY.session); sessionStorage.removeItem('yv-maid-queue-v1'); } catch {}
    quarantine(LIVE_KEY.outbox);
    quarantine(LIVE_KEY.rejected);
    lsSet(LIVE_KEY.session, null);
    lsSet(LIVE_KEY.outbox, null); lsSet(LIVE_KEY.rejected, null);
    api = null;
  }
  if (!api) {
    // 與原生包相同，固定正式後端。
    api = 'https://' + LIVE_API_HOSTS[0];
    if (api) { lsSet(LIVE_KEY.api, api); note = null; }
  }
  lsSet(LIVE_API_NOTE_KEY, null);
  return api ? { api, gen: 0, token: null, outbox: [], rejected: [], sending: false, lastError: null, refreshedAt: null, serverSync: null, refreshing: false, stale: false, mustChange: false } : null;
})();
/** 登入頁要顯示的後端說明（網址被擋、後端沒換…）：存在這台瀏覽器，外框頁擋下的也能在裡面的 App 畫面看到；登入成功就清掉 */
let LIVE_API_NOTE = lsGet(LIVE_API_NOTE_KEY);
const liveApiNoteHTML = () => LIVE_API_NOTE ? `<div class="live-bar live-warn" id="api-note">${icon('triangle-alert', 16, 2.4)}<span class="grow">${esc(LIVE_API_NOTE)}</span></div>` : '';
// 還沒接的會改資料的先擋下來，請直接在 Notion 改
// 已接：結帳、收款、錢箱、今日幣別（第一批）；商品、作品・角色、補貨盤點、會員、會員卡（第二批）；店鋪座位、女僕名冊、店鋪錢箱、座位賒帳登記已收（第三批）
// 2026-11-13：服裝借用、場地預約、登記 Coser、合約照片都接上了；只剩測試用的工具不接
const LIVE_BLOCKED = new Set(['seatTest', 'askReset']);
const LIVE_BLOCKED_TEXT = '這個工具在接資料庫時不能用。';

function liveMessage(e) {
  if (e && e.status) return e.message;
  return '連不上後端，請檢查網路。';
}
// 只在 OTA 啟用時追蹤未完成的寫入，原請求仍立即送出。
let ledgerPendingWrites = 0;
// 專屬帳號只取本人班務、公開班別與允許的店務欄位。
// /snapshot 仍會送出店鋪資料，禁止將未篩選的回應留在 S、NOTION_SEED 或本機快取。
function personalTables(tables, login) {
  const cid = typeof login?.coserID === 'string' ? login.coserID.trim().toLowerCase() : '';
  const read = k => Array.isArray(tables?.[k]) ? tables[k] : [];
  const owns = r => !!cid && typeof r?.CoserID === 'string' && r.CoserID.trim().toLowerCase() === cid;
  const take = (r, fields) => Object.fromEntries(fields.filter(k => Object.hasOwn(r, k)).map(k => [k, r[k]]));
  const roster = read('女僕名冊').filter(r => owns(r) && r.狀態 !== '停用' && r.女僕ID && r.名字);
  if (roster.length !== 1) return {};
  const maid = roster[0];
  if (read('女僕名冊').filter(r => r?.女僕ID === maid.女僕ID).length !== 1) return {};
  const mine = name => read(name).filter(r => owns(r) && r.女僕ID === maid.女僕ID);
  const project = (name, fields) => read(name).filter(Boolean).map(r => take(r, fields));
  const publicMaid = ['女僕ID','名字','狀態','顏色','公式照','階級','表演價格','拍立得價格','豪華照片組價格'];
  const shifts = read('女僕班表').filter(r => r?.女僕ID && r.女僕ID !== maid.女僕ID &&
    ['已排班','已確認出勤','已報到','已下班'].includes(r.狀態));
  return {
    '女僕名冊': read('女僕名冊').filter(r => r?.女僕ID && r.名字).map(r => take(r,
      r === maid ? [...publicMaid,'CoserID','學號','到職日'] : publicMaid)),
    '排班申請': mine('排班申請').map(r => take(r, ['申請ID','女僕ID','CoserID','日期','班別','偏好','提交時間','提交帳號'])),
    '女僕班表': mine('女僕班表').filter(r => r.狀態 !== '草稿').map(r => take(r,
      ['班次ID','女僕ID','CoserID','女僕名字','日期','班別','狀態','確認時間','報到時間','下班時間','請假時間','請假原因']))
      .concat(shifts.map(r => take(r,['班次ID','女僕ID','女僕名字','日期','班別','狀態']))),
    '信用分紀錄': mine('信用分紀錄').map(r => take(r, ['事件ID','女僕ID','CoserID','時間','事件','分數','班次ID','說明','規則版本'])),
    '店鋪會員': project('店鋪會員',['會員編號']),
    '座位紀錄': project('座位紀錄',['座位紀錄編號','座位','狀態','入座時間','到期時間','續座紀錄','結帳時間','離店時間',
      '營業日','座位費','合計','收款方式','賒帳客人','已收時間','收回方式','超時秒數','入座帳號','結帳帳號','登記已收帳號','會員編號','載具']),
    '座位加購明細': project('座位加購明細',['明細','座位紀錄','女僕','明細ID','女僕ID','女僕名字','品項','單價','數量','小計','加購時間','加購類別','可取消','分潤時間']),
    '店鋪每日錢箱': project('店鋪每日錢箱',['日期文字','日期','起始現金','收攤實點現金','起始現金登記人','清點登記人'])
  };
}
const maidShopGets = new Set(['seat-pending','seat-statement','seat-redemptions','guest-profile','day-extras','seat-shop','redeem-list']);
const maidShopPosts = new Set(['seat-shop','seat-shop/cancel','seat-open','seats-clear-expired','seat-move','seat-bind',
  'plan520-bind','redeem','redeem-item','redeem-preview','basic-cancel','addon-cancel']);
const shopQueueDB = new Set(['seatRecords','seatAddOns','shopCashBoxes']);
function personalShopOp(op) {
  return op?.kind === 'row' && shopQueueDB.has(op.db) && (op.by == null || op.by === U.user?.id)
    && typeof op.key === 'string' && !!op.key && typeof op.opId === 'string' && !!op.opId
    && (op.trash === true ? op.db === 'seatAddOns' : !!op.fields && typeof op.fields === 'object' && !Array.isArray(op.fields))
    && (!op.cashAudit || (op.db === 'shopCashBoxes' && op.cashAudit.kind === 'shopBox'))
    && (op.fields?.狀態 !== '已結帳' || op.fields.結帳帳號 === U.user?.id);
}
const personalWrites = new Set([
  'rate','rating-prompt-done','report','toggle','interact-menu','interact-done','basic-done','addon-done',
  'letter-reply','message-media','cheki-deliver','message-reply','messages-read','conversation-mute',
  'group-create','group-update','group-delete','guest-group','guest-pin','guest-zone','story','story-delete'
].map(k => '/link/maid/' + k));
function ledgerRequestAllowed(path, body, original) {
  const u = U.user;
  if (!u) return restoringLedger ? path === '/auth/me' && !body : ['/auth/login','/auth/reset','/auth/forgot'].includes(path);
  if (!LIVE.token || !ledgerAllowed(u) || !queueMatches(u) || ledgerTabChanged()) return false;
  if (path === '/auth/me' && !body || path === '/auth/password' && body) return true;
  if (LIVE.mustChange) return false;
  if (u.role === 'shopManager') return true;
  if (!ledgerPersonal(u) || LIVE.token.startsWith('rs1_')) return false;
  if (!body && (path === '/snapshot' || path === '/snapshot?refresh=1' || path === '/auth/maid-device-key')) return true;
  const self = myMaid();
  if (!self) return false;
  if (body && maidDutyBlocked() && (path.startsWith('/link/shop/') ||
      path === '/ops' && maidDutyShopOp(body) && !maidDutyReplay(body, original))) return false;
  if (path.startsWith('/link/shop/')) {
    const key = path.slice('/link/shop/'.length).split('?')[0];
    return body ? !path.includes('?') && maidShopPosts.has(key) : maidShopGets.has(key);
  }
  if (!body && path === '/link/maid/store-todo-count') return true;
  if (!body) return path === '/link/maid/overview' || path === '/link/todo-version?maid=' + encodeURIComponent(self.id)
    || (U.sheet?.type === 'avail' && U.sheet.maidID === self.id && U.sheet.month === fillMonth() && path === maidSlotPath(U.sheet.month))
    || /^\/link\/maid\/income\?month=\d{4}-(0[1-9]|1[012])$/.test(path);
  if (path === '/ops') return maidQueueFields(body) && (personalShopOp(body) || personalScheduleOp(body));
  if (path === '/media') return body.owner === 'story:' + self.id;
  return LMx()?.maid?.maidID === self.id && personalWrites.has(path);
}
function denyLedgerRequest() {
  return Object.assign(new Error('目前帳號無法執行這個操作。'), { status: 403 });
}

// 女僕店務只信任目前這次登入收到的班別判定。快取、其他人的班表或排班日期都不授權。
const DUTY_OFF = '你目前不在班，座位圖只能查看。報到後才能操作。';
const DUTY_UNKNOWN = '暫時讀不到班表，請用店鋪帳號操作';
const DUTY_MAX_AGE = 6 * 60000;
let maidDuty = null, maidDutySeq = 0, maidDutyTimer = null;
const maidDutyApplies = () => !!LIVE && U.user?.role === 'coser' && U.user.maidAccount === true;
function maidDutyState() {
  const d = maidDuty;
  if (!d || !LIVE?.token || LIVE.mustChange || d.owner !== U.user || d.token !== LIVE.token) return 'unknown';
  const age = Date.now() - d.at;
  return age < 0 || age >= DUTY_MAX_AGE ? 'unknown' : d.value;
}
const maidDutyBlocked = () => maidDutyApplies() && (maidDutyState() !== 'on' || !maidLedgerReady() || maidLedgerHeld());
const maidDutyMessage = () => maidDutyState() === 'off' ? DUTY_OFF : maidDutyState() !== 'on' ? DUTY_UNKNOWN :
  maidLedgerHeld() ? '請先核對這台裝置上的本人待送收款。' : maidLedgerWarning;
const maidDutyBanner = () => maidDutyBlocked() ? '<div class="card maid-duty" role="status" style="color:var(--orange-deep);font-weight:700">' + maidDutyMessage() + '</div>' : '';
function maidDutyGuard() {
  if (!maidDutyBlocked()) return true;
  show('failure', maidDutyMessage());
  return false;
}
function maidDutyReset() {
  ++maidDutySeq;
  clearTimeout(maidDutyTimer);
  maidDutyTimer = null;
  maidDuty = null;
}
function maidDutyStopInput() {
  if (U.sheet?.type === 'seatRedeem' && U.sheet.scanning) stopSeatRedeemScan();
  if (U.redeem?.scanning) stopRedeemScan();
  if (U.sheet?.memberScan) stopSeatMemberScan();
  if (U.sheet?.carrierScan) stopSeatCarrierScan();
  if (seatDrag) seatDragFinish(false);
}
function maidDutyUpdate(login, value) {
  if (login !== U.user || !maidDutyApplies()) return;
  maidDutyReset();
  const d = maidDuty = { owner: login, token: LIVE.token, at: Date.now(), value: ['off', 'on'].includes(value) ? value : 'unknown' };
  if (d.value !== 'on') maidDutyStopInput();
  if (d.value !== 'unknown') maidDutyTimer = setTimeout(() => {
    if (d !== maidDuty || U.user !== login) return;
    // 到期只撤銷這份判定，不作廢正在重讀的快照。
    maidDuty = null;
    maidDutyStopInput();
    render();
  }, DUTY_MAX_AGE);
}
const dutySheet = sh => ['seat', 'seatPay', 'seatOpen', 'maidSeatOpen', 'seatBind', 'seatRedeem', 'addonConfirm', 'printTodo', 'shopCash'].includes(sh?.type);
let dutyPrompt = false;
const maidDutyWrites = new Set((
  'seatClearExpired seatCancelOpen seatCancelSubmit seatOpenMemberPick seatPlanPick seatDoOpen maidSeatDoOpen ' +
  'seatOpenBind seatBindMemberPick seatMemberScan seatDoBind openSeatRedeem openItemRedeemScan seatRedeemScan seatRedeemSubmit ' +
  'seatShopReload seatShopPick seatShopMaid seatShopSubmit seatShopCancel seatAddonCancel seatPlan520Bind seatExtend ' +
  'seatAddItem seatRemoveItem seatAddPick seatAddConfirm addonQty seatPayMethod seatCashPick seatMemberPick seatCarrierScan seatTest ' +
  'openShopCash shopCashRegistrar saveShopCash askShopSettle redeemScan redeemSubmit redeemItem scanPendingItem ' +
  'maidBasicCancel cancelAddonAsk printDone storagePrintRetry storageChoose storageDeposit storageDepositSubmit storageFindLetters ' +
  'storageCollectLetter storageSelectLetter storageGiveLetter storageAdd storagePhoto storageRemove storageLostSubmit storagePickup ' +
  'storageReturn storageReturnSubmit storageScan shopTodoDone shopTodoUnfinishedDone shopTodoCancelBasic shopTodoRedeem ' +
  'shopTodoRedeemPick openShopMember saveShopMember openShopTopup topupSubmit qrTopupPreview qrTopupSubmit'
).split(' '));
function maidDutyRetry(id) {
  if (!id || !LIVE?.token || LIVE.mustChange) return null;
  const retry = seatShopRetry(id), op = retry?.op;
  return !!retry?.by && retry.by === U.user?.id && retry.api === LIVE.api && op?.opId &&
    op.kind === 'row' && op.db === 'seatRecords' && isCheckoutOp(op) &&
    op.key === id && op.expectedSeatRecordId === id && op.fields?.['結帳帳號'] === U.user.id ? retry : null;
}
function maidDutyAction(name, arg) {
  if (!maidDutyApplies()) return false;
  if (name === 'seatStep') return !['menu', 'statement', 'guest'].includes(arg);
  if (name === 'tapSeat' || name === 'tapMaidSeat') return !seatSession(arg);
  if (name === 'confirmPick') return !!U.confirm?.duty;
  if (name === 'seatAskCheckout' || name === 'seatDoCheckout') {
    const sh = U.sheet, retry = maidDutyRetry(sh?.recordID);
    return !retry || (name === 'seatDoCheckout' && (!sh.payRetry || sh.retryOpId !== retry.op.opId));
  }
  return maidDutyWrites.has(name);
}
function maidDutyDisabled(name, arg) {
  return maidDutyBlocked() && maidDutyAction(name, arg) ? ' disabled aria-disabled="true"' : '';
}
const maidDutyShopOp = op => op && (['seatRecords', 'seatAddOns', 'shopCashBoxes', 'shopMembers'].includes(op.db) || op.kind === 'cashBox');
function maidDutyReplay(body, old) {
  if (!old?.opId || body?.opId !== old.opId) return false;
  // 已在同帳號佇列裡的請求，仍交由後端確認或退件，不在送出前卡住後續個人班務。
  if (old.by === U.user.id && liveMine().includes(old)) {
    const { by, at, cashAudit, restocks, tender, ...queued } = old;
    return JSON.stringify(queued) === JSON.stringify(body);
  }
  const retry = maidDutyRetry(old.key);
  return !!retry && JSON.stringify(retry.op) === JSON.stringify(body);
}
async function liveFetch(path, body, original) {
  const login = U.user, token = LIVE?.token;
  if (!maidDutyApplies()) return liveFetchRaw(path, body, original);
  const route = path.split('?')[0], snapshot = route === '/snapshot';
  const shop = body && (route.startsWith('/link/shop/') || route === '/link/cheki/print/complete' ||
    (route === '/ops' && maidDutyShopOp(body) && !maidDutyReplay(body, original)));
  if (shop && maidDutyBlocked())
    throw Object.assign(new Error(maidDutyMessage()), { status: 403, code: 'not_on_shift', maidDuty: maidDutyState() });
  const revision = snapshot ? ++maidDutySeq : 0;
  const current = () => login === U.user && token === LIVE.token && !LIVE.mustChange;
  try {
    const result = await liveFetchRaw(path, body, original);
    if (snapshot && current() && revision === maidDutySeq) {
      maidDutyUpdate(login, Array.isArray(result?.tables?.['女僕班表']) ? result.maidDuty : 'unknown');
    }
    return result;
  } catch (e) {
    if (current() && e.status === 403 && e.code === 'not_on_shift') {
      maidDutyUpdate(login, e.maidDuty === 'off' ? 'off' : 'unknown');
      e.message = maidDutyMessage();
      render();
    } else if (current() && ((snapshot && revision === maidDutySeq) || e.status === 401)) {
      maidDutyUpdate(login, 'unknown');
    }
    throw e;
  }
}

function resetMaidDuty() { maidDutyReset(); }
function liveFetchRaw(path, body, original) {
  const request = sendLiveRequest(path, body, original);
  if (!LEDGER_OTA_ENABLED || !IN_APP || !body) return request;
  ledgerPendingWrites++;
  return request.finally(() => { ledgerPendingWrites--; });
}
async function sendLiveRequest(path, body, original) {
  if (!ledgerRequestAllowed(path, body, original)) throw denyLedgerRequest();
  const owner = LIVE.token, login = U.user;
  // 復原店鋪時可先用原本的離線快取，聯網補送前仍須確認這一枚 token 的本人。
  if (shopVerification && path !== '/auth/me') {
    if (!await verifyRestoredShop() || owner !== LIVE.token || login !== U.user || !ledgerRequestAllowed(path, body, original))
      throw new Error('尚未確認登入身分');
  }
  const headers = { 'Content-Type': 'application/json' };
  if (LIVE.token) headers.Authorization = 'Bearer ' + LIVE.token;
  // /ops 有操作編號，後端會去重，逾時重送是安全的；讀取也要逾時，網路半斷時才不會一直停在「上傳中」。登入還原的兩個讀取 10 秒就放棄。其他寫入維持原樣。
  const wait = path === '/auth/me' || path === '/auth/maid-device-key' ? 10000 : path === '/ops' || path === '/product-order' || path.startsWith('/snapshot') ? 30000 : 0;
  const ctrl = wait ? new AbortController() : null;
  const timer = ctrl && setTimeout(() => ctrl.abort(), wait);
  let res, data = null;
  try {
    res = await fetch(LIVE.api + path, { method: body ? 'POST' : 'GET', headers, body: body ? JSON.stringify(body) : undefined, cache: 'no-store', signal: ctrl?.signal });
    try { data = await res.json(); } catch (e) { if (ctrl?.signal.aborted) throw e; /* 不是 JSON */ }
  } finally { if (timer) clearTimeout(timer); }
  if (owner !== LIVE.token || login !== U.user || ledgerTabChanged()) {
    throw new Error('登入帳號已變更');
  }
  if (ledgerPersonal(login) && res.status === 401 && !(path === '/auth/password' && data?.error === 'invalid_credentials')) {
    liveExpired();
    throw new Error('登入已過期');
  }
  if (!res.ok) { const err = new Error(data?.message || `後端回應 ${res.status}`); err.status = res.status; err.code = data?.error; err.maidDuty = data?.maidDuty; err.due = data?.due; err.reason = data?.reason; err.registrationNotAccepted = data?.registrationNotAccepted === true; throw err; }
  if (ledgerPersonal(login) && (path === '/snapshot' || path === '/snapshot?refresh=1'))
    {
      const tables = personalTables(data?.tables, login);
      const complete = tables['女僕名冊'] && ['女僕班表','座位紀錄','座位加購明細','店鋪每日錢箱','店鋪會員']
        .every(k => Array.isArray(data?.tables?.[k]));
      const addonDone = data?.addonDone && typeof data.addonDone === 'object' && !Array.isArray(data.addonDone) ? data.addonDone : null;
      return { tables, addonDone, maidDuty: complete ? data.maidDuty : 'unknown' };
    }
  if (path === '/ops' && body?.kind === 'settle' && res.status !== 202) throw new Error('尚未收到收款確認，請勿重複收款。');
  if (path === '/ops' && isMenuChange(body) && (res.status !== 202 || (data?.queued === true) === (data?.duplicate === true)))
    throw new Error('菜單幣別尚待確認。');
  if (path === '/ops' && body && saleStock(body) && res.status !== 202)
    throw new Error('進貨尚待確認，請保留原單。');
  return data;
}

/** 後端給的 Notion 資料 → 畫面用的資料（跟測試資料用同一套轉換） */
function liveApply(tables) {
  if (ledgerPersonal(U.user)) {
    tables = personalTables(tables, U.user);
  }
  if (!LIVE.token || !U.user) {
    // 只重置資料同步的暫態，不改登入狀態、待送紀錄或快速登入清單。
    Object.assign(LIVE, { refreshing: false, refreshedAt: null, stale: false, lastError: null, needRefresh: false });
    S.liveMaid = null;
    Object.assign(SHOP_TODOS, { loading: false, busy: false, lastTry: 0, updatedAt: 0 });
  }
  LIVE.gen++;
  const T = name => tables[name] || [];
  const safe = (rows, fn) => rows.flatMap(r => { try { return [fn(r)]; } catch (e) { console.warn('略過讀不懂的一列', r, e); return []; } });
  for (const k of Object.keys(NOTION_SEED)) NOTION_SEED[k] = T(k);
  S.costumes = safe(T('Y-5 COS服拍賣'), fromNotion.costume).filter(c => c.lendState !== '已售出（不可借）');
  S.loans = safe(T('服裝借用'), fromNotion.loan);
  S.venues = safe(T('場地預約'), fromNotion.venue);
  const lines = id => T('交易明細').filter(l => (l['交易'] || []).includes(id));
  S.sales = {
    themes: safe(T('作品・角色'), fromNotion.series),
    products: safe(T('商品'), fromNotion.product),
    sales: safe(T('交易紀錄'), r => ({ ...fromNotion.sale(r, lines(r['交易編號'])), missingCurrency: !r['幣別'] })),
    cashBoxes: safe(T('每日錢箱'), r => ({ ...fromNotion.cashBox(r), missingCurrency: !r['今日幣別'] })),
    members: safe(T('會員'), fromNotion.member),
    movements: safe(T('庫存異動'), fromNotion.movement),
    memberCard: new Set(T('Coser 名冊').filter(r => r['會員卡']).map(r => r['CoserID'])),
    lowStock: 5, roster: [], newCosers: [], newAccounts: []
  };
  S.sales.cashReview = S.sales.sales.length !== T('交易紀錄').length || S.sales.sales.some(s => s.status === 'paid' && s.collectionReview);
  S.sales.sales.sort((a, b) => (a.at ?? 0) - (b.at ?? 0));
  // 其他裝置作廢後，完整快照不再傳回該桌。換位和正常結帳仍能找到原編號。
  const priorSessions = Object.values(S.seats?.sessions || {});
  S.seats = shopFromNotion(T);
  seatShopReconcile(tables['座位紀錄']);
  if (priorSessions.length && Array.isArray(tables['座位紀錄'])) {
    const present = new Set([...Object.values(S.seats.sessions), ...S.seats.history].map(s => s.id));
    if (priorSessions.some(s => !present.has(s.id))) invalidateCancelledSeatStats();
  }
  S.schedule = scheduleFromNotion(T);
  S.shopMembers = safe(T('店鋪會員'), fromNotion.shopMember).filter(m => m.id);
  if (U.user && !isReviewStaff()) contactBookFlags.set(U.user, new Set(T('店鋪會員').filter(r => r._contactReported === true).map(r => r['會員編號'])));
  COSERS.splice(0, Infinity, ...safe(T('Coser 名冊'), fromNotion.coser));
  // 2026-11-13：Coser 管理帳號的名冊（本名、方案、合約…）；合約照片打開時再從後端拿
  S.sales.roster = safe(T('Coser 名冊'), r => ({ id: r['CoserID'], cosName: r['Cos名'], realName: r['本名'] || '', loginEmail: r['登入帳號'] || null, status: r['狀態'] || '合作中',
    plan: r['方案'] || null, planNote: r['方案說明'] || null, contractDate: (r['簽約日期'] || '').slice(0, 10) || null, contractEndDate: (r['合約到期日'] || '').slice(0, 10) || null,
    igAccount: r['IG帳號'] || null, igFollowers: r['簽約時IG粉絲'] ?? null,
    socials: T('Coser 社群帳號').filter(x => x['CoserID'] === r['CoserID']).map(x => ({ platform: x['平台'] || '其他', custom: x['平台名稱（其他）'] || null, handle: x['帳號'], followers: x['粉絲數'] ?? null })),
    photos: [], notionPhotos: typeof r['合約照片'] === 'number' ? r['合約照片'] : 0, photosLoaded: false, hasLogin: true, createdAt: Date.parse(r['建立時間'] || '') || 0 })).filter(r => r.id);
}
/** 離線暫存標示（2026-12-05）：LIVE 模式且畫面顯示的是本機暫存（還原後尚未成功向後端刷新）時，
 * 店家三頁（座位圖／會員管理／收銀對帳）頂部顯示「離線資料・最後同步 HH:MM」；刷新成功自動消失。
 * 本機（非 LIVE）模式不顯示——那是測試模式，本來就有本機模式提示。 */
function offlineBanner() {
  if (!LIVE || !LIVE.stale || !LIVE.refreshedAt) return '';
  return `<div style="margin-bottom:12px"><span class="pill" style="background:var(--orange-pale,#FDEBD3);color:var(--orange-deep,#9A5B00)">${icon('wifi-off', 13)} 離線資料・最後同步 ${clockText(LIVE.refreshedAt)}</span></div>`;
}
function liveSave() {
  if (!LIVE || !U.user || isMaidUser() || ledgerTabChanged()) return;
  return persistRows(LIVE_KEY.data, { user: U.user.id, savedAt: nowMs(), refreshedAt: LIVE.refreshedAt, cosers: COSERS,
    S: { ...S, sales: { ...S.sales, memberCard: [...S.sales.memberCard] } } });
}
function liveRestore(userID) {
  if (ledgerPersonal(U.user)) return false;
  const o = lsJSON(LIVE_KEY.data);
  if (!o || o.user !== userID || !o.S?.sales) return false;
  LIVE.gen++;
  Object.assign(S, o.S);
  restoreSeatChekiCatalog(S.seats);
  for (const bad of [...LIVE.rejected].reverse()) if (bad.by === userID && bad.kind === 'stock') liveRejectStock(bad);
  S.sales.memberCard = new Set(o.S.sales.memberCard || []);
  COSERS.splice(0, Infinity, ...(o.cosers || []));
  // 退件檔可能已存妥，主快取卻仍是斷電前的版本。只撤這個帳號自己暫記的款。
  // 舊版待收可能已先在本機計入現金，卻沒有保存當時確認的金額。
  for (const op of [...LIVE.outbox, ...LIVE.rejected]) {
    if (op.by !== userID || op.kind !== 'settle' || quotedCollection(op)) continue;
    const sale = saleByID(op['交易編號']);
    if (sale?.status === 'paid' && !sale.verifiedCollection) sale.pendingReceipt = '核對-' + op.opId;
  }
  adoptLegacySales(userID);
  restoreMoneyReceipts(userID);
  for (const bad of LIVE.rejected) if (bad.by === userID && bad.kind === 'sale') liveSaleResult(bad, false);
  LIVE.refreshedAt = o.refreshedAt || null;
  LIVE.stale = true; // 還原的是本機暫存：先標離線，liveRefresh 成功才清掉
  return true;
}
// 共用平板。店鋪保留原資料鍵，讀取只取本人，寫回時保留別人的原列。
// 女僕的待送、退件和 SHOP 原單按本人加密保存。這個舊分頁鍵只供移轉。
const MAID_QUEUE_KEY = 'yv-maid-queue-v1';
let ledgerQueue = null;
function queueMatches(user) {
  return !!user?.id && (!ledgerQueue || (ledgerQueue.id === user.id && ledgerQueue.role === user.role &&
    ledgerQueue.personal === ledgerPersonal(user) && ledgerQueue.coserID === user.coserID));
}
function ledgerLoginPending() {
  const rows = lsJSON(LIVE_KEY.outbox), bad = lsJSON(LIVE_KEY.rejected);
  return Array.isArray(rows) ? rows.filter(o => o?.by && !/^maid\./.test(o.by) && !o.priceCheck && !o.rejectedAt &&
    !(o.opId && Array.isArray(bad) && bad.some(r => r?.by === o.by && r.opId === o.opId))).length : 0;
}
function maidQueueFields(op) {
  const keys = ['kind','opId','db','key','fields','trash','by','at'];
  if (shopQueueDB.has(op?.db)) keys.push('expectedCurrency','relations','expectedSeatRecordId','expectedBillVersion','cashAudit');
  return !!op && Object.keys(op).every(k => keys.includes(k));
}
function personalQueueRow(row, owner) {
  return row?.by === owner && row.kind === 'row' && typeof row.opId === 'string' && !!row.opId &&
    typeof row.key === 'string' && !!row.key && (shopQueueDB.has(row.db) || ['shiftAvailability', 'maidShifts'].includes(row.db));
}
// 每個帳號和 CoserID 一份加密帳務。登入憑證與金鑰都不寫入這份資料。
// 裝置只以 cash 旗標提示店鋪，付款、排班和原 opId 全部在密文中。
const maidLedgerPrefix = 'yv-maid-ledger-v2:';
const maidLedgerWarning = '本機待送或原單尚未確認，請重新整理或重新登入核對。請勿清除瀏覽資料或重複收款。';
const maidCashRow = op => isCheckoutOp(op) || !!op.cashAudit || !!op.fields?.['已收時間'];
const maidLedgerReady = () => !!ledgerQueue?.vault?.ready && !ledgerQueue.vault.fault &&
  ledgerQueue.personal && queueMatches(U.user) && !!LIVE.token && !ledgerTabChanged();
const maidLedgerHeld = () => !!ledgerQueue?.vault?.hold;
const ledgerHex = bytes => Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, '0')).join('');
function ledgerBytes(hex) {
  if (typeof hex !== 'string' || !hex.length || hex.length % 2 || /[^a-f0-9]/.test(hex)) throw new Error('format');
  const buf = new Uint8Array(hex.length / 2);
  for (let i = 0; i < buf.length; ++i) buf[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return buf;
}
function maidLedgerNotice() {
  if (U.user?.role !== 'shopManager' || U.user.id === 'review:staff') return '';
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const slot = localStorage.key(i);
      if (!slot?.startsWith(maidLedgerPrefix)) continue;
      if (lsJSON(slot)?.cash === true)
        return '<div class="live-bar live-warn" role="status">這台裝置有某位女僕尚未核對的收款</div>';
    }
  } catch { /* 禁用裝置儲存時不讀取其他位置。 */ }
  return '';
}
function maidLedgerAAD(v, cash) {
  return new TextEncoder().encode(JSON.stringify([v.slot, 2, cash]));
}
function maidLedgerFail(v) {
  v.fault = true;
  if (ledgerQueue?.vault === v && ledgerPersonal(U.user)) {
    LIVE.lastError = maidLedgerWarning;
    render();
  }
  return false;
}
// 每次同步擷取一個完整版本，包括退件與 SHOP 原單。依序加密後整份替換。
// 登出時已開始的存檔只持有原帳號的版本、鍵和密文目標，不能讀取下一位的資料。
function savePersonalQueue(user, outbox, rejected) {
  const v = ledgerQueue?.vault;
  if (!maidLedgerReady() || user.id !== v.id || user.coserID !== v.cid ||
      !outbox.concat(rejected).every(op => personalQueueRow(op, v.id))) return false;
  const orders = Array.from(v.orders);
  const cash = outbox.some(maidCashRow) || rejected.some(maidCashRow) ||
    orders.some(([k]) => k.startsWith(v.payPrefix) || k.startsWith(v.tokenPrefix + 'pay:'));
  const plain = outbox.length || rejected.length || orders.length
    ? JSON.stringify({ scope: v.scope, outbox, rejected, orders }) : '';
  v.pending++;
  v.tail = v.tail.then(async () => {
    if (v.fault) return false;
    let next = null;
    if (plain) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: maidLedgerAAD(v, cash) },
        v.key, new TextEncoder().encode(plain));
      next = JSON.stringify({ v: 2, cash, iv: ledgerHex(iv), data: ledgerHex(data) });
    }
    const commit = () => {
      if (localStorage.getItem(v.slot) !== v.raw) throw new Error('changed');
      if (next === null) localStorage.removeItem(v.slot);
      else localStorage.setItem(v.slot, next);
      if (localStorage.getItem(v.slot) !== next) throw new Error('storage');
      v.raw = next;
      return true;
    };
    return navigator.locks?.request ? navigator.locks.request(v.slot, commit) : commit();
  }).catch(() => maidLedgerFail(v)).finally(() => { v.pending--; });
  return true;
}
// 加密完成、讀回比對成功、仍是同一位登入者，才准送出。
async function maidLedgerSaved() {
  const v = ledgerQueue?.vault;
  if (!v) return false;
  let tail;
  do { tail = v.tail; if (!await tail) return false; } while (tail !== v.tail);
  if (v !== ledgerQueue?.vault || !maidLedgerReady()) return false;
  try { if (localStorage.getItem(v.slot) === v.raw) return true; } catch { /* 停止寫入 */ }
  return maidLedgerFail(v);
}
function readMaidRows(v, records) {
  if (records?.scope !== v.scope || !Array.isArray(records.outbox) || !Array.isArray(records.rejected) ||
      !Array.isArray(records.orders)) throw new Error('scope');
  const { outbox, rejected } = records;
  if (!outbox.concat(rejected).every(op => personalQueueRow(op, v.id)) ||
      outbox.some(op => !op.rejectedAt && !maidQueueFields(op))) throw new Error('owner');
  for (const [name, text] of records.orders) {
    if (typeof text !== 'string' || !text) throw new Error('order');
    if (name.startsWith(v.payPrefix)) {
      const saved = JSON.parse(text);
      if (saved?.by !== v.id || saved.api !== LIVE.api || !saved.op?.opId ||
          saved.op.key !== name.slice(v.payPrefix.length) || saved.op.fields?.結帳帳號 !== v.id) throw new Error('receipt');
    } else if (!name.startsWith(v.tokenPrefix)) throw new Error('token');
    if (v.orders.has(name) && v.orders.get(name) !== text) throw new Error('conflict');
    v.orders.set(name, text);
  }
  return { outbox, rejected };
}
async function openMaidLedger(user) {
  const q = ledgerQueue, token = LIVE.token;
  const current = () => q?.personal && q === ledgerQueue && user === U.user && token === LIVE.token &&
    !!token && !LIVE.mustChange && queueMatches(user) && !ledgerTabChanged();
  if (!current()) return false;
  if (q.vault) return maidLedgerSaved();
  if (q.opening) return q.opening;
  q.opening = (async () => {
    const res = await liveFetch('/auth/maid-device-key');
    if (!current() || res?.id !== user.id || !user.coserID || res.coserID !== user.coserID ||
        typeof res.key !== 'string' || res.key.length !== 64) throw new Error('identity');
    const scope = JSON.stringify([LIVE.api, user.id, user.coserID]);
    const slot = maidLedgerPrefix + ledgerHex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(scope)));
    const key = await crypto.subtle.importKey('raw', ledgerBytes(res.key), 'AES-GCM', false, ['encrypt','decrypt']);
    if (!current()) return false;
    const v = { id: user.id, cid: user.coserID, scope, slot, key, raw: localStorage.getItem(slot),
      payPrefix: seatShopPayKey(''), tokenPrefix: personalOrderScope() + 'seat-order-v46:',
      orders: new Map(), tail: Promise.resolve(true), pending: 0 };
    let rows = { outbox: [], rejected: [] };
    if (v.raw !== null) {
      const box = JSON.parse(v.raw);
      if (box?.v !== 2 || typeof box.cash !== 'boolean' || box.iv?.length !== 24) throw new Error('format');
      const data = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: ledgerBytes(box.iv),
        additionalData: maidLedgerAAD(v, box.cash) }, key, ledgerBytes(box.data));
      if (!current()) return false;
      rows = readMaidRows(v, JSON.parse(new TextDecoder().decode(data)));
    }
    if (localStorage.getItem(slot) !== v.raw) throw new Error('changed');
    // 只匯入 12 初版這一人的分頁資料。原始分頁鍵等新檔讀回成功才移除。
    const legacy = new Map(), orders = [];
    const tab = legacyMaidTab();
    const own = tab?.owner === user.id && tab.coserID === user.coserID;
    if (own) legacy.set(MAID_QUEUE_KEY, sessionStorage.getItem(MAID_QUEUE_KEY));
    for (let i = 0; i < sessionStorage.length; ++i) {
      const name = sessionStorage.key(i);
      if (!name?.startsWith(personalOrderScope())) continue;
      const value = sessionStorage.getItem(name);
      legacy.set(name, value);
      orders.push([name, value]);
    }
    const old = readMaidRows(v, { scope, orders, outbox: own ? tab.outbox : [], rejected: own ? tab.rejected : [] });
    const shared = [];
    for (const field of ['outbox','rejected']) {
      const name = LIVE_KEY[field], all = lsJSON(name);
      // 共用鍵的舊資料沒有 CoserID。本人排班可照常核對，來源不明的店務只隔離待核。
      const mine = Array.isArray(all) ? all.filter(op => personalQueueRow(op, user.id) &&
        (field === 'rejected' || shopQueueDB.has(op.db) || maidQueueFields(op))) : [];
      if (mine.length) shared.push([name, mine]);
      for (const op of mine.filter(op => shopQueueDB.has(op.db))) {
        if (!rows.rejected.concat(rows.outbox, old.outbox, old.rejected).some(r => r.opId === op.opId))
          rows.rejected.push({ ...op, rejectedAt: nowMs(), message: '舊版紀錄來源待核對，本機不代送。' });
      }
      for (const op of old[field].concat(mine.filter(o => !shopQueueDB.has(o.db)))) {
        const other = rows[field].find(r => r.opId === op.opId);
        if (!other) rows[field].push(op);
        else if (JSON.stringify(other) !== JSON.stringify(op)) throw new Error('opId conflict');
      }
    }
    for (const op of rows.outbox) if (op.rejectedAt && !rows.rejected.some(r => r.opId === op.opId))
      rows.rejected.push({ ...op, unfiled: true });
    LIVE.rejected = rows.rejected;
    LIVE.outbox = rows.outbox.filter(op => !liveRejected(op));
    v.hold = LIVE.outbox.some(maidCashRow);
    v.ready = true;
    q.vault = v;
    if (legacy.size || shared.length) {
      if (!savePersonalQueue(user, LIVE.outbox, LIVE.rejected) || !await maidLedgerSaved() || !current()) return false;
      for (const [name, value] of legacy) if (sessionStorage.getItem(name) === value) sessionStorage.removeItem(name);
      for (const [name, imported] of shared) {
        const all = lsJSON(name);
        if (!Array.isArray(all)) continue;
        const keep = all.filter(row => !imported.some(op => JSON.stringify(op) === JSON.stringify(row)));
        lsSet(name, keep.length ? JSON.stringify(keep) : null);
      }
    }
    return current();
  })().catch(() => {
    if (current()) LIVE.lastError = maidLedgerWarning;
    return false;
  }).finally(() => { q.opening = null; });
  return q.opening;
}

function legacyMaidTab() {
  try {
    const raw = sessionStorage.getItem(MAID_QUEUE_KEY);
    if (raw === null) return null;
    let tab;
    try { tab = JSON.parse(raw); } catch { /* 不是舊版待送檔 */ }
    if (tab?.owner && tab.coserID) return tab;
    sessionStorage.removeItem(MAID_QUEUE_KEY);
  } catch { /* 無分頁儲存權限時，仍須卸除畫面與工作階段。 */ }
  return null;
}
function releaseLedgerQueue() {
  legacyMaidTab();
  if (ledgerQueue) {
    ledgerQueue.disk = {};
    ledgerQueue.vault?.orders.clear();
    ledgerQueue.vault = null;
  }
  ledgerQueue = null;
  Object.assign(LIVE, { outbox: [], rejected: [], sending: false, needRefresh: false });
}
function loadLedgerQueue(user) {
  const personal = ledgerPersonal(user);
  ledgerQueue = { id: user.id, role: user.role, coserID: user.coserID, personal, disk: {} };
  Object.assign(LIVE, { outbox: [], rejected: [], sending: false, needRefresh: false });
  if (personal) return; // 本人憑證通過後，才由 openMaidLedger 接回。
  for (const name of ['outbox', 'rejected']) {
    const key = LIVE_KEY[name], all = lsJSON(key);
    const mine = Array.isArray(all) ? all.filter(o => o?.by === user.id) : [];
    ledgerQueue.disk[key] = JSON.stringify(mine);
    LIVE[name] = mine;
  }
  // 58–60 可能已存空陣列或只記進貨。補回前序及未核退件的相依，留存已出列的回條。
  LIVE.outbox.forEach((op, i) => {
    if (op.kind !== 'sale' || op.rejectedAt || liveRejected(op)) return;
    const stored = op.restocks || [];
    linkRestocks(op, LIVE.outbox.slice(0, i).concat(LIVE.rejected));
    for (const old of stored) {
      if (!op.restocks.some(r => r.opId === old.opId && r.productID === old.productID)) op.restocks.push(old);
    }
  });
  // 退件先存檔後出列。若在兩步之間關機，依帳號與操作 ID 辨認已退件項目。
  LIVE.outbox = LIVE.outbox.filter(op => !liveRejected(op));
  for (const op of LIVE.outbox) {
    if (op.rejectedAt && !liveRejected(op)) LIVE.rejected.push({ ...op, unfiled: true, message: op.message || '未受理，請核對' });
  }
}
// 入列及退件都讀回比對，避免 WebView 靜默忽略寫入。
function persistRows(key, rows) {
  try {
    const queue = key === LIVE_KEY.outbox || key === LIVE_KEY.rejected;
    let mine;
    if (queue) {
      const user = U.user || ledgerQueue;
      if (!user?.id || (U.user && !queueMatches(user)) || rows.some(o => o?.by !== user.id)) return false;
      if (ledgerQueue?.personal || ledgerPersonal(user)) {
        if (rows.some(o => !personalQueueRow(o, user.id))) return false;
        return key === LIVE_KEY.outbox ? savePersonalQueue(user, rows, LIVE.rejected)
          : savePersonalQueue(user, LIVE.outbox, rows);
      }
      const saved = JSON.parse(localStorage.getItem(key) ?? '[]');
      if (!Array.isArray(saved)) return false;
      // 若同帳號已在別頁更動，不用舊副本蓋回。其他帳號的更新則直接保留。
      if (ledgerQueue && ledgerQueue.disk[key] !== JSON.stringify(saved.filter(o => o?.by === user.id))) return false;
      mine = JSON.stringify(rows);
      rows = saved.filter(o => o?.by !== user.id).concat(rows);
    }
    const text = JSON.stringify(rows);
    try { localStorage.setItem(key, text); }
    catch (e) {
      if (key === LIVE_KEY.data) throw e;
      localStorage.removeItem(LIVE_KEY.data); // 裝置空間滿了：畫面暫存可以重抓，還沒上傳的收款優先存
      localStorage.setItem(key, text);
    }
    if (localStorage.getItem(key) !== text) return false;
    if (queue && ledgerQueue) ledgerQueue.disk[key] = mine;
    return true;
  } catch { return false; }
}
const liveSaveOutbox = () => persistRows(LIVE_KEY.outbox, LIVE.outbox);
const liveRejected = op => !!op.opId && LIVE.rejected.some(r => r.by === op.by && r.opId === op.opId);
const liveMine = () => queueMatches(U.user) ? LIVE.outbox.filter(o => o.by === U.user.id && !o.priceCheck && !o.rejectedAt && !liveRejected(o)) : [];

async function refreshPersonalLedger(check, force) {
  // 先對應本人原單。無法讀取時仍可使用個人頁，不可用空帳務覆寫或送出。
  await openMaidLedger(check.owner);
  if (check.owner !== U.user || ledgerTabChanged()) return false;
  const initial = !myMaid();
  if (!initial && !maidLedgerHeld() && liveMine().length) {
    await liveFlush();
    if (U.user !== check.owner || liveMine().length) {
      if (U.user === check.owner && LIVE.lastError) { maidDutyUpdate(check.owner, 'unknown'); render(); }
      return false;
    }
  }
  if (U.user !== check.owner || LIVE.refreshing?.owner === U.user) return false;
  LIVE.refreshing = check;
  render();
  try {
    const snap = await liveFetch('/snapshot');
    if (U.user !== check.owner || check.outdated || (!initial && !maidLedgerHeld() && liveMine().length)) return false;
    const before = myMaid()?.id;
    ADDON_DONE = snap.addonDone || null;
    liveApply(snap.tables || {});
    verifyAddonRefresh();
    if (before && before !== myMaid()?.id) {
      clearPersonalMedia();
      Object.assign(MAID_INCOME, { user: null, maidID: null, byMonth: {}, loading: {}, error: {} });
      U.stack = []; U.sheet = U.confirm = U.toast = null;
      U.section = 'mHome';
    }
    LIVE.refreshedAt = nowMs(); LIVE.lastError = null; LIVE.stale = false;
    if (initial && myMaid() && liveMine().length) await liveFlush();
    return U.user === check.owner;
  } catch (e) {
    maidDutyUpdate(check.owner, 'unknown');
    if (U.user !== check.owner) return false;
    if (e.status === 401) return liveExpired();
    LIVE.lastError = liveMessage(e);
    LIVE.stale = !!LIVE.refreshedAt;
    return false;
  } finally {
    if (LIVE.refreshing === check) {
      LIVE.refreshing = false;
      render();
    }
  }
}

/** 從後端拿最新資料。這台還有沒上傳的就先不換（避免蓋掉），先上傳 */
async function liveRefresh(force) {
  if (!LIVE?.token || !U.user || LIVE.mustChange || LIVE.refreshing?.owner === U.user) return false;
  // 切換帳號後不等前一人的資料，舊回應也不能解開新請求的鎖。
  const check = { owner: U.user };
  // 女僕重新整理只取一般快照。店鋪核帳仍照原本的強制重讀流程。
  if (isMaidUser()) return refreshPersonalLedger(check, false);
  if (liveMine().length) { await liveFlush(); if (check.owner !== U.user || liveMine().length) return false; }
  LIVE.refreshing = check; render();
  try {
    const recheck = LIVE.rejected.concat(LIVE.outbox.filter(o => o.priceCheck))
      .filter(o => o.by === check.owner.id && (o.recheck || needsRestockProof(o)));
    const menus = (SB().menuReads || []).filter(p => p.by === check.owner.id);
    const beforeCancel = seatCancelRevision;
    const snap = await liveFetch('/snapshot' + (recheck.length ? '?refresh=1&recheck=1' : force || menus.length ? '?refresh=1' : ''));
    if (check.owner === U.user && !check.outdated) receiveProductOrder(snap?.productOrder);
    if (check.owner !== U.user || check.outdated || liveMine().length || seatFastBusy()) return false; // 抓的時候又記了一筆：下次再換
    if (beforeCancel !== seatCancelRevision) return false;
    // S02（2026-11-13）：正在看的這桌被別人改過（結帳、續座、加購）→ 提示一下
    const sid = U.sheet?.type === 'seat' ? U.sheet.id : null, seatSum = () => { const x = sid ? seatBoard().sessions[sid] : null; return x ? `${x.id}|${x.endsAt}|${x.addOns.map(a => `${a.itemID}:${a.quantity}`).sort().join(',')}` : 'none'; };
    const seatBefore = sid ? seatSum() : null;
    const previouslyPaid = new Map(SB().sales.filter(s => s.status === 'paid' && s.verifiedCollection && !s.pendingReceipt).map(s => [s.id, s]));
    const units = SB().currencyReceipts || [];
    ADDON_DONE = snap.addonDone && typeof snap.addonDone === 'object' && !Array.isArray(snap.addonDone) ? snap.addonDone : null;
    liveApply(snap.tables || {});
    // 補送受理後，舊快照或讀取不完整都不能放行首筆收款。
    if (menus.length) SB().menuReads = menus.filter(p => {
      const rows = SB().cashBoxes.filter(b => b.coserID === p.cid && b.day === p.day);
      return snap.cashReview || !Array.isArray(snap.tables?.['交易紀錄']) ||
        rows.length !== 1 || rows[0].missingCurrency || rows[0].currency !== p.unit;
    });
    // 只有讀到同帳本、同日、同幣的金額，才能接替本機受理回條。
    SB().currencyReceipts = units.filter(p => p.by === check.owner.id &&
      !snapshotCurrencies(p.cid, p.day).has(p.unit));
    // 主檔回退、明細讀取失敗時保留本機已確認的收款，不能讓舊快照重新開放。
    if (snap.cashReview) SB().cashReview = true;
    for (const [i, s] of SB().sales.entries()) {
      const prior = previouslyPaid.get(s.id);
      previouslyPaid.delete(s.id);
      if (prior && (s.status === 'outstanding' || s.collectionReview || s.total !== prior.total ||
          s.payment !== prior.payment || saleCashDay(s) !== saleCashDay(prior))) {
        SB().cashReview = true;
        if (prior.coserID === s.coserID && prior.day === s.day && prior.currency === s.currency) SB().sales[i] = prior;
      } else if (s.status === 'paid' && s.settledAt && !s.collectionReview) s.verifiedCollection = true;
    }
    for (const prior of previouslyPaid.values()) {
      SB().sales.push(prior);
      SB().cashReview = true;
    }
    restoreMoneyReceipts(check.owner.id);
    verifyAddonRefresh();
    const panel = U.sheet;
    if (['seat', 'seatBind', 'seatPay', 'addonConfirm'].includes(panel?.type) && !panel.finished && !panel.checkoutPending && !sameSeatRecord(panel)) keepSeatRecord(panel);
    else if (sid && seatBefore !== seatSum() && !U.sheet?.finished) show('info', seatSum() === 'none' ? `${sid} 桌單已變更，這桌已結束或換位，請重新核對。` : `${sid} 桌單已變更，畫面已更新，請再確認一次。`);
    LIVE.serverSync = snap.sync || null;
    liveAccounts();
    LIVE.refreshedAt = nowMs();
    LIVE.lastError = null;
    LIVE.stale = false;
    if (liveSave() && recheck.length) {
      const verified = [];
      for (const op of recheck) {
        // 重讀本身不是進貨證明。僅對上唯一已落帳的原異動才允許新銷售，舊售單仍留待核。
        if (needsRestockProof(op) && snap.stockMovementsVerified === true && restockProven(op, snap.tables, check.owner)) {
          op.restockVerified = true;
          verified.push(op);
        }
        if (op.currencyReview && (SB().cashReview || !Array.isArray(snap.tables?.['每日錢箱']) ||
            !Array.isArray(snap.tables?.['交易紀錄']))) continue;
        if (op.kind === 'cashBox') { delete op.recheck; continue; }
        const edit = priceEdit(op);
        if (edit) {
          const rows = snap.tables?.['商品']?.filter(r => r?.['商品ID'] === edit.id);
          const p = productByID(edit.id);
          if (rows?.length !== 1 || !p?._productVersion || p._pricePending) continue;
        }
        if (op.db === 'products') {
          if (Array.isArray(snap.tables?.['商品'])) delete op.recheck;
          continue;
        }
        if (op.kind === 'settle') {
          const fresh = saleByID(op['交易編號']);
          if (fresh && !fresh.collectionReview) delete op.recheck;
        } else if (Array.isArray(snap.tables?.['商品'])) {
          // recheck 讀表失敗會回 503。完整表中已移除或明確轉數位的商品不再等實體版本。
          const products = snap.tables['商品'];
          const pending = rejectedProducts(op).filter(id => {
            const rows = products.filter(r => r?.['商品ID'] === id);
            if (!rows.length) return products.some(r => !r?.['商品ID']);
            const p = productByID(id);
            if (rows.length !== 1 || !p) return true;
            return rows[0]['電子檔'] !== true && !p._stockVersion;
          });
          if (pending.length) op.recheck = pending;
          else delete op.recheck;
        }
      }
      if (!persistRows(LIVE_KEY.rejected, LIVE.rejected) && verified.length) {
        for (const op of verified) delete op.restockVerified;
        throw new Error('進貨核對結果未存妥，請先檢查裝置儲存空間。');
      }
      if (recheck.some(o => o.priceCheck && !o.recheck)) {
        LIVE.outbox = LIVE.outbox.filter(o => !(o.priceCheck && !o.recheck));
        liveSaveOutbox();
      }
    }
    return true;
  } catch (e) {
    if (check.owner !== U.user) return false;
    if (e.status === 401) return liveExpired();
    LIVE.lastError = liveMessage(e);
    if (LIVE.refreshedAt) LIVE.stale = true; // 有暫存可看：維持暫存並亮離線標示
    return false;
  } finally {
    if (LIVE.refreshing === check) {
      LIVE.refreshing = false;
      if (check.outdated && check.owner === U.user && !liveMine().length && !seatFastBusy()) setTimeout(() => liveRefresh(false), 0);
      render();
    }
  }
}
/** 等這台的待上傳送完（最多等 ms 毫秒）再拿後端最新資料；回傳有沒有成功換成後端最新的（2026-12-10，審查 N-02 結帳前用） */
async function liveFreshen(ms = 4000) {
  const until = Date.now() + ms;
  while (LIVE?.token && (LIVE.sending || LIVE.refreshing || liveMine().length || seatFastBusy()) && Date.now() < until) {
    if (!LIVE.sending && liveMine().length) liveFlush();
    await new Promise(r => setTimeout(r, 150));
  }
  return liveRefresh(false);
}
function liveExpired() {
  if (!U.user) return false;
  const personal = isMaidUser();
  liveSignOut(false, !personal);
  show('failure', personal ? '登入已過期，請重新登入並核對班表。' : '登入已過期，請重新登入。還沒上傳的資料還在，登入後會自動上傳。');
  render();
  return false;
}

// 按同一個帳號、結帳 opId 和座位紀錄核對。其他筆的受理、退回都不代表這一筆的結果。
function isCheckoutOp(op) {
  return op.kind === 'sale' || (op.db === 'seatRecords' && op.fields?.['狀態'] === '已結帳');
}
function settleCheckoutSheet(op, error) {
  const sh = U.sheet;
  const sale = op.kind === 'sale';
  if (sh?.type !== (sale ? 'payment' : 'seatPay') || !sh.checkoutPending || !op.opId ||
      sh.checkoutOpId !== op.opId || sh.checkoutPending.id !== (sale ? op.sale?.['交易編號'] : op.key) || op.by !== U.user?.id) return;
  if (error) sh.checkoutError = error;
  else { sh.finished = sh.checkoutPending; sh.checkoutPending = null; playLedgerSound('checkout'); }
}

// 進貨與建新品時的首次盤點，均須憑同帳原號受理。一般盤點不列入。
const initialCount = op => op.kind === 'stock' && op.mode === 'set' && op.initialProductOpId != null;
const saleStock = op => (op.kind === 'stock' && op.mode === 'add') || initialCount(op);
const needsRestockProof = op => saleStock(op) && op.restockVerified !== true;
const creationRejected = op => initialCount(op) && LIVE.rejected.some(r =>
  r.by === op.by && r.opId === op.initialProductOpId && r.db === 'products' && r.key === op['商品ID']);
function restockProven(op, tables, owner) {
  const mid = op.movement?.['異動ID'], pid = op['商品ID'];
  if (!mid || op.opId !== 'op-mv-' + mid || !pid || creationRejected(op) ||
      !(op.amount > 0 || (initialCount(op) && op.amount === 0)) ||
      !Array.isArray(tables?.['庫存異動']) || !Array.isArray(tables['商品'])) return false;
  const rows = tables['庫存異動'].filter(r => r?.['異動ID'] === mid);
  const products = tables['商品'].filter(p => p?.['商品ID'] === pid);
  const m = rows[0];
  return rows.length === 1 && typeof m._id === 'string' && !!m._id && !m._id.startsWith('pending:') &&
    m['商品ID'] === pid && m['操作帳號'] === owner.id && m.CoserID === owner.coserID &&
    m['類型'] === (initialCount(op) ? '盤點' : '補貨') && m['數量'] === op.amount && products.length === 1 &&
    products[0].CoserID === owner.coserID && !!productByID(pid)?._stockVersion;
}
function linkRestocks(sale, earlier, cashGiven) {
  if (sale.kind !== 'sale') return;
  const deps = earlier.filter(o => o.by === sale.by && needsRestockProof(o) &&
    sale.lines?.some(l => l['商品ID'] === o['商品ID']));
  sale.restocks = deps.map(o => ({ opId: o.opId, productID: o['商品ID'] }));
  // 現金憑據隨原售單入列，無論進貨是否已出列。留白不等於實收零，僅供本機核帳。
  if (sale.sale?.['收款方式'] === '現金' && String(cashGiven ?? '').trim()) {
    const due = sale.lines.reduce((n, l) => n + l['成交單價'] * l['數量'], 0) - (sale.sale['折扣'] || 0);
    sale.tender = { due, received: Number(cashGiven), change: Number(cashGiven) - due };
  }
}

/** 寫入排進「待上傳」，馬上試著送 */
function liveStage(ops) {
  if (!LIVE?.token || LIVE.mustChange || ledgerTabChanged() || !queueMatches(U.user) || !ops?.length) return false;
  const next = LIVE.outbox.slice();
  for (const op of ops) {
    if (!op || (op.by != null && op.by !== U.user.id)) return false;
    if (ledgerPersonal(U.user) && (!maidQueueFields(op) ||
        (shopQueueDB.has(op.db) ? !personalShopOp(op) || !myMaid() || !maidDutyGuard() : !personalScheduleOp(op)))) return false;
    const row = { ...op, by: U.user.id, at: nowMs() };
    if (row.kind === 'sale') linkRestocks(row, next.filter(o => !o.rejectedAt && !liveRejected(o)), U.sheet?.cashGiven);
    next.push(row);
  }
  if (!persistRows(LIVE_KEY.outbox, next)) return false;
  LIVE.outbox = next;
  if (LIVE.refreshing?.owner === U.user) LIVE.refreshing.outdated = true;
  return true;
}
function liveEnqueue(op, { batch = [op], flush = true } = {}) {
  if (!LIVE) return false;
  if (!liveStage(batch)) { show('failure', '待上傳資料未儲存，請檢查登入與裝置儲存空間。'); return false; }
  if (flush) liveFlush();
  return true;
}
// 賒帳及錢箱使用副本算出精確的單筆變更。寫入待送前不動帳面，收到受理後才套用。
function stageMoney(change, makeOp, audit, success) {
  if (!LIVE) return perform(change, success);
  const sales = SB(), seats = seatBoard(), shop = !makeOp;
  if (!LIVE.token || LIVE.mustChange || !U.user) { show('failure', '請重新登入後再核對款項。'); return false; }
  if (shop && !maidDutyGuard()) return false;
  const before = shop ? shopCapture() : null;
  let op;
  try {
    if (shop) S.seats = { ...seats, history: seats.history.map(r => ({ ...r })), cashBoxes: { ...seats.cashBoxes } };
    else S.sales = { ...sales, sales: sales.sales.map(s => ({ ...s })), cashBoxes: sales.cashBoxes.map(b => ({ ...b })) };
    if (!perform(change)) return false;
    if (shop) {
      const ops = shopSyncDiff(before, true);
      if (ops?.length === 0 && audit.kind === 'shopBox') return true;
      if (ops?.length === 1) op = ops[0];
    } else op = makeOp();
  } finally { S.sales = sales; S.seats = seats; }
  if (!op || (op.kind === 'settle' && (collectionWaiting(op['交易編號']) || audit.amount !== op.expectedAmount ||
      !currentCollection(U.sheet, saleByID(op['交易編號'])) || U.sheet.amount !== audit.amount)) ||
      liveMine().some(o => (o.cashAudit?.key && o.cashAudit.key === audit.key) ||
      (op.kind === 'settle' && o.kind === 'settle' && o['交易編號'] === op['交易編號']) ||
      (op.db === 'seatRecords' && o.db === op.db && o.key === op.key && o.fields?.['已收時間']))) {
    show('failure', '無法確認或已有相同待送，請先核對，勿重複收款。'); return false;
  }
  if (!liveStage([{ ...op, cashAudit: audit }])) {
    show('failure', '待送未儲存，請檢查儲存空間，已收款請先核對，勿重複收款。'); return false;
  }
  if (ledgerPersonal(U.user)) {
    const owner = U.user;
    maidLedgerSaved().then(ok => {
      if (owner === U.user) { show(ok ? 'info' : 'failure', ok ? '已存本機，待同步確認，勿重複收款。' : maidLedgerWarning); render(); }
    });
  } else show('info', '已存本機，待同步確認，勿重複收款。');
  liveFlush();
  return true;
}
function quotedCollection(op) {
  return Number.isSafeInteger(op.expectedAmount) && op.expectedAmount >= 0 &&
    (!op.cashAudit || (op.cashAudit.kind === 'settle' && op.cashAudit.amount === op.expectedAmount &&
      op.cashAudit.method === payKey(op['收款方式'])));
}
function currentCollection(sh, s) {
  return !!s && sh?.type === 'settle' && sh.saleID === s.id && sh.amount === s.total &&
    sh.currency === s.currency && sh.coserID === s.coserID && s.status === 'outstanding';
}
function collectionWaiting(id) {
  if (!LIVE) return false;
  const owner = U.user?.id, s = saleByID(id);
  if (!owner || !s || s.pendingReceipt || s.collectionReview || !s.lines?.length ||
      !Number.isSafeInteger(s.total) || s.total < 0 || (s.total === 0 && !s.verifiedZero) || saleTotal(s) !== s.total ||
      !Number.isSafeInteger(s.discount ?? 0) || (s.discount ?? 0) < 0 ||
      s.lines.some(l => !Number.isSafeInteger(l.quantity) || l.quantity < 1 || !Number.isSafeInteger(l.unitPrice) || l.unitPrice < 0)) return true;
  const matches = o => o?.by === owner && o.kind === 'settle' && o['交易編號'] === id;
  const receipts = lsJSON(moneyReceiptKey(owner));
  return liveMine().some(matches) || LIVE.rejected.some(o => matches(o) && (o.recheck || !quotedCollection(o))) ||
    (receipts != null && (!Array.isArray(receipts) || receipts.some(matches)));
}
// 舊版暫記沒有 pendingReceipt，僅可依同一帳號、同筆單號與完整銷售內容接回。
// 核對不一致時隔離，不要以同號退件撤掉別筆商品庫存，也不要計入現金。
function adoptLegacySales(owner) {
  for (const op of [...LIVE.outbox, ...LIVE.rejected]) {
    const id = op.sale?.['交易編號'];
    if (op.by !== owner || op.kind !== 'sale' || !id) continue;
    const sales = SB().sales.filter(s => s.id === id && (!s.byAccount || s.byAccount === owner));
    if (!sales.length || sales.every(s => s.pendingReceipt)) continue;
    const [s] = sales;
    const encoded = Array.isArray(s.lines) && liveSaleOp(s);
    const same = sales.length === 1 && s.byAccount === owner && encoded &&
      Object.keys(encoded).every(k => JSON.stringify(encoded[k]) === JSON.stringify(op[k])) &&
      s.total === s.lines.reduce((v,l) => v + l.unitPrice * l.quantity, 0) - (s.discount || 0) &&
      SB().movements.every(m => m.reason !== '銷售・' + id || m.byAccount === owner);
    if (same) { s.pendingReceipt = op.opId; continue; }
    for (const sale of sales) sale.pendingReceipt = '核對-' + id;
    if (!op.rejectedAt && !liveRejected(op)) {
      Object.assign(op, { rejectedAt: nowMs(), message: '舊交易與待送內容不符，請核對原單及庫存。' });
      LIVE.rejected.push({ ...op });
      if (!persistRows(LIVE_KEY.rejected, LIVE.rejected)) liveSaveOutbox();
      show('failure', op.message);
    }
  }
}
const moneyReceiptKey = owner => 'yv-money-confirmed-v1-' + owner;
function restoreMoneyReceipts(owner) {
  const key = moneyReceiptKey(owner), receipts = lsJSON(key);
  if (!Array.isArray(receipts) || !receipts.length || owner !== U.user?.id) return;
  const unresolved = receipts.filter(op => op?.by !== owner || !op.cashAudit || !applyMoneyReceipt(op));
  // 寫回並讀驗成功才可釋放獨立回條。快取不含該筆時保留供下一次核對。
  if (liveSave()) persistRows(key, unresolved);
}
function applyMoneyReceipt(op) {
  const a = op.cashAudit;
  if (a.kind === 'settle') {
    const sale = saleByID(op['交易編號']);
    if (!sale || sale.collectionReview || sale.pendingReceipt || (a.currency && a.currency !== sale.currency) ||
        (a.coserID && a.coserID !== sale.coserID)) return false;
    if (sale?.status === 'outstanding' && sale.total === a.amount) {
      sale.status = 'paid'; sale.payment = a.method; delete sale.historicalPayment;
      sale.settledAt = parseTime(op['收款登記時間']);
    }
    if (sale.status !== 'paid' || sale.total !== a.amount || sale.payment !== a.method) return false;
    sale.verifiedCollection = true;
    return true;
  } else if (a.kind === 'shopSettle') {
    const row = seatBoard().history.find(r => r.id === op.key);
    if (row && !row.settledAt && row.total === a.amount) {
      Object.assign(row, { settledAt: parseTime(op.fields['已收時間']), settledPayment: a.method, settledBy: op.by });
    }
    return !!row?.settledAt && row.total === a.amount && row.settledPayment === a.method;
  } else if (a.kind === 'cashBox') {
    // 舊原件缺幣別或回條與本機不符時只重讀，不將舊數字填入其他幣別。
    keepCurrencyReceipt(op, a.cid, a.day, op.expectedCurrency);
    if (!a.currency || a.currency !== op.expectedCurrency || menuCurrencyOf(a.cid, a.day) !== a.currency) {
      SB().cashReview = true;
      return true;
    }
    upsertCashBox(a.day, a.cid, box => { box[a.field] = a.amount; });
  } else if (a.kind === 'shopBox') {
    const box = { ...shopCashBox(a.day), [a.field]: a.amount,
      [a.field === 'opening' ? 'openingRegistrar' : 'actualRegistrar']: a.registrar };
    (seatBoard().cashBoxes ||= {})[a.day] = box;
  }
  return a.kind === 'cashBox' || a.kind === 'shopBox';
}
function liveMoneyResult(op) {
  LIVE.needRefresh = true;
  if (applyMoneyReceipt(op) && (ledgerPersonal(U.user) || liveSave())) return;
  // 錢箱可以再修改，不可讓舊回條覆寫後來的盤點；寫失敗保留原工作重送。
  if (!['settle', 'shopSettle'].includes(op.cashAudit.kind)) throw new Error('錢箱已受理，尚待儲存。');
  // 主快取滿時另外保存後端已確認的原單回條。若連回條也寫不下，
  // 不出列，重開仍保留相同 opId，待查期間不可再次收款。
  const key = moneyReceiptKey(op.by), receipts = lsJSON(key) || [];
  if (!Array.isArray(receipts) || !persistRows(key, [...receipts.filter(r => r.opId !== op.opId), op])) {
    throw new Error('收款已受理，回條未儲存，請勿重複收款。');
  }
}
function keepCurrencyReceipt(op, cid, day, unit) {
  if (!cid || !day || !unit) return;
  const rows = SB().currencyReceipts ||= [];
  if (!rows.some(p => p.by === op.by && p.cid === cid && p.day === day && p.unit === unit))
    rows.push({ by: op.by, cid, day, unit, opId: op.opId });
}
function liveSaleResult(op, accepted) {
  const book = SB(), id = op.sale?.['交易編號'];
  const sale = id && saleByID(id);
  // 補送出列到讀回同日金額之間，在原 liveSave 一起留下受理原幣。只保護報價，不補建銷售。
  if (accepted && op.sale)
    keepCurrencyReceipt(op, op.sale.CoserID ?? U.user.coserID, op.sale['記帳日期'], op.sale['幣別']);
  // 伺服器重讀的資料沒有 pendingReceipt。不可用舊退件回滾已受理或其他帳號的同號交易。
  if (!sale || sale.byAccount !== op.by || sale.pendingReceipt !== op.opId) return;
  if (accepted) { delete sale.pendingReceipt; return; }
  book.sales = book.sales.filter(row => row !== sale);
  for (let i = book.movements.length - 1; i >= 0; i--) {
    const movement = book.movements[i];
    if (movement.kind !== '銷售' || movement.reason !== '銷售・' + id || movement.byAccount !== op.by) continue;
    if ('stockBefore' in movement) replayLocalStock(i, movement.stockBefore);
    else {
      // 舊版銷售沒有保存原庫存。已知數量才可反加，後面一旦盤點就停止。
      const product = productByID(movement.productID);
      if (product) delete product._stockVersion;
      let counted = false;
      for (const m of book.movements.slice(i + 1)) {
        if (m.productID !== movement.productID) continue;
        if (m.pendingStock?.prior != null) m.pendingStock.prior -= movement.quantity;
        if (m.stockBefore != null) m.stockBefore -= movement.quantity;
        if (m.kind === '盤點') { counted = true; break; }
      }
      if (!counted && product?.stock != null) product.stock -= movement.quantity;
    }
    book.movements.splice(i, 1);
  }
}
async function liveFlush() {
  if (!LIVE?.token || LIVE.sending || LIVE.mustChange || !queueMatches(U.user)) return;
  syncSharedShopQueue();
  const login = U.user, token = LIVE.token, queue = ledgerQueue;
  const current = () => queue === ledgerQueue && login === U.user && token === LIVE.token && !LIVE.mustChange && queueMatches(login) && !ledgerTabChanged();
  if (ledgerPersonal(login) && (!maidOf(login) || !maidLedgerReady() || maidLedgerHeld())) return;
  if (shopVerification && (!await verifyRestoredShop() || !current() || LIVE.sending)) return;
  LIVE.sending = true;
  let sent = 0;
  try {
    while (current()) {
      if (queue?.personal && (!await maidLedgerSaved() || !current() || maidLedgerHeld())) break;
      const op = liveMine()[0];
      if (!op) break;
      if (queue && !queue.personal && [LIVE_KEY.outbox, LIVE_KEY.rejected].some(key => {
        const rows = lsJSON(key) ?? [];
        return !Array.isArray(rows) || JSON.stringify(rows.filter(o => o?.by === login.id)) !== queue.disk[key];
      })) {
        LIVE.lastError = '本帳號的待送紀錄已在其他分頁變動，請重新載入後核對。';
        break;
      }
      const { by, at, cashAudit, restocks, tender, ...body } = op;
      if (by !== login.id || (by === 'review:staff') !== token.startsWith('rs1_')) break;
      try {
        if (ledgerPersonal(login) && (!maidQueueFields(op) || !(personalShopOp(op) || personalScheduleOp(body))))
          throw Object.assign(new Error('班表已變更，請核對自己的班次。'), { status: 403 });
        if (creationRejected(op))
          throw Object.assign(new Error('建檔未受理，首次盤點已保留待核。'), { status: 409 });
        if (op.kind === 'sale' && restocks && restocks.some(r => !r.accepted)) {
          // 佇列依序處理。輪到這張單仍缺進貨回條，走原本的退件保存，絕不送售單。
          throw Object.assign(new Error('相依進貨未確認，已保留售單與實收待核，勿重複收款。'), { status: 409, reason: 'restock_review' });
        }
        if (op.kind === 'sale' && dependsOnPrice(op)) {
          throw Object.assign(new Error('原單依賴待核對的改價，請人工核帳，勿重複收款。'), { status: 409 });
        }
        if (op.kind === 'settle' && !quotedCollection(op)) {
          throw Object.assign(new Error('舊待收缺確認金額或收據不符，請核對原單，勿重複收款。'), { status: 409 });
        }
        const res = await liveFetch('/ops', body, op);
        if (!current() || by !== login.id || !LIVE.outbox.includes(op)) break;
        if (res?.ok !== true || (op.kind === 'settle' && res.confirmed !== true) || ('skipped' in res && typeof res.skipped !== 'boolean')) {
          throw new Error('尚未收到後端確認');
        }
        if (queue?.personal && maidCashRow(op) && (res.queued === true) === (res.duplicate === true))
          throw new Error('收款回覆未確認，已保留原紀錄，請勿重複收款。');
        if (saleStock(op) && (res.queued === true) === (res.duplicate === true))
          throw new Error('進貨尚待確認，請保留原單。');
        // 取消後的舊加購只結束該筆。其他操作收到 skipped 不能當成受理。
        if (res?.skipped === true && (body.db !== 'seatAddOns' || res.reason !== 'cancelled' || res.ok !== true)) {
          throw new Error('尚未收到後端確認');
        }
        if (LIVE.refreshing?.owner === login) LIVE.refreshing.outdated = true;
        if (isCheckoutOp(op)) {
          if (res?.ok !== true) throw new Error('尚未收到結帳確認');
          if (op.kind === 'sale') {
            liveSaleResult(op, true);
            if (!liveSave()) throw new Error('銷售已受理，回條未儲存，請勿重複收款。');
          }
          settleCheckoutSheet(op, null);
        }
        if (op.kind === 'stock' || op.kind === 'sale' || op.db === 'products' || (ledgerPersonal(login) && shopQueueDB.has(op.db))) LIVE.needRefresh = true;
        if (isMenuChange(op)) acceptMenu(op);
        if (cashAudit) liveMoneyResult(op);
        else if (op.kind === 'settle') {
          const amount = op.expectedAmount, method = payKey(op['收款方式']);
          if (!Number.isSafeInteger(amount) || !method) throw new Error('舊單無法核對，請勿重複收款。');
          liveMoneyResult({ ...op, cashAudit: { kind: 'settle', amount, method } });
        }
        // 舊裝置的整列加購已取消。202 是單筆終態，照常出列，餘下各筆繼續送。
        if (body.db === 'seatAddOns' && res?.skipped === true && res.reason === 'cancelled') {
          const record = body.relations?.['座位紀錄']?.[0] || Object.values(seatBoard().sessions)
            .find(s => s.addOns.some(a => a.id === body.key))?.id;
          if (record) {
            const checks = addonChecks.get(login) || new Map();
            addonChecks.set(login, checks);
            checks.set(body.key, { record, qty: res.remainingQty });
          }
          LIVE.needRefresh = true;
          if (LIVE.refreshing?.owner === login) LIVE.refreshing.outdated = true;
        }
        // 店員結帳少收（2026-12-11 接續批・R2-B4 警告版）：後端不擋結帳，少收時回應帶 warning——
        // 跳出來給店員看（後端已留紀錄可查）。只有結帳那一筆會帶，其他寫入沒有這個欄位。
        if (res?.warning?.message) show('failure', res.warning.message);
      } catch (e) {
        if (!current() || by !== login.id || !LIVE.outbox.includes(op)) break;
        if (e.status === 401) { liveExpired(); break; }
        if (e.status === 400 || e.status === 403 || e.status === 409) {
          settleCheckoutSheet(op, e.message || '後端未受理這筆結帳');
          // 拒收款及加購保留原內容待核帳。只撤回該筆暫記，不以舊帳覆寫其他成交。
          if (LIVE.refreshing?.owner === login) LIVE.refreshing.outdated = true;
          if (op.kind === 'sale') {
            liveSaleResult(op, false);
            liveSave();
            LIVE.needRefresh = true;
          }
          if (op.kind === 'stock') {
            liveRejectStock(op);
            liveSave();
            LIVE.needRefresh = true;
          }
          if (e.status === 409 && ['checkout_changed', 'bill_changed'].includes(e.code) && body.db === 'seatRecords') {
            // M05a 留在「未受理」，保留核帳訊息；舊快照不能再覆蓋新合計。
            if (U.sheet?.type === 'seatPay' && U.sheet.checkoutOpId === op.opId) U.sheet.billRejected = true;
            if (LIVE.refreshing?.owner === login) LIVE.refreshing.outdated = true;
          }
          if (e.status !== 409 || isCheckoutOp(op) || cashAudit || body.kind === 'cashBox' || body.kind === 'settle' || body.kind === 'stock' ||
              body.db === 'products' || body.db === 'seatAddOns' || body.fields?.['已收時間']) {
            const bad = { ...op, status: e.status, rejectedAt: nowMs(), message: e.message, reason: e.reason, due: e.due };
            if (priceEdit(op)) LIVE.needRefresh = bad.recheck = true;
            if (op.kind === 'cashBox' || e.code === 'currency_changed') {
              bad.currencyReview = { cid: op.CoserID ?? cashAudit?.coserID ?? login.coserID,
                day: op['日期'] ?? op.sale?.['記帳日期'] ?? op['收款登記時間']?.slice(0, 10) };
              LIVE.needRefresh = bad.recheck = SB().cashReview = true;
              if (['cash', 'menuCur'].includes(U.sheet?.type)) U.sheet = null;
              liveSave();
            }
            if (e.status === 409 && (op.db === 'products' || ['settle', 'stock', 'sale'].includes(op.kind))) {
              // 本機攔下的售單未送出，只有實際退件的進貨品項須核對。
              if (e.reason !== 'restock_review') bad.recheck = true;
              if (op.kind === 'settle' && U.sheet?.type === 'settle' && U.sheet.saleID === op['交易編號']) U.sheet = null;
            }
            LIVE.rejected.push(bad);
            if (saleStock(bad)) paymentStockHold(U.sheet);
            // 退件專檔寫入失敗，就在原待送列保存終態。其他桌仍繼續送。
            if (!persistRows(LIVE_KEY.rejected, LIVE.rejected)) {
              bad.unfiled = true;
              Object.assign(op, bad);
              if (!liveSaveOutbox()) {
                // 容量不足以附加原因時，以原資料空間留下拒絕標記。
                const marker = { ...op, rejectedAt: bad.rejectedAt, message: undefined, reason: undefined,
                  expectedSeatRecordId: undefined, status: undefined, unfiled: undefined, at: undefined, due: undefined };
                const records = LIVE.outbox.map(o => o === op ? marker : o);
                persistRows(LIVE_KEY.outbox, records);
              }
              show('failure', '退件專檔尚未存妥，已收款請先人工核對。');
              LIVE.needRefresh = true;
              continue;
            }
          }
          LIVE.outbox.splice(LIVE.outbox.indexOf(op), 1); liveSaveOutbox();
          show('failure', e.status === 409 ? e.message : `有一筆沒寫進 Notion：${e.message}`);
          if (e.status === 409 || (ledgerPersonal(login) && shopQueueDB.has(op.db))) LIVE.needRefresh = true;
          continue;
        }
        LIVE.lastError = liveMessage(e);
        break;
      }
      // 同一份待送檔把原進貨或首次盤點出列與回條一起保存。
      const linked = saleStock(op) ?
        liveMine().flatMap(s => s.kind === 'sale' ? s.restocks || [] : [])
          .filter(d => d.opId === op.opId && d.productID === op['商品ID']) : [];
      for (const dep of linked) dep.accepted = true;
      const index = LIVE.outbox.indexOf(op);
      // 202 僅受理。沿用原佇列存本機回條，重開也須重讀，不再送出這筆。
      if (priceEdit(op)) op.priceCheck = op.recheck = true;
      else LIVE.outbox.splice(index, 1);
      if (!liveSaveOutbox() && linked.length) {
        for (const dep of linked) delete dep.accepted;
        LIVE.outbox.splice(index, 0, op);
        LIVE.lastError = '進貨回條尚未儲存，請保留原單，勿重複收款。';
        break;
      }
      LIVE.lastError = null; sent++;
    }
  } finally {
    if (queue?.personal && current()) await maidLedgerSaved();
    // 切帳後的舊回覆不得解開新帳號的發送鎖，也不得觸發新帳號的補送或重載。
    if (queue === ledgerQueue && login === U.user) LIVE.sending = false;
    if (current()) {
      if (sent && !ledgerPersonal(login)) setTimeout(() => { if (current()) liveStatus(); }, 4000);
      if (LIVE.needRefresh && !liveMine().length) {
        LIVE.needRefresh = false;
        setTimeout(() => { if (current()) liveRefresh(true); }, 0);
      }
      render();
    }
  }
}
/** Coser 管理帳號：哪些 Coser 已經設定過密碼 */
async function liveAccounts() {
  if (!LIVE?.token || U.user?.role !== 'company') return;
  try { LIVE.accounts = ((await liveFetch('/accounts')).accounts || []).map(a => a.id); render(); } catch (e) { /* 下次再看 */ }
}
async function liveStatus() {
  if (!LIVE?.token || isReviewStaff() || isMaidUser()) return;
  try { LIVE.serverSync = await liveFetch('/ops/status'); render(); } catch (e) { /* 下次再看 */ }
}

// /ledger/ 只接受店鋪（含 A1 審查）與後端明確標為女僕本人的帳號。
// 角色來自登入或 /auth/me，不從帳號拼法、名冊或快速登入紀錄推算。
const ledgerPersonal = u => u?.role === 'coser' && u.maidAccount === true;
const ledgerAllowed = u => !!u && typeof u.id === 'string' && !!u.id.trim() &&
  (u.role === 'shopManager' || (u.id !== 'review:staff' && ledgerPersonal(u)));
const onsiteDenied = '現場版僅供店鋪帳號與女僕個人帳號登入。';
const personalTabKey = 'yv-ledger-active-tab'; // 無帳號、無 token。只用來讓舊分頁同步退出。
let personalTab = null, restoringLedger = null, shopVerification = null, savedShopToken = null;
// 只在本頁保留失效店鋪帳號的購物車。顧客資料不寫入新的儲存鍵，換帳即放棄。
let expiredCartOwner = null;
const MAID_IDLE_MS = 15 * 60 * 1000;
let personalLastInput = null, personalIdleTimer = null;
function isPageReload() {
  // sessionStorage 也會跟著「重開已關閉分頁」、複製分頁、歷史導覽回來，不能單看它。
  try {
    if (document.wasDiscarded) return false;
    const timing = window.performance?.getEntriesByType?.('navigation')?.[0];
    return timing ? timing.type === 'reload' : window.performance?.navigation?.type === 1;
  } catch { return false; }
}
function validPersonalActivity(at) {
  const elapsed = Date.now() - at;
  return Number.isSafeInteger(at) && elapsed >= 0 && elapsed < MAID_IDLE_MS;
}
function personalTimedOut() {
  return personalLastInput !== null && !validPersonalActivity(personalLastInput);
}
function expireIdlePersonal() {
  if (!personalTimedOut()) return false;
  liveSignOut();
  U.login.error = '已閒置 15 分鐘，請重新登入。';
  render();
  return true;
}
function trackPersonalActivity(at) {
  clearTimeout(personalIdleTimer);
  personalLastInput = at;
  personalIdleTimer = null;
  if (at === null) return;
  // 背景計時器會被瀏覽器延後，回前景和每次操作前也以實際時間核對。
  personalIdleTimer = setTimeout(() => {
    if (personalLastInput !== at || expireIdlePersonal()) return;
    trackPersonalActivity(at);
  }, Math.max(1, at + MAID_IDLE_MS - Date.now()));
}
function observePersonalInput(event) {
  if (personalLastInput === null) return;
  if (expireIdlePersonal()) {
    event.stopImmediatePropagation();
    if (event.cancelable) event.preventDefault();
    return;
  }
  if (!ledgerPersonal(U.user) || !event.isTrusted || document.hidden || ledgerTabChanged()) return;
  trackPersonalActivity(Date.now());
  // 真正重新整理時沿用最後一次操作時間，重整和背景輪詢不延長期限。
  saveLedgerSession();
}
for (const type of ['pointerdown', 'touchstart', 'keydown', 'click', 'input', 'wheel'])
  window.addEventListener(type, observePersonalInput, { capture: true, passive: false });
function verifyRestoredShop() {
  const check = shopVerification;
  if (!check) return Promise.resolve(true);
  if (check.promise) return check.promise;
  const current = () => shopVerification === check && U.user === check.login && LIVE.token === check.token;
  check.promise = liveFetch('/auth/me').then(r => {
    if (!current()) return false;
    if (r?.user?.id !== check.login.id || r.user.role !== 'shopManager' || typeof r.mustChange !== 'boolean') {
      liveSignOut(); U.login.error = onsiteDenied; render();
      return false;
    }
    shopVerification = null;
    if (LIVE.mustChange !== r.mustChange) {
      LIVE.mustChange = r.mustChange;
      saveLedgerSession();
      if (LIVE.mustChange) { U.sheet = U.confirm = null; pushDeactivate(); }
      render();
    }
    return true;
  }).catch(e => {
    if (current() && (e.status === 401 || e.status === 403)) liveExpired();
    return false;
  }).finally(() => { check.promise = null; });
  return check.promise;
}
function tabSession(value) {
  try {
    if (value === undefined) return JSON.parse(sessionStorage.getItem(LIVE_KEY.session) || 'null');
    if (value === null) sessionStorage.removeItem(LIVE_KEY.session);
    else sessionStorage.setItem(LIVE_KEY.session, JSON.stringify(value));
  } catch { /* 儲存空間停用時，仍可在本頁使用，關閉或重整後重新登入。 */ }
  return null;
}
function saveLedgerSession() {
  const user = U.user;
  if (!user || !LIVE.token) return;
  if (ledgerPersonal(user)) {
    // 個人 token 僅供目前分頁重整。還原前必須連線向後端驗證本人身分。
    if (personalTab) tabSession({ token: LIVE.token, user: { id: user.id, role: user.role, maidAccount: true },
      mustChange: LIVE.mustChange, tab: personalTab, lastInput: personalLastInput });
  } else {
    // 舊分頁的背景核身不可把同帳號另一頁新登入的 token 蓋回。
    if (savedShopToken && savedShopToken === LIVE.token && lsJSON(LIVE_KEY.session)?.token !== savedShopToken) return;
    lsSet(LIVE_KEY.session, JSON.stringify({ token: LIVE.token, user, mustChange: LIVE.mustChange }));
    savedShopToken = lsJSON(LIVE_KEY.session)?.token === LIVE.token ? LIVE.token : null;
  }
}
function startPersonalTab(savedTab) {
  lsSet(LIVE_KEY.session, null);
  lsSet(LIVE_KEY.data, null);
  const marker = savedTab || (Date.now().toString(36) + '-' + rid());
  if (!savedTab) lsSet(personalTabKey, marker);
  personalTab = lsGet(personalTabKey) === marker ? marker : null;
}
function clearPersonalKeys(user) {
  if (ledgerPersonal(user)) {
    lsSet('yv-foreground-sound:' + user.id, null);
    if (lsJSON(LIVE_KEY.data)?.user === user.id) lsSet(LIVE_KEY.data, null);
  }
  const last = lsGet(LAST_ACCOUNT_KEY);
  if (last && !onsitePrefill(last)) lsSet(LAST_ACCOUNT_KEY, null);
  try { sessionStorage.removeItem('yv-state'); } catch { /* 沒有外框暫存 */ }
}
function resetLedgerView() {
  if (typeof resetMaidDuty === 'function') resetMaidDuty();
  // 含輸入中的草稿、照片、錄音、密碼、計時器和尚未關閉的對話框。
  clearTimeout(saveTimer); clearTimeout(snapTimer); clearTimeout(scheduleRefreshTimer);
  ShopInteraction.reset(); AcademyMusic.reset();
  stopQrTopupScan(); stopRedeemScan(); stopTopupScan(); stopSeatCamera(seatCamera);
  stopLineTempScan(); stopSeatRedeemScan();
  clearPersonalMedia(); clearPhotoPreview(); photoEpoch++; photoBusy.clear();
  storageRelease(storageFlow); storageFlow = storageList = null;
  seatDrag = ptrPull = null; ptrBusy = false;
  seatShopPending.clear(); rankRequests.clear();
  ADDON_DONE = null; SLOT_STATS = {}; maidTodoOwner = null; toastOwner = undefined;
  Object.assign(TODO_PROBE, { shop: null, maid: null });
  Object.assign(MAID_INCOME, { user: null, maidID: null, byMonth: {}, loading: {}, error: {} });
  Object.assign(SHOP_TODOS, { data: null, error: null, loading: false, busy: false, lastTry: 0, updatedAt: 0 });
  Object.assign(STORE_TODO_COUNT, { total: null, loading: false, lastTry: 0 });
  SHOP_CHECKIN.done = null;
  Object.assign(CLAIMS, { mine: null, mineError: null, review: null, reviewError: null, loading: false, reviewLoading: false });
  for (const cache of [MEMBER_LOOKUP, statsLiveCache, cstatsLiveCache, dayExtrasCache, dayExtrasBusy, dayExtrasTried, U, S])
    for (const key of Object.keys(cache)) delete cache[key];
  Object.assign(U, initialLedgerView());
  scrollAnchorID = focusAfter = null; composing = false;
  // morphdom 會保留焦點欄位。換人時整個卸下，避免沿用前一人的輸入值。
  if (APP) APP.textContent = '';
  Object.assign(LIVE, { token: null, mustChange: false, serverSync: null, accounts: null, sending: false,
    link: undefined, maidBusy: false, maidLoading: false, maidAt: null, refreshing: false, needRefresh: false });
  liveApply({});
}
function liveSignOut(remote = false, expired = false) {
  seatRedeems = null;
  const user = U.user, pending = restoringLedger;
  const cart = expired && user?.role === 'shopManager' ? {
    cart: U.cart, cartMember: U.cartMember, cartMemberPick: U.cartMemberPick, cartDebtor: U.cartDebtor
  } : null;
  expiredCartOwner = cart ? user.id : null;
  trackPersonalActivity(null);
  restoringLedger = shopVerification = savedShopToken = null;
  pushDeactivate();
  releaseLedgerQueue(user || pending?.user);
  tabSession(null);
  clearPersonalKeys(user || pending?.user);
  if (!remote) {
    if (!ledgerPersonal(user) && !pending) {
      // 店鋪的舊分頁不可移除另一個人剛建立的工作階段。
      const session = lsJSON(LIVE_KEY.session);
      if (!session || session.token === LIVE.token) {
        lsSet(LIVE_KEY.session, null);
        if (!expired) lsSet(LIVE_KEY.data, null);
      }
    }
    if (lsGet(personalTabKey) === (personalTab || pending?.tab)) lsSet(personalTabKey, null);
  }
  personalTab = null;
  resetLedgerView();
  if (cart) Object.assign(U, cart);
}
function ledgerTabChanged() {
  if (personalTimedOut()) return true;
  if (savedShopToken) {
    const shared = lsJSON(LIVE_KEY.session);
    // 同店兩次登入可各自持有有效 token。不得借用、複製或切換到另一頁的憑證。
    if (shared?.user?.role !== 'shopManager' || shared.user.id !== U.user?.id ||
        typeof shared.token !== 'string' || !shared.token ||
        (shared.user.id === 'review:staff') !== shared.token.startsWith('rs1_')) return true;
  }
  if (ledgerPersonal(U.user) && (lsGet(personalTabKey) !== personalTab || lsGet(LIVE_KEY.session))) return true;
  if (restoringLedger && (lsGet(LIVE_KEY.session) || (restoringLedger.tab && lsGet(personalTabKey) !== restoringLedger.tab))) return true;
  return !!U.user && !ledgerPersonal(U.user) && !!lsGet(personalTabKey);
}
// 同一店鋪的其他分頁可能剛追加、受理或退件。只在沒有本頁送件時接回同帳號的最新版，
// 傳送中仍用原本的磁碟版本檢查，若遇並行更新，下一輪再核對原 opId。
function syncSharedShopQueue() {
  if (!savedShopToken || U.user?.role !== 'shopManager' || !ledgerQueue || LIVE.sending || !queueMatches(U.user) || ledgerTabChanged()) return;
  let changed = false;
  for (const key of [LIVE_KEY.outbox, LIVE_KEY.rejected]) {
    const raw = lsGet(key), rows = raw == null ? [] : lsJSON(key);
    if (!Array.isArray(rows)) return;
    if (ledgerQueue.disk[key] !== JSON.stringify(rows.filter(o => o?.by === U.user.id))) changed = true;
  }
  if (!changed) return;
  const refresh = LIVE.needRefresh;
  loadLedgerQueue(U.user, true);
  LIVE.needRefresh = refresh;
  if (LIVE.refreshing?.owner === U.user) LIVE.refreshing.outdated = true;
}
function checkSharedLedger() {
  if (expireIdlePersonal() || !ledgerTabChanged()) return;
  const shopExpired = U.user?.role === 'shopManager' && !lsGet(LIVE_KEY.session) &&
    !lsGet(personalTabKey) && lsJSON(LIVE_KEY.data)?.user === U.user.id;
  liveSignOut(true, shopExpired);
  render();
}
window.addEventListener('storage', event => {
  if (event.key == null || event.key === personalTabKey || event.key === LIVE_KEY.session) checkSharedLedger();
  if (event.key === LIVE_KEY.outbox || event.key === LIVE_KEY.rejected) syncSharedShopQueue();
  if (event.key?.startsWith(maidLedgerPrefix)) {
    if (U.user?.role === 'shopManager') render();
    const v = ledgerQueue?.vault;
    if (v && event.key === v.slot && event.newValue !== v.raw) maidLedgerFail(v);
  }
});
// 只有尚在落盤的短時間內提醒離頁。登出及關閉後不保留登入資格。
window.addEventListener('beforeunload', event => {
  if (!ledgerQueue?.vault?.pending) return;
  event.preventDefault();
  event.returnValue = true;
});
window.addEventListener('pageshow', event => {
  if (event.persisted && (restoringLedger || ledgerPersonal(U.user))) liveSignOut();
  checkSharedLedger();
  if (event.persisted) render();
});
window.addEventListener('pagehide', event => {
  if (event.persisted && (restoringLedger || ledgerPersonal(U.user))) liveSignOut();
  if (event.persisted && APP) APP.textContent = '';
});
window.addEventListener('focus', checkSharedLedger);
document.addEventListener('visibilitychange', checkSharedLedger);

async function liveLogin(account, password, fromQuick = false) {
  if (U.login.busy || restoringLedger) return;
  const form = U.login;
  // 登入回應也要核對發送當下的共用工作階段。前一頁的慢回應不能搶回另一頁剛完成的登入。
  const beforeShop = lsGet(LIVE_KEY.session), beforeTab = lsGet(personalTabKey);
  form.busy = true; form.error = null; render();
  try {
    const r = await liveFetch('/auth/login', (LOGIN_PW_MEMO = password, { account, password }));
    if (U.login !== form) return;
    if (beforeShop !== lsGet(LIVE_KEY.session) || beforeTab !== lsGet(personalTabKey)) {
      const shared = lsJSON(LIVE_KEY.session);
      if (lsGet(personalTabKey) || shared?.user?.role !== 'shopManager' ||
          r?.user?.role !== 'shopManager' || shared.user.id !== r.user.id) {
        form.password = '';
        form.error = '其他分頁已切換帳號，請重新登入。';
        return;
      }
    }
    const login = await liveStart(r);
    if (login && login === U.user && login.role === 'shopManager') saveLiveQuick(account, password);
  } catch (e) {
    if (form === U.login && e?.message !== 'shop_only') form.error = e.status === 401 || e.status === 400
      ? (fromQuick ? '這筆已存帳號登入失敗，密碼可能已經改過。請把這筆移除，再用新密碼登入一次，就會重新存起來。' : '帳號或密碼不對。')
      : liveMessage(e);
  } finally { form.busy = false; render(); }
}
async function liveStart(r, restored = null) {
  if (!ledgerAllowed(r?.user) || !r.token || typeof r.token !== 'string' ||
      (r.user.id === 'review:staff') !== r.token.startsWith('rs1_')) {
    U.login.error = onsiteDenied;
    throw new Error('shop_only');
  }
  // 同店重新登入時直接替換憑證。不要先送出「所有分頁登出」的跨頁通知。
  if (U.user) liveSignOut(U.user.role === 'shopManager' && r.user.role === 'shopManager' && U.user.id === r.user.id);
  const user = { id: r.user.id, displayName: r.user.displayName, role: r.user.role, coserID: r.user.coserID || null,
    email: r.user.email || null, maidAccount: r.user.maidAccount === true };
  const personal = ledgerPersonal(user);
  const cart = !personal && user.id === expiredCartOwner ? {
    cart: U.cart, cartMember: U.cartMember, cartMemberPick: U.cartMemberPick, cartDebtor: U.cartDebtor
  } : null;
  expiredCartOwner = null;
  if (personal) {
    trackPersonalActivity(restored ? restored.lastInput : Date.now());
    clearPersonalKeys(user);
    startPersonalTab(restored?.tab);
  } else {
    tabSession(null); lsSet(personalTabKey, null);
  }
  LIVE.token = r.token;
  LIVE.mustChange = r.mustChange === true;
  FIRST_PW = LIVE.mustChange ? LOGIN_PW_MEMO : null; LOGIN_PW_MEMO = null;
  loadLedgerQueue(user, !!restored);
  if (personal || !liveRestore(user.id)) { liveApply({}); SB().awaitingSnapshot = true; }
  signIn(user);
  if (cart) Object.assign(U, cart);
  const login = U.user;
  saveLedgerSession();
  if (LIVE.mustChange) return login;
  if (!personal) { pushActivate(); await liveFlush(); }
  if (login !== U.user) return;
  const ok = await liveRefresh(false);
  if (login !== U.user) return;
  if (!ok && LIVE.lastError) show('failure', '暫時抓不到 Notion 資料：' + LIVE.lastError);
  return login;
}
async function restorePersonalLedger(sess) {
  restoringLedger = sess;
  trackPersonalActivity(sess.lastInput);
  U.login.busy = true;
  LIVE.token = sess.token;
  try {
    const fresh = await liveFetch('/auth/me');
    if (restoringLedger !== sess || U.user || LIVE.token !== sess.token || expireIdlePersonal()) return;
    if (!ledgerPersonal(fresh?.user) || fresh.user.id !== sess.user.id || !ledgerAllowed(fresh.user) ||
        typeof fresh.mustChange !== 'boolean' || ledgerTabChanged()) throw new Error('shop_only');
    restoringLedger = null;
    await liveStart({ user: fresh.user, token: sess.token, mustChange: fresh.mustChange }, sess);
  } catch (e) {
    if (restoringLedger !== sess) return;
    liveSignOut();
    U.login.error = e.message === 'shop_only' ? onsiteDenied : '無法確認女僕帳號，請重新登入。';
  } finally {
    if (!restoringLedger && !U.user) U.login.busy = false;
    render();
  }
}
function liveBoot() {
  resetData(U.dataset);
  const shared = lsJSON(LIVE_KEY.session);
  const tab = tabSession();
  const currentTab = !shared && tab?.tab && tab.tab === lsGet(personalTabKey);
  // 個人登入永遠不從跨頁儲存還原。關閉後重開、複製、歷史導覽或逾時均清除本頁個人資料。
  const resume = currentTab && isPageReload() && validPersonalActivity(tab.lastInput) &&
    typeof tab.token === 'string' && !!tab.token && !tab.token.startsWith('rs1_') &&
    ledgerAllowed(tab.user) && ledgerPersonal(tab.user);
  const sess = shared || (resume ? tab : null);
  if (tab && !resume) {
    releaseLedgerQueue(tab.user);
    tabSession(null);
    clearPersonalKeys(tab.user);
    if (!shared && !ledgerAllowed(tab.user)) U.login.error = onsiteDenied;
  }
  lsSet(LIVE_QUICK_KEY, JSON.stringify(liveQuickList()));
  clearPersonalKeys(sess?.user);
  if (resume) {
    liveApply({});
    void restorePersonalLedger(sess);
  } else if (typeof shared?.token === 'string' && shared.token && shared.user?.role === 'shopManager' && ledgerAllowed(shared.user) &&
      (shared.user.id === 'review:staff') === String(shared.token).startsWith('rs1_')) {
    lsSet(personalTabKey, null);
    LIVE.token = sess.token;
    LIVE.mustChange = sess.mustChange === true;
    loadLedgerQueue(sess.user, true);
    if (!liveRestore(sess.user.id)) { liveApply({}); SB().awaitingSnapshot = true; }
    signIn(sess.user);
    savedShopToken = sess.token;
    const login = U.user;
    // 先顯示已綁定此店鋪的快取。身分核對在背景做，通過前禁止向後端補送。
    shopVerification = { token: sess.token, login };
    verifyRestoredShop().then(async ok => {
      if (!ok || login !== U.user || LIVE.mustChange) return;
      await liveFlush();
      if (login === U.user) liveRefresh(false);
    });
  } else {
    releaseLedgerQueue(sess?.user);
    tabSession(null);
    if (sess || lsGet(LIVE_KEY.session)) {
      lsSet(LIVE_KEY.session, null); lsSet(LIVE_KEY.data, null);
      U.login.error = onsiteDenied;
    }
    if (lsGet(PUSH_TOKEN_KEY)) pushDeactivate();
    liveApply({});
  }
  // 2026-12-12：登入頁不再顯示後端／Notion 組別標籤（Yume 裁示），原本只為該標籤抓後端組別的請求已一併移除
  setInterval(liveFlush, 15000);
  setInterval(liveStatus, 60000);
  // 每 5 分鐘自動拿最新的價格、商品（有開著的視窗就不換，等下次）
  setInterval(() => { if (U.user && !U.sheet && !U.confirm && !U.cart.length) liveRefresh(false); }, 5 * 60000);
  // 2026-12-13（Yume 核准）：營業時間（台北 13:00–22:00）每 60 秒再自動更新一次，讓在班名單（報到／下班）不用重開畫面就跟上。
  // 安全邊界比照上面每 5 分鐘那支、再多擋一項：有開著的視窗、確認框、購物車有東西、或正在欄位裡打字時，這次跳過、下分鐘再試；營業時間外不跑。
  setInterval(() => {
    if (!U.user || U.sheet || U.confirm || U.cart.length || document.activeElement?.dataset?.bind) return;
    const tp = new Date(nowMs() + 8 * 3600 * 1000); // 台北＝UTC+8、無夏令時間
    const mins = tp.getUTCHours() * 60 + tp.getUTCMinutes();
    if (mins >= 13 * 60 && mins < 22 * 60) liveRefresh(false);
  }, 60000);
  // 2026-11-12：客人 App 選完方案會自動安排座位 → 店鋪管理開著座位圖時每 20 秒更新一次，客人入座很快就出現
  setInterval(() => { if (!document.hidden && (U.user?.role === 'shopManager' || isMaidUser()) && seatMapOpen() && !U.sheet && !U.confirm && !U.cart.length) liveRefresh(false); }, 20000);
  window.addEventListener('online', liveFlush);
  window.addEventListener('online', sendProductOrder);
  // 待辦輪詢（2026-12-08 比照原生端 build 35 每 5 秒；2026-12-11 D1 用量修復：改每 20 秒）：
  // 只在前景、且對應頁面開著時打（document.hidden 檢查原本就有）
  setInterval(() => {
    if (document.hidden || !U.user || !LIVE.token || LIVE.mustChange) return;
    if ((U.user.role === 'shopManager' || U.user.role === 'maidManager') && seatMapOpen()) loadShopTodos();
    if (isMaidUser() && seatMapOpen()) { loadStoreTodoCount(); loadSeatRedeems(); }
    if (isMaidUser() && LIVE.link !== false && currentSectionName() === 'mHome') liveMaidLoad();
    else if (U.user.maidAccount && !isReviewStaff() && LIVE.link !== false) probeTodoVersion(true);
  }, 20000);
  // 待辦探針（2026-12-11 探針版即時化）：每 3 秒問版本號，有變才重抓（見 probeTodoVersion）
  setInterval(() => { probeTodoVersion(); }, 3000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || !U.user || !LIVE.token || LIVE.mustChange) return;
    if ((U.user.role === 'shopManager' || U.user.role === 'maidManager') && seatMapOpen()) loadShopTodos();
    if (isMaidUser() && seatMapOpen()) { loadStoreTodoCount(); loadSeatRedeems(); }
    if (isMaidUser() && LIVE.link !== false && currentSectionName() === 'mHome') liveMaidLoad();
    else if (U.user.maidAccount && !isReviewStaff() && LIVE.link !== false) probeTodoVersion(true);
  });
}

// ================= Android 推播註冊（2026-12-09，Capacitor 包專用；iOS 走原生 PushCoordinator 不經這裡） =================
// 只在 Capacitor 的 Android 包裡啟用：Capacitor 不存在、平台不是 android、或 PushNotifications 插件
// 不在（純網頁開啟）就整段跳過，網頁版行為完全不受影響。時機比照 iOS activateForMaid：登入成功
// （liveStart）、啟動還原登入（liveBoot）、回到前景（visibilitychange）各呼叫一次 pushActivate()；
// 只對女僕個人帳號註冊（後端推播本來就只推女僕帳號）；授權已被拒絕就不再重複問。
// 拿到 FCM token 後走既有 POST /auth/device-token 回報（platform=android，後端冪等 upsert）；
// 只有同一次登入已回報的 token 才略過，冷啟動或換人時都要重新綁定。
// 點通知（背景／鎖屏／冷啟動）比照 iOS：進女僕待辦頁（mHome）。登出先請後端失效這台再清登入。
const PUSH_TOKEN_KEY = 'yv-push-token';
// 原生註冊前持久記號。上次中斷時保留登入功能，只讓本人從「更多」重試。
const PUSH_REG_INFLIGHT_KEY = 'pushRegInFlight';
let pushRegBlocked = !!lsGet(PUSH_REG_INFLIGHT_KEY);
let pushListenersReady = false;
let pushWantsRegistration = false;
let pushReportedUser = null;
let pushAttempt = null, pushStateOwner = null, pushState = 'idle';
// 網頁只保留頁內待辦音效與震動，即使頁面有原生橋接也不註冊裝置。
const canRegisterPush = () => false;
const canHearMaidTodos = () => !!LIVE?.token && !LIVE.mustChange && !isReviewStaff()
  && !LIVE.token.startsWith('rs1_') && isMaidUser() && U.user?.maidAccount === true;
const pushRegNeedsRetry = () => pushRegBlocked || (pushStateOwner === U.user && ['failed', 'denied'].includes(pushState));
function setPushState(status) {
  pushStateOwner = U.user;
  pushState = status;
  if (currentSectionName() === 'more' && !U.sheet && !U.confirm) render();
}
function pushRegistrationCard() {
  if (!pushPlugin()) {
    const message = IN_APP ? '此裝置未提供系統推播，目前僅支援頁內提醒。' :
      '一般瀏覽器僅支援頁內提醒。關閉網頁後不會收到系統推播。';
    return card(`<div class="cap soft" id="push-browser-note">${message}</div>`);
  }
  if (!canRegisterPush()) return '';
  const state = pushRegBlocked ? 'blocked' : pushStateOwner === U.user ? pushState : 'idle';
  const message = {
    idle: '尚未註冊', registering: '正在註冊…', ready: '已完成註冊',
    blocked: '上次註冊推播時 App 曾中斷，已暫停自動註冊。可手動重新註冊。',
    denied: '系統未授權。請先在裝置設定允許通知，再重新註冊。',
    failed: '推播註冊未完成，請檢查網路和裝置後重試。'
  }[state];
  const retry = pushRegNeedsRetry() ? `<button class="cbtn ghost" id="push-reg-retry"${act('pushRegRetry')}>重新註冊</button>` : '';
  return card(`<div class="row g8"><span class="grow"><b>推播註冊狀態</b><span id="push-reg-state" role="status" class="cap soft" style="display:block">${message}</span></span>${retry}</div>`);
}
const pushPlugin = () => {
  try {
    const cap = window.Capacitor;
    if (!cap || typeof cap.getPlatform !== 'function' || cap.getPlatform() !== 'android') return null;
    return (cap.Plugins && cap.Plugins.PushNotifications) || null;
  } catch (e) { return null; }
};
function currentPushAttempt(attempt) {
  return !!attempt && attempt === pushAttempt && attempt.login === U.user && pushWantsRegistration && canRegisterPush();
}
function endPushAttempt(attempt, status) {
  if (!currentPushAttempt(attempt)) return;
  clearTimeout(attempt.timeout);
  pushAttempt = null;
  lsSet(PUSH_REG_INFLIGHT_KEY, null);
  setPushState(status);
}
function pushEnsureListeners() {
  const pn = pushPlugin();
  if (!pn || pushListenersReady) return;
  pushListenersReady = true;
  pn.addListener('registration', async t => {
    // 只接受本次登入的原生回覆。已註冊裝置發生 token 更新時也要重新綁定。
    if (!pushWantsRegistration || !canRegisterPush() || pushRegBlocked) return;
    if (!pushAttempt && pushReportedUser === U.user) pushAttempt = { login: U.user, native: true };
    const attempt = pushAttempt;
    if (!currentPushAttempt(attempt) || !attempt.native) return;
    attempt.native = false;
    lsSet(PUSH_REG_INFLIGHT_KEY, null);
    const token = String(t?.value || '').trim();
    if (!token) return endPushAttempt(attempt, 'failed');
    if (pushReportedUser === U.user && lsGet(PUSH_TOKEN_KEY) === token) return endPushAttempt(attempt, 'ready');
    lsSet(PUSH_TOKEN_KEY, token);
    try {
      const result = await liveFetch('/auth/device-token', { platform: 'android', token });
      if (!currentPushAttempt(attempt)) return;
      if (result?.ok !== true) throw new Error();
      pushReportedUser = U.user;
      endPushAttempt(attempt, 'ready');
    } catch {
      if (!currentPushAttempt(attempt)) return;
      pushReportedUser = null;
      endPushAttempt(attempt, 'failed');
    }
  });
  pn.addListener('registrationError', () => {
    if (pushAttempt?.native) endPushAttempt(pushAttempt, 'failed');
  });
  pn.addListener('pushNotificationActionPerformed', () => {
    if (canRegisterPush()) { goSection('mHome'); render(); }
  });
}
async function pushActivate() {
  const pn = pushPlugin();
  if (!pn) return;
  if (!canRegisterPush()) {
    if (pushWantsRegistration || lsGet(PUSH_TOKEN_KEY) || isReviewStaff() || LIVE?.token?.startsWith('rs1_')) pushDeactivate();
    return;
  }
  if (pushAttempt && pushAttempt.login !== U.user) {
    clearTimeout(pushAttempt.timeout);
    pushAttempt = null;
  }
  pushWantsRegistration = true;
  if (pushAttempt) return;
  const attempt = pushAttempt = { login: U.user };
  try {
    pushEnsureListeners();
    if (pushRegBlocked) { pushAttempt = null; return; }
    setPushState('registering');
    let perm = await pn.checkPermissions();
    if (!currentPushAttempt(attempt)) return;
    if (perm.receive !== 'denied' && perm.receive !== 'granted') perm = await pn.requestPermissions();
    if (!currentPushAttempt(attempt)) return;
    if (perm.receive !== 'granted') return endPushAttempt(attempt, 'denied');
    lsSet(PUSH_REG_INFLIGHT_KEY, '1');
    if (!lsGet(PUSH_REG_INFLIGHT_KEY)) return endPushAttempt(attempt, 'failed');
    attempt.native = true;
    attempt.timeout = setTimeout(() => endPushAttempt(attempt, 'failed'), 30000);
    await pn.register(); // Promise 結束不代表註冊完成，等待原生事件及後端受理。
  } catch { endPushAttempt(attempt, 'failed'); }
}
function pushDeactivate() {
  const requested = pushWantsRegistration;
  if (pushAttempt) {
    clearTimeout(pushAttempt.timeout);
    pushAttempt = null;
    lsSet(PUSH_REG_INFLIGHT_KEY, null);
  }
  pushStateOwner = null;
  pushWantsRegistration = false;
  const token = lsGet(PUSH_TOKEN_KEY);
  if (token && canRegisterPush()) liveFetch('/auth/device-token/remove', { token }).catch(() => {});
  pushReportedUser = null;
  lsSet(PUSH_TOKEN_KEY, null);
  const pn = pushPlugin();
  if (!pn) return;
  if ((token || requested) && pn.unregister) pn.unregister().catch(() => {}); // 也涵蓋還在等裝置回覆的登記
  if (pn.removeAllDeliveredNotifications) pn.removeAllDeliveredNotifications().catch(() => {});
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) pushActivate(); // 回到前景補註冊（比照 iOS 回前景補呼叫 activateForMaid）
});

// 畫面資料 → 寫入（欄位名稱照 Notion，跟 toNotion() 一樣）
function liveSaleOp(s) {
  return {
    kind: 'sale', opId: 'op-' + s.id,
    sale: { '交易編號': s.id, '記帳日期': s.day, '交易時間': isoTime(s.at), '幣別': s.currency, '匯率': s.rate, '折扣': s.discount || 0,
      '收款方式': recordedSalePayment(s), '狀態': s.status === 'paid' ? '已收' : '待收', '歸屬': s.scope === 'personal' ? '個人' : '公司',
      '賒帳客人': s.debtor, '粉絲ID': s.memberID, '收款登記時間': isoTime(s.settledAt), '備註': trimOrNull(s.summary) },
    lines: s.lines.map(l => ({ '品名': l.name, '商品ID': l.productID, '成交單價': l.unitPrice, '數量': l.quantity })),
    movements: SB().movements.filter(m => m.reason === `銷售・${s.id}`).map(m => ({ '異動ID': m.id, '時間': isoTime(m.at), '商品ID': m.productID,
      '商品名稱': m.productName, '類型': m.kind, '數量': m.quantity, '原因': trimOrNull(m.reason) })),
    member: s.memberID ? { '粉絲ID': s.memberID } : null
  };
}
const liveOpID = tag => `op-${tag}-${nowMs().toString(36)}${rid()}`;

// 第二批：Coser 的作品・角色、商品、補貨盤點、會員、會員卡。每個操作前後比一次，改了什麼就送什麼
const liveThemeRow = t => ({ '名稱': themeName(t), '作品': trimOrNull(t.work), '角色': trimOrNull(t.character), '底色': t.tintHex });
function liveProductRow(p) {
  const row = { '名稱': p.name, '類型': KIND[p.kind].label };
  for (const c of CURRENCIES) row[CUR_PRICE_COL[c]] = priceIn(p, c);
  // 2026-11-20：有大項目才送「大項目」（照 iOS BackendWrites；沒有大項目的舊商品不送這欄）
  if (trimOrNull(p.category || '')) row['大項目'] = p.category.trim();
  return Object.assign(row, { '電子檔': !!p.digital, '停售': !!p.discontinued, '價格說明': trimOrNull(p.note) });
}
const liveMemberRow = m => ({ '暱稱': trimOrNull(m.nickname), '等級': m.level || '尚未分級', '備註': m.note ?? null });
// 只重算本機結餘與後續異動的回退起點，絕不改待送的盤點數、基準或版本。
function replayLocalStock(index, prior) {
  const book = SB(), pid = book.movements[index].productID, p = productByID(pid);
  let qty = prior ?? null;
  for (const m of book.movements.slice(index + 1)) {
    if (m.productID !== pid) continue;
    if (m.pendingStock) m.pendingStock.prior = qty;
    if (m.kind === '銷售') m.stockBefore = qty;
    if (m.kind === '盤點') qty = m.quantity;
    else if (qty != null) qty += m.quantity;
    if (qty != null && (!Number.isSafeInteger(qty) || qty < 0)) qty = null;
  }
  if (p) { p.stock = qty; delete p._stockVersion; }
}
// 只撤自己暫記且已退件的異動，保留同商品後續已受理的變動與盤點。
function liveRejectStock(op) {
  const book = SB(), pid = op['商品ID'];
  const i = book.movements.findIndex(m => m.pendingStock?.opId === op.opId && m.byAccount === op.by &&
    m.id === op.movement?.['異動ID'] && m.productID === pid);
  if (i < 0) return;
  replayLocalStock(i, book.movements[i].pendingStock.prior);
  book.movements.splice(i, 1);
}
function liveCapture() {
  const u = U.user, cid = u.coserID;
  return {
    user: u.id, gen: LIVE.gen,
    themes: new Map(SB().themes.filter(t => t.coserID === cid).map(t => [t.id, JSON.stringify(liveThemeRow(t))])),
    products: new Map(SB().products.filter(p => coserOfProduct(p) === cid).map(p => [p.id, JSON.stringify([liveProductRow(p), p.themeID])])),
    stockBefore: new Map(SB().products.map(p => [p.id, p.stock ?? null])),
    productVersions: new Map(SB().products.map(p => [p.id, p._productVersion])),
    stockVersions: new Map(SB().products.map(p => [p.id, p._stockVersion])),
    moves: new Set(SB().movements.map(m => m.id)),
    members: new Map(SB().members.filter(m => m.coserID === cid).map(m => [m.id, JSON.stringify(liveMemberRow(m))])),
    card: isMemberCardOn(cid)
  };
}
function liveSyncDiff(b) {
  const u = U.user;
  if (!LIVE?.token || !u || u.id !== b.user || LIVE.gen !== b.gen) return; // 登出、換人、剛換成 Notion 資料：不算
  const a = liveCapture(), ops = [];
  for (const [id, j] of a.themes) if (b.themes.get(id) !== j) ops.push({ kind: 'row', opId: liveOpID('t'), db: 'series', key: id, fields: liveThemeRow(themeByID(id)) });
  const edits = new Map();
  for (const [id, j] of a.products) if (b.products.get(id) !== j) {
    const [fields, theme] = JSON.parse(j);
    const [prior, oldTheme] = b.products.has(id) ? JSON.parse(b.products.get(id)) : [{}, null];
    const edit = { fields: Object.fromEntries(Object.entries(fields).filter(([k, v]) => prior[k] !== v)) };
    if (theme !== oldTheme) edit.relations = { '作品・角色': [theme] };
    if (b.products.has(id)) {
      if (!Object.keys(edit.fields).length && !edit.relations) continue;
      edit.expectedProductVersion = b.productVersions.get(id) || '';
      // 本機寫入待送失敗也不可出售暫改價，重讀後才恢復。
      if (hasPrices(edit.fields)) productByID(id)._pricePending = true;
      if (SB().movements.some(m => m.productID === id && m.kind === '盤點' && !b.moves.has(m.id))) {
        edits.set(id, edit);
        continue;
      }
    }
    ops.push({ kind: 'row', opId: liveOpID('p'), db: 'products', key: id, ...edit });
  }
  for (const m of SB().movements) if (!b.moves.has(m.id) && (m.kind === '補貨' || m.kind === '盤點') && m.coserID === u.coserID) {
    m.pendingStock = { opId: 'op-mv-' + m.id, prior: b.stockBefore.get(m.productID) ?? null };
    const initial = !b.products.has(m.productID) && ops.find(o => o.db === 'products' && o.key === m.productID);
    const basis = initial ? { initialProductOpId: initial.opId } : { expectedStockVersion: b.stockVersions.get(m.productID) };
    ops.push({ kind: 'stock', opId: m.pendingStock.opId, '商品ID': m.productID, mode: m.kind === '補貨' ? 'add' : 'set', amount: m.quantity,
      ...(m.kind === '盤點' ? { expectedStock: m.pendingStock.prior, productEdit: edits.get(m.productID), ...basis } : {}),
      movement: { '異動ID': m.id, '時間': isoTime(m.at), '商品名稱': m.productName, '原因': trimOrNull(m.reason) } });
  }
  for (const [id, j] of a.members) if (b.members.get(id) !== j) {
    const m = SB().members.find(x => x.id === id);
    ops.push({ kind: 'row', opId: liveOpID('m'), db: 'members', key: m.fanID, fields: liveMemberRow(m) });
  }
  if (a.card !== b.card) ops.push({ kind: 'row', opId: liveOpID('card'), db: 'coserRoster', key: u.coserID, fields: { '會員卡': a.card } });
  for (const id of b.products.keys()) if (!a.products.has(id)) ops.push({ kind: 'row', opId: liveOpID('pd'), db: 'products', key: id, trash: true });
  for (const id of b.themes.keys()) if (!a.themes.has(id)) ops.push({ kind: 'row', opId: liveOpID('td'), db: 'series', key: id, trash: true });
  if (ops.some(o => o.kind === 'stock')) {
    if (!liveEnqueue(ops[0], { batch: ops })) {
      for (const op of ops.reverse()) if (op.kind === 'stock') liveRejectStock({ ...op, by: u.id });
    }
  } else for (const op of ops) liveEnqueue(op);
}

// 第四批（2026-11-13）：場地預約、服裝借用、服裝狀態（Coser）；Coser 名冊（Coser 管理帳號）。操作前後比對，改了什麼就送什麼
const liveVenueRow = b => ({ '預約編號': b.id, '場地': VENUES[b.venue].label, '日期': b.day, '開始': b.startHour, '結束': b.endHour,
  '狀態': b.status === 'booked' ? '已預約' : '已取消', '備註': b.note || null, '取消時間': isoTime(b.cancelledAt) });
function liveLoanRow(l) {
  const c = S.costumes.find(x => x.id === l.costumeID), started = l.lentDay <= today();
  return { '借用單號': l.orderID, '服裝編號': c?.code || l.costumeID, '服裝名稱': c ? (c.series ? `${c.series} - ${c.name}` : c.name) : null,
    '借用CoserID': l.coserID || null, '借用人姓名': l.renter.name, '聯絡方式': l.renter.phone || null, '借用日期': l.lentDay, '約定歸還日期': l.dueDay, '實際歸還日期': isoTime(l.returnedAt),
    '狀態': l.status === 'returned' ? '已歸還' : l.status === 'cancelled' ? '已取消' : (started ? '借出中' : '已登記'), '借用用途': l.details.purpose || null,
    '活動名稱': l.details.event || null, '經手人': l.events[0]?.by || null, '歸還狀況': l.condition ? CONDITION[l.condition].label : null, '狀況說明': l.conditionNote || null };
}
const liveCostumeRow = c => ({ '借用狀態': activeLoan(c.id) ? '借出中' : '可借用', '暫停借用': !!c.suspended, '暫停原因': c.suspendReason || null });
function liveRosterRow(r) {
  const c = COSERS.find(x => x.id === r.id), so = r.socials || [];
  return { 'Cos名': r.cosName || c?.name, 'CoserID': r.id, '短名': c?.shortName || r.cosName, '頭像字': c?.initial || [...(r.cosName || 'C')][0], '頭像色': c?.colorHex || null,
    '登入帳號': r.loginEmail || null, '狀態': r.status || '合作中', '本名': r.realName || null, '方案': r.plan || null, '方案說明': r.planNote || null,
    '簽約日期': r.contractDate || null, '合約到期日': r.contractEndDate || null, 'IG帳號': r.igAccount || null, '簽約時IG粉絲': r.igFollowers ?? null,
    '其他社群帳號': trimOrNull(so.map(x => `${socialName(x)} ${x.handle}`).join('、')), '其他社群粉絲': trimOrNull(so.filter(x => x.followers != null).map(x => `${socialName(x)} ${x.followers}`).join('、')) };
}
function extraCapture() {
  const u = U.user, j = x => JSON.stringify(x), out = { user: u.id, gen: LIVE.gen };
  if (u.role === 'coser') {
    out.venues = new Map(S.venues.filter(b => b.coserID === u.coserID).map(b => [b.id, j(liveVenueRow(b))]));
    out.loans = new Map(S.loans.filter(l => l.coserID === u.coserID || l.events[0]?.by === u.id).map(l => [l.id, j(liveLoanRow(l))]));
  }
  out.costumes = new Map(S.costumes.map(c => [c.id, j(liveCostumeRow(c))]));
  if (u.role === 'company') out.roster = new Map(SB().roster.map(r => [r.id, j({ row: liveRosterRow(r), photos: r.photos.map(x => x.src) })]));
  return out;
}
function extraSyncDiff(b) {
  const u = U.user;
  if (!LIVE?.token || !u || !b || u.id !== b.user || LIVE.gen !== b.gen) return;
  const a = extraCapture(), ops = [];
  for (const [id, row] of a.venues || []) if (b.venues.get(id) !== row) ops.push({ kind: 'row', opId: liveOpID('vb'), db: 'venueBookings', key: id, fields: JSON.parse(row) });
  for (const [id, row] of a.loans || []) if (b.loans.get(id) !== row) {
    const f = JSON.parse(row);
    ops.push({ kind: 'row', opId: liveOpID('loan'), db: 'loans', key: f['借用單號'], fields: f, relations: { '服裝': [f['服裝編號']] } });
  }
  for (const [id, row] of a.costumes) if (b.costumes.get(id) !== row) ops.push({ kind: 'row', opId: liveOpID('cos'), db: 'costumes', key: id, fields: JSON.parse(row) });
  for (const [id, x] of a.roster || []) if (b.roster.get(id) !== x) {
    const was = b.roster.get(id) ? JSON.parse(b.roster.get(id)) : null, now = JSON.parse(x), r = rosterProfile(id);
    const fields = { ...now.row };
    // 合約照片：只有這次有加、刪照片才送（Notion 上直接傳的照片看不到網址，那種情況不送，免得蓋掉）
    if (!was || JSON.stringify(was.photos) !== JSON.stringify(now.photos)) { if (r && (r.photosLoaded || !r.notionPhotos)) fields['合約照片'] = now.photos.filter(src => /^(https:|http:\/\/localhost[:\/])/.test(src)); }
    ops.push({ kind: 'row', opId: liveOpID('roster'), db: 'coserRoster', key: id, fields });
  }
  for (const op of ops) liveEnqueue(op);
}
/** 打開名冊時，從後端拿這位 Coser 的合約照片（網頁上傳的才拿得到；Notion 直接傳的只知道張數） */
async function liveContractPhotos(id) {
  const r = rosterProfile(id); if (!r || r.photosLoaded) return;
  try {
    const list = (await liveFetch(`/media?owner=${encodeURIComponent('contract:' + id)}`)).media || [];
    const known = new Set(r.photos.map(x => x.id));
    for (const m of list) if (!known.has(m.id)) r.photos.push({ id: m.id, page: r.photos.length + 1, src: m.url });
    r.photosLoaded = r.photos.length >= (r.notionPhotos || 0);
    render();
  } catch (e) { /* 拿不到就只顯示張數 */ }
}
// 2026-12-05 定案：App 內不再登記新 Coser、不建立登入帳號、不設定／重設 Coser 密碼——帳號密碼一律由後台直接分配。
/** 照片先傳到後端（D1），回網址 */
async function liveUpload(dataUrl, owner) {
  const r = await liveFetch('/media', { dataUrl, owner });
  return r;
}

// 第三批：店鋪管理（座位紀錄、加購明細、店鋪錢箱——2026-12-05 對帳搬來店家管理）、女僕管理（女僕名冊、店鋪錢箱、座位賒帳登記已收）
const SHOP_LIVE = {
  shopManager: [['座位紀錄', 'seatRecords', '座位紀錄編號'], ['座位加購明細', 'seatAddOns', '明細ID'], ['店鋪會員', 'shopMembers', '會員編號'], ['店鋪每日錢箱', 'shopCashBoxes', '日期文字']],
  maidManager: [['女僕名冊', 'maids', '女僕ID'], ['店鋪每日錢箱', 'shopCashBoxes', '日期文字'], ['座位紀錄', 'seatRecords', '座位紀錄編號']],
};
// 個人帳號只處理這三張店務表，不同步會員建檔或一般 Coser 帳務。
SHOP_LIVE.coser = [['座位紀錄','seatRecords','座位紀錄編號'],['座位加購明細','seatAddOns','明細ID'],['店鋪每日錢箱','shopCashBoxes','日期文字']];
const shopLiveRole = u => u?.role === 'shopManager' || u?.role === 'maidManager' || (ledgerPersonal(u) && maidOf(u)) ? u.role : null;
const SHOP_SETTLE_COLS = ['已收時間', '收回方式'];
function shopLiveRows(role) {
  const all = { ...shopToNotion(), '店鋪會員': shopMembersToNotion() }, out = {};
  for (const [name, , key] of SHOP_LIVE[role]) out[name] = new Map((all[name] || []).map(r => [r[key], r]));
  return out;
}
function shopCapture() {
  const rows = shopLiveRows(U.user.role), tables = {};
  for (const [name, m] of Object.entries(rows)) tables[name] = new Map([...m].map(([k, r]) => [k, JSON.stringify(r)]));
  return { user: U.user.id, gen: LIVE.gen, shop: tables };
}
function shopSyncDiff(b, collectOnly = false) {
  const u = U.user;
  if (!LIVE?.token || !u || u.id !== b.user || LIVE.gen !== b.gen || !b.shop || !shopLiveRole(u)) return;
  const now = shopLiveRows(u.role), ops = [];
  const differs = (x, y) => JSON.stringify(x ?? null) !== JSON.stringify(y ?? null);
  for (const [name, db] of SHOP_LIVE[u.role]) {
    const before = b.shop[name], after = now[name];
    for (const [key, row] of after) {
      const was = before.get(key);
      if (was === JSON.stringify(row)) continue;
      const old = was ? JSON.parse(was) : null;
      let fields = { ...row }, relations;
      if (db === 'seatAddOns') { relations = { '座位紀錄': row['座位紀錄'], '女僕': row['女僕'] }; delete fields['座位紀錄']; delete fields['女僕']; }
      if (db === 'shopCashBoxes') {
        // 2026-12-10 修復（審查 X-02，比照原生 BackendOps.shop 的店鋪錢箱）：只送有變的欄位。這台有舊列就照差異送；
        // 沒有舊列只送有值的欄位——原本整列送出，這台還沒讀到的欄位（例如別的帳號早上登記的起始現金）會被寫成空值蓋掉。
        fields = Object.fromEntries(Object.entries(fields).filter(([c, v]) => old ? differs(old[c], v) : v != null));
        if (!Object.keys(fields).length) continue;
      }
      if (db === 'seatRecords') {
        if (u.role === 'maidManager') {
          // 女僕管理只登記已收：只送有變的已收時間、收回方式（登記已收帳號後端填）
          fields = Object.fromEntries(SHOP_SETTLE_COLS.filter(c => old?.[c] !== row[c]).map(c => [c, row[c]]));
          if (!was || !Object.keys(fields).length) continue;
        } else {
          for (const c of [...SHOP_SETTLE_COLS, '登記已收帳號']) delete fields[c];
          // 2026-12-10 修復（審查 X-02）：原本這一桌只要有任何變動（加購、續座）就送「整列」，狀態寫使用中，
          // 結帳時間、收款方式、載具、會員編號照這台知道的值送（不知道就送空值）。這一桌如果已經在別處結帳或綁了會員
          // （客人自助買單、另一台 iPad、女僕的手機）而這台的畫面還沒更新，這一送就把它改回使用中、清掉收款資料。
          // 現在：同一個狀態下只送「這次真的有變、而且有值」的欄位；新開桌和結帳那一下才送整列（一樣不送空值）。
          // 這幾個畫面沒有任何動作是把座位紀錄的欄位清空，所以空值一律不送。
          const sameState = !!old && old['狀態'] === row['狀態'];
          fields = Object.fromEntries(Object.entries(fields).filter(([c, v]) => v != null && (!sameState || differs(old[c], v))));
          if (!Object.keys(fields).length) continue;
        }
      }
      const expected = db === 'seatRecords' && fields['狀態'] === '已結帳' && u.id !== 'review:staff' && old?.['座位紀錄編號'];
      const opId = db === 'seatAddOns' && !was && /^ADD-[a-zA-Z0-9_-]{1,68}$/.test(key) ? 'addon-' + key : liveOpID(db);
      ops.push({ kind: 'row', opId, db, key, fields, ...(relations ? { relations } : {}),
        ...(db === 'shopCashBoxes' ? { expectedCurrency: 'TWD' } : {}),
        ...(expected ? { expectedSeatRecordId: expected } : {}) });
      if (db === 'seatRecords' && fields['會員編號']) {
        const phone = shopMemberByID(fields['會員編號'])?.phone;
        if (phone) ops[ops.length - 1].memberPhone = phone;
      }
      if (db === 'shopMembers') Object.assign(ops[ops.length - 1],
        old ? { memberAction: 'update', previousMemberPhone: old['電話'] ?? '' } : { memberAction: 'create' });
    }
    if (db === 'seatAddOns') for (const key of before.keys()) if (!after.has(key)) ops.push({ kind: 'row', opId: liveOpID('add-del'), db, key, trash: true });
  }
  if (collectOnly) return ops;
  for (const op of ops) {
    const sh = U.sheet;
    if (sh?.type === 'seatPay' && sh.checkoutPending?.id === op.key && isCheckoutOp(op) && !sh.checkoutOpId) {
      sh.checkoutOpId = op.opId;
    }
    liveEnqueue(op);
  }
}

// 女僕店排班（2026-11-06）：女僕（Coser）、店鋪管理、女僕管理。操作前後比對 scheduleToNotion()，改了什麼就送什麼（跟 BackendOps.schedule 一樣）
/* 2026-12-09：本人可寫欄位拿掉報到時間／下班時間（打卡只能在店家 iPad 用姓名＋生日，後端 /ops 也擋 403） */
const SCHED_SELF_SHIFT = ['狀態', '確認時間', '請假時間', '請假原因'];
const SCHED_SELF_CREDIT = ['事件ID', '女僕ID', '時間', '事件', '分數', '班次ID', '說明', '規則版本'];
function schedCapture() {
  const o = scheduleToNotion(), key = { '排班申請': '申請ID', '女僕班表': '班次ID', '信用分紀錄': '事件ID' }, out = {};
  for (const [name, k] of Object.entries(key)) out[name] = new Map((o[name] || []).map(r => [r[k], r]));
  return out;
}
// 共用裝置的排班只允許自己送出或撤回空閒時段、確認自己的班。
function personalScheduleRow(row, m) {
  return !!m?.id && row?.maidID === m.id && (!LIVE || (!!m.coserID && row.coserID === m.coserID));
}
function personalScheduleOp(op) {
  const u = U.user, m = maidOf(u);
  if (!u?.id || !isMaidUser() || !m || (op?.by != null && op.by !== u.id) ||
      op?.kind !== 'row' || !op.key || typeof op.key !== 'string' || !op.opId) return false;
  const f = op.fields;
  if (op.db === 'maidShifts') {
    const shift = shiftByID(op.key);
    return !op.trash && personalScheduleRow(shift, m) && ['已排班', '已確認出勤'].includes(shift.status) &&
      f?.狀態 === '已確認出勤' && Number.isFinite(Date.parse(f.確認時間)) &&
      Object.keys(f).every(k => ['狀態', '確認時間'].includes(k));
  }
  if (op.db !== 'shiftAvailability') return false;
  const [id, day, period, extra] = op.key.split('|');
  if (id !== m.id || extra !== undefined || !PERIODS.includes(period) ||
      !/^\d{4}-(0[1-9]|1[0-2])-\d{2}$/.test(day) || !monthDays(day.slice(0, 7)).includes(day)) return false;
  if (op.trash === true) return f == null;
  return !op.trash && f?.申請ID === op.key && f.女僕ID === m.id && f.CoserID === m.coserID &&
    f.提交帳號 === u.id && f.日期 === day && f.班別 === period && ['優先希望', '可上班'].includes(f.偏好) &&
    Number.isFinite(Date.parse(f.提交時間)) && Object.keys(f).every(k =>
      ['申請ID', '女僕ID', 'CoserID', '日期', '班別', '偏好', '提交時間', '提交帳號'].includes(k));
}
function schedSyncDiff(b) {
  const u = U.user;
  if (!LIVE?.token || !u || !b?.sched || u.id !== b.user || LIVE.gen !== b.gen) return;
  const isMaid = isMaidUser(); if (!isMaid && !isScheduleManager(u)) return;
  const me = (u.coserID || '').toLowerCase(), a = schedCapture(), was = b.sched, ops = [];
  const pick = (r, cols) => Object.fromEntries(cols.filter(c => c in r).map(c => [c, r[c]]));
  if (isMaid) {
    for (const [k, r] of a['排班申請']) if (r['CoserID'] === me && JSON.stringify(was['排班申請'].get(k)) !== JSON.stringify(r)) ops.push({ kind: 'row', opId: liveOpID('av'), db: 'shiftAvailability', key: k, fields: r });
    for (const [k, r] of was['排班申請']) if (r['CoserID'] === me && !a['排班申請'].has(k)) ops.push({ kind: 'row', opId: liveOpID('avd'), db: 'shiftAvailability', key: k, trash: true });
  }
  for (const [k, r] of a['女僕班表']) {
    const old = was['女僕班表'].get(k);
    if (!old) { if (!isMaid) ops.push({ kind: 'row', opId: liveOpID('sh'), db: 'maidShifts', key: k, fields: r }); continue; }
    if (JSON.stringify(old) === JSON.stringify(r)) continue;
    if (isMaid) { if (r['CoserID'] !== me) continue; const f = Object.fromEntries(SCHED_SELF_SHIFT.filter(c => old[c] !== r[c]).map(c => [c, r[c]])); if (Object.keys(f).length) ops.push({ kind: 'row', opId: liveOpID('sh'), db: 'maidShifts', key: k, fields: f }); }
    else ops.push({ kind: 'row', opId: liveOpID('sh'), db: 'maidShifts', key: k, fields: r });
  }
  if (!isMaid) for (const k of was['女僕班表'].keys()) if (!a['女僕班表'].has(k)) ops.push({ kind: 'row', opId: liveOpID('shd'), db: 'maidShifts', key: k, trash: true });
  for (const [k, r] of a['信用分紀錄']) if (!was['信用分紀錄'].has(k)) ops.push({ kind: 'row', opId: liveOpID('cr'), db: 'creditEvents', key: k, fields: isMaid ? pick(r, SCHED_SELF_CREDIT) : r });
  // 一次提交的多個時段一起入列。入列、補送及 API 送出前各自核對一次。
  if (isMaid && ops.length) return liveEnqueue(ops[0], { batch: ops });
  for (const op of ops) liveEnqueue(op);
}

// 「沒寫進 Notion」是本機 /ops 退件。只開放能從原始欄位認出來的入店登記，避免清掉核帳依據。
function rejectedEntryLabel(o) {
  const f = o?.fields;
  // 店鋪錢箱退件：原本不開放清除，要留著等老闆確認補登；2026-12-28 老闆已核准 12/16・12/17 補登並完成，
  // 比照座位紀錄開放「人工核對後清除本機提示」（只移除這台裝置的提示，不補送、不動正式紀錄）。
  if (o?.db === 'shopCashBoxes') {
    if (!o.by || o.by !== U.user?.id || o.kind !== 'row' || typeof o.opId !== 'string' || !o.opId.trim() ||
        o.trash || o.unfiled || o.priceCheck || o.recheck ||
        (o.cashAudit && o.cashAudit.kind !== 'shopBox') ||
        (o.status != null && ![400, 403, 409].includes(o.status))) return '';
    const day = o.key || o.cashAudit?.key || f?.['日期文字'];
    return day ? '店鋪錢箱 ' + day : '';
  }
  // Coser 每日錢箱、庫存、商品價格與無法辨識的紀錄仍不開放。
  if (!o?.by || o.by !== U.user?.id || o.kind !== 'row' || !o.key || !f || typeof o.opId !== 'string' || !o.opId.trim() ||
      o.trash || o.cashAudit || o.unfiled || o.priceCheck || o.recheck ||
      (o.expectedSeatRecordId && o.db !== 'seatRecords') ||
      (o.status != null && ![400, 403, 409].includes(o.status))) return '';
  if (o.db === 'shopMembers' && o.memberAction === 'create' && f['會員編號'] === o.key) return '會員登記';
  if (o.db !== 'seatRecords') return '';
  const seatName = f['座位'] || o.key;
  // 2026-12-15 老闆：「下一版加按鈕」——舊的座位結帳／離店失敗紀錄（例如載具測試）核對後也要能清掉。
  // 只移除這台裝置的失敗提示，不補送、不改座位或收款資料；正式帳仍以後端為準。
  if (['結帳時間', '收款方式', '已收時間', '收回方式', '結帳帳號', '登記已收帳號'].some(k => f[k] != null)) return '座位結帳 ' + seatName;
  if (f['離店時間'] != null) return '座位離店 ' + seatName;
  if (f['狀態'] === '使用中' && f['座位紀錄編號'] === o.key && f['座位'] && f['入座時間']) return '入座 ' + f['座位'];
  if (f['會員編號'] && Object.keys(f).length === 1) return '座位綁定會員 ' + f['會員編號'];
  return '座位紀錄 ' + seatName;
}
function entryRejectedHTML(rejected) {
  if (!rejected.length || !LIVE.token || LIVE.mustChange) return '';
  const blocked = new Set(LIVE.outbox.filter(r => r.by === U.user.id).map(r => r.opId)), seen = new Set();
  for (const r of rejected) {
    if (seen.has(r.opId)) blocked.add(r.opId);
    seen.add(r.opId);
  }
  return rejected.map(o => {
    const label = rejectedEntryLabel(o);
    if (!label || blocked.has(o.opId)) return '';
    const at = o.rejectedAt ?? o.at;
    const when = Number.isFinite(at) ? dayKey(new Date(at)) + ' ' + clockText(at) : '';
    return `<span style="display:block;margin-top:6px;border-top:1px solid currentColor;padding-top:6px">
      <b>${esc([label, when, o.key].filter(Boolean).join('・'))}</b>
      <span style="display:block">${esc(o.opId)}・${esc(o.message)}</span>
      <button type="button" class="cbtn ghost"${act('reviewEntryRejected', o.opId, o.by)}>已核對，清除此筆</button></span>`;
  }).join('');
}
function reviewEntryRejected(opId, by) {
  const owner = U.user, token = LIVE?.token;
  if (!token || LIVE.mustChange || !by || by !== owner?.id || U.confirm) return;
  const matches = r => r.by === by && r.opId === opId;
  const rows = LIVE.rejected.filter(matches), o = rows[0], label = rejectedEntryLabel(o);
  if (!label || rows.length !== 1 || LIVE.outbox.some(matches)) return;
  const original = JSON.stringify(o);
  const askBody = o.db === 'shopCashBoxes'
    ? `${label}・${o.key}・${opId}。只移除這台裝置的失敗提示，不補送，也不更動錢箱紀錄。請先確認 Notion「店鋪每日錢箱」裡這天的紀錄正確、已補登完成。`
    : `${label}・${o.key}・${opId}。只移除這台裝置的失敗提示，不補送，也不更動座位、收款或會員資料。請先確認後端的座位紀錄是正確的。`;
  ask('已人工核對這筆登記嗎？', askBody, [{
    label: '確認清除', danger: true, run: () => {
      if (owner !== U.user || token !== LIVE.token || LIVE.mustChange) return;
      try {
        // Web 啟動時可能隱藏同號的待送副本。若直接清退件，下次開啟將重新送出，因此也必須核對磁碟。
        const pending = JSON.parse(localStorage.getItem(LIVE_KEY.outbox) ?? '[]');
        const saved = JSON.parse(localStorage.getItem(LIVE_KEY.rejected));
        if (!Array.isArray(pending) || pending.some(matches) || LIVE.outbox.some(matches) ||
            LIVE.rejected.filter(matches).length !== 1 || !LIVE.rejected.includes(o) || JSON.stringify(o) !== original ||
            !rejectedEntryLabel(o) || !Array.isArray(saved) || JSON.stringify(saved.filter(r => r?.by === by)) !== JSON.stringify(LIVE.rejected)) {
          show('failure', '本機紀錄有變動或仍有待送副本，請重新核對。'); return;
        }
        const next = LIVE.rejected.filter(r => r !== o);
        if (!persistRows(LIVE_KEY.rejected, next)) throw Error();
        LIVE.rejected = next;
        show('success', '已清除這筆本機失敗提示。');
      } catch { show('failure', '無法確認本機儲存，請保留這筆紀錄並檢查裝置。'); }
    }
  }], '取消');
}

function liveBar() {
  if (!LIVE || !U.user) return '';
  const mine = liveMine().length, sync = LIVE.serverSync, isCo = U.user.role === 'company';
  let tone = 'ok', ic = 'circle-check', text;
  const rejected = LIVE.rejected.filter(o => o.by && o.by === U.user.id);
  if (ledgerPersonal(U.user)) {
    const notes = personalOrderNotes();
    if (rejected.length) notes.push(`${rejected.length} 筆資料未受理，請重新整理後核對。`);
    const review = maidLedgerReady() ? rejected.filter(maidCashRow).map(op =>
      `<button class="link"${act('maidReviewRejected', op.opId)}>核對退件 ${esc(op.key)}</button>`).join('') : '';
    for (const op of [...rejected, ...liveMine()]) {
      if (isCheckoutOp(op) || op.cashAudit?.kind === 'shopBox')
        notes.push(`${op.key}／${op.opId}／${op.fields?.合計 ?? op.cashAudit?.amount} 元。請先核帳，勿重複收款。`);
    }
    if (!maidLedgerReady() && !LIVE.mustChange) notes.push(ledgerQueue?.opening ? '正在核對本機帳務…' : maidLedgerWarning);
    if (mine) notes.push(maidLedgerHeld() ? `${mine} 筆待送，核對後才重送原單。` :
      ledgerQueue?.vault?.pending ? '正在儲存待送，請稍候。' : `${mine} 筆資料待送，限本人在這台裝置上續送。`);
    const resume = maidLedgerReady() && maidLedgerHeld() && myMaid()
      ? `<button class="link"${act('maidResumeQueue')}>核對並重送</button>` : '';
    if (LIVE.lastError) notes.push('暫時無法同步，請檢查網路再試。');
    return notes.length ? `<div class="live-bar live-warn" id="live-bar" role="status"><span class="grow" style="max-height:24vh;overflow:auto;overflow-wrap:anywhere">${esc(notes.join(' '))}${review}</span>${resume}<button class="link" id="live-refresh"${act('liveRefreshNow')}${LIVE.refreshing ? ' disabled' : ''}>重新整理</button></div>` : '';
  }
  if (rejected.length) {
    tone = 'bad'; ic = 'circle-x';
    const receipts = rejected.filter(o => isCheckoutOp(o) || o.cashAudit || o.kind === 'settle' || o.fields?.['已收時間']).map(o => {
      if (o.cashAudit || o.kind === 'settle' || o.fields?.['已收時間']) {
        return [o['交易編號'] || o.key || o.cashAudit?.key, o.opId, o['收款方式'] || o.fields?.['收回方式'],
          o.cashAudit?.amount == null ? '' : o.cashAudit.amount + ' 元', o.message].filter(Boolean).join('／');
      }
      const fields = o.fields || o.sale || {};
      const total = o.sale ? (o.lines || []).reduce((n, l) => n + Number(l['成交單價']) * Number(l['數量']), 0) - (o.sale['折扣'] || 0) : fields['合計'];
      const cash = o.sale && o.tender ? `，實收 ${o.tender.received}，找零 ${o.tender.change}` : '';
      return `${o.key || fields['交易編號']}／${o.opId} ${fields['收款方式'] || ''} ${fields['幣別'] || ''}${total} 元${cash}，${o.message}${o.due == null || o.message?.includes('應收') ? '' : '，應收 ' + o.due + ' 元'}`;
    });
    const refused = rejected.filter(o => o.kind !== 'stockIntent');
    text = receipts.length ? `${refused.length} 筆未受理待處理，已收款請核對，勿重複收款。${receipts.join('；')}`
      : refused.length ? `${refused.length} 筆沒寫進 Notion（${refused[refused.length - 1].message}），請核對。` : '';
    const intents = rejected.filter(o => o.kind === 'stockIntent').map(o =>
      `${o.message}。${o.day} ${o.opId}／原庫存號 ${o.restocks.map(r => r.opId).join('、')}，${o.method} ${o.currency} 應收 ${o.tender.due}，實收欄 ${o.tender.received}，找零 ${o.tender.change}。勿重複收款。`);
    if (intents.length) text = [text, ...intents].filter(Boolean).join('；');
    const addons = rejected.filter(o => o.db === 'seatAddOns').map(o => {
      const f = o.fields || {}, record = o.relations?.['座位紀錄']?.[0] || '桌次未記';
      const item = o.trash ? '刪除未受理' : ((f['明細'] || f['品項'] || '加購') + ' 每份 ' + (f['單價'] ?? '?') + ' 元，送出數量 ' + (f['數量'] ?? '?'));
      return [record, item, f['加購時間'], o.key, o.opId].filter(Boolean).join('／');
    });
    if (addons.length) text += ' 加購未受理，請人工核對服務與收款，勿直接補送。' + addons.join('；');
    if (rejected.some(o => o.unfiled)) text += '（退件專檔尚未存妥）';
  }
  else if (mine) { tone = LIVE.lastError ? 'warn' : 'info'; ic = LIVE.lastError ? 'triangle-alert' : 'arrow-up-right';
    text = LIVE.lastError ? `${mine} 筆還沒上傳：${LIVE.lastError} 資料先存在這台，連上網路會自動補送。` : `上傳中…（${mine} 筆）`; }
  else if (LIVE.lastError) { tone = 'warn'; ic = 'triangle-alert'; text = `暫時抓不到最新資料：${LIVE.lastError}`; }
  else if (sync?.failed && isCo) { tone = 'bad'; ic = 'circle-x'; text = `有 ${sync.failed} 筆寫不進 Notion：${sync.lastError || '原因不明'}`; }
  else if (sync?.pending) { tone = 'info'; ic = 'history'; text = `已送到後端，正在寫進 Notion（${sync.pending} 筆）`; }
  else {
    const held = lsJSON(moneyReceiptKey(U.user.id));
    const ids = Array.isArray(held) && held.filter(o => o?.by === U.user.id && o.kind === 'settle').map(o => o['交易編號']);
    if (!ids?.length) return '';
    tone = 'warn'; ic = 'triangle-alert'; text = '收款回條待核對，勿重複收款。' + ids.join('、');
  }
  const retry = sync?.failed && isCo && !mine ? `<button class="link" id="live-retry"${act('liveRetry')}>重試</button>` : '';
  const entries = entryRejectedHTML(rejected);
  return `<div class="live-bar live-${tone}" id="live-bar" role="status">${icon(ic, 16, 2.4)}<span class="grow"${entries || rejected.some(o => o.db === 'seatAddOns' || o.kind === 'stockIntent') ? ' style="max-height:24vh;overflow:auto;overflow-wrap:anywhere"' : ''}>${esc(text)}${entries}</span>${retry}<button class="link" id="live-refresh"${act('liveRefreshNow')}${LIVE.refreshing ? ' disabled' : ''}>${LIVE.refreshing ? '更新中…' : '重新整理'}</button></div>`;
}

const A = {
  printDone, storageChoose, storagePhoto, storageLostSubmit, storageScan,
  storagePrintRetry() {
    const f = storageAction('print');
    if (f?.retry) void storageWrite(f, { chekiItemId: f.row.id });
  },
  storageRefresh() { if (!storageFlow) void loadStorage(); },
  storageTab(tab) {
    if (storageOnPage() && storageList?.data && ['prints', 'lost', 'letters'].includes(tab)) storageList.tab = tab;
  },
  storageDeposit(letterId) {
    if (!storageOnPage() || !storageSame(storageList) || storageList.tab !== 'letters' || !storageList.data?.available) return;
    const r = storageList.data.readyLetters.find(l => l.letterId === letterId);
    if (storageLetterPaid(r)) storageOpen('letter', r);
  },
  storageDepositSubmit() {
    const f = storageAction('letter');
    if (f) void storageWrite(f, { letterId: f.row.letterId });
  },
  storageFindLetters() {
    if (storageOnPage() && storageSame(storageList) && storageList.tab === 'letters') storageOpen('letterPickup', null);
  },
  storageCollectLetter(id) {
    const r = storageRow('letters', id);
    if (storageLetterPaid(r)) storageOpen('letterPickup', r);
  },
  storageSelectLetter(id) {
    const f = storageAction('letterPickup');
    if (f?.memberQR && !f.selected) f.selected = f.matches?.find(m => m.id === id);
  },
  storageGiveLetter() {
    const f = storageAction('letterPickup');
    if (f?.memberQR && f.selected) void storageWrite(f, { id: f.selected.id, qr: f.memberQR });
  },
  storageAdd() {
    if (storageOnPage() && storageList?.tab === 'lost' && storageList.data?.available) storageOpen('lost');
  },
  storageRemove() { const f = storageAction('lost'); if (f && !f.retry) storageRelease(f); },
  storagePickup(id) {
    const r = storageRow('prints', id);
    if (storageReady(r)) storageOpen('pickup', r);
  },
  storageReturn(id) { const r = storageRow('lost', id); if (r) storageOpen('return', r); },
  storageReturnSubmit() {
    const f = storageAction('return'); if (!f) return;
    const note = f.sheet.note.trim();
    if (note.length > 500) { f.error = '備註最多 500 字。'; return; }
    void storageWrite(f, { id: f.row.id, note });
  },
  photoPick,
  photoView(id, revision) { void photoRequest('view', id, revision); },
  photoSend(id, revision) { void photoRequest('send', id, revision); },
  noop() { return 'skip'; },
  closeSheet() { if (U.sheet?.cancelBusy === 'submit') return; if (storageFlow?.busy || U.sheet?.shop?.busy || U.sheet?.shopCancel || (U.sheet?.type === 'seatPay' && U.sheet.busy)) return; stopSeatRedeemScan(); stopSeatMemberScan(); stopSeatCarrierScan(); stopTopupScan(); U.rateFlowDay = null; U.sheet = null; },
  // 店鋪座位（2026-11-02）
  seatCancelOpen,
  seatCancelSubmit,
  seatCancelBack() {
    const sh = U.sheet;
    if (sh?.type !== 'seat' || sh.step !== 'seatCancel' || sh.cancelBusy) return;
    if (seatSession(sh.id)?.id !== sh.recordID) { U.sheet = null; return; }
    Object.assign(sh, { step: 'menu', cancelBill: null, cancelError: '', cancelPin: '' });
  },
  tapSeat(id) {
    if (seatOpening(id)) { show('info', `${id} 開桌中，馬上就好。`); return; }
    if (seatSession(id)) {
      U.sheet = { type: 'seat', id, recordID: seatSession(id).id, step: 'menu', pay: null };
      refreshSeatAddonTodos(seatSession(id));
      return;
    }
    // 已結帳、還沒離店（2026-12-04）：點了問要不要離店清除（也可以直接拖到門口）
    const lv = seatLeaving(id);
    if (lv && U.user?.role === 'maidManager') { ask(`${id} 已結帳`, SEAT_CANCEL_PAID + '。到期後請點黑板清除。', [], '知道了'); return; }
    if (lv) { ask(`${id} 已結帳（${money(lv.total)}）`, (canCancelSeat() ? SEAT_CANCEL_PAID + '。' : '') + '離店後把這個座位從座位圖清掉，也可以直接拖到門口。', [{ label: '離店（從座位圖清除）', run: () => perform(() => seatLeave(id, U.user), '已離店') }], '取消'); return; }
    U.sheet = { type: 'seatOpen', id, member: '', memberPick: null, plan: '200', redeemCode: '', error: null };
  },
  // 2026-11-11：開桌（90 分鐘）＋客人的會員（選填）
  seatOpenMemberPick(id) { U.sheet.memberPick = id; },
  seatPlanPick(id) { U.sheet.plan = id; },
  async seatDoOpen() {
    const sh = U.sheet;
    if (sh?.type !== 'seatOpen' || sh.busy) return;
    const look = seatMemberLookup(sh.member, sh.memberPick);
    if (LIVE && !isReviewStaff()) {
      if (!LIVE.token || LIVE.mustChange) { show('failure', '請先登入。'); return; }
      const login = U.user, plan = sh.plan || '200', code = (sh.redeemCode || '').trim();
      if (!code && !['none', 'ok'].includes(look.st)) return;
      const binding = code ? { redeemCode: code } :
        look.id ? { memberCode: look.id, memberPhone: shopMemberByID(look.id)?.phone } : {};
      stopSeatMemberScan();
      await seatFastOpen(sh, { seatId: sh.id, plan, ...binding, submissionId: `shop-seat-${nowMs().toString(36)}${rid()}` },
        r => r.seat.plan === plan && (code ? !!r.redeemed && !!r.memberCode : !look.id || r.memberCode === look.id));
      return;
    }
    // 審查桌及本機示範沿用原開座流程。
    const ss = perform(() => seatOpen(sh.id, U.user, undefined, look.id || '', sh.plan || '200'), r => `${r.seatID} 已入座，開始計時 90 分鐘・${seatPlanOf(r.openFee).label} ${money(r.openFee)}${r.memberID ? `・會員 ${memberNoText(r.memberID)}` : ''}`);
    if (ss) U.sheet = null;
  },
  // 女僕個人座位圖（2026-12-09；晚間擴權對齊店家面板）：點已入座開店家同款操作視窗（加購／續座／結帳／客人資訊）、
  // 已結帳問離店、點空位開桌（狀態列 2026-12-10 改待辦事項、點了跳待辦頁，不再展開清單）
  tapMaidSeat(id) {
    if (seatOpening(id)) { show('info', `${id} 開桌中，馬上就好。`); return; }
    if (seatSession(id)) {
      U.sheet = { type: 'seat', id, recordID: seatSession(id).id, step: 'menu', pay: null };
      refreshSeatAddonTodos(seatSession(id));
      return;
    }
    const lv = seatLeaving(id);
    if (lv) { ask(`${id} 已結帳（${money(lv.total)}）`, '離店後把這個座位從座位圖清掉，也可以直接拖到門口。', [{ label: '離店（從座位圖清除）', run: () => perform(() => seatLeave(id, U.user), '已離店') }], '取消'); return; }
    U.sheet = { type: 'maidSeatOpen', id, plan: '200', redeemCode: '', error: null };
  },
  async maidSeatDoOpen() {
    const sh = U.sheet; if (!sh || sh.type !== 'maidSeatOpen' || sh.busy) return;
    const code = (sh.redeemCode || '').trim();
    if (LIVE?.token) {
      stopSeatMemberScan();
      await seatFastOpen(sh, { seatId: sh.id, plan: sh.plan || '200', ...(code ? { redeemCode: code } : {}), submissionId: `maid-seat-${nowMs().toString(36)}${rid()}` }, null);
      return;
    }
    // 本機模式：以店家身分代行本機開桌（展示用；會員綁定只在接後端時有），正式權限以後端 /link/shop/seat-open 為準
    const ss = perform(() => seatOpen(sh.id, { ...U.user, role: 'shopManager' }, undefined, '', sh.plan || '200'), r => `${r.seatID} 已入座，開始計時 90 分鐘・${seatPlanOf(r.openFee).label} ${money(r.openFee)}`);
    if (ss) U.sheet = null;
  },
  // 2026-12-04：綁定會員到既有座位（進店流程 (1a)(i)／(2)(i)）
  seatOpenBind() { if (role() === 'maidManager') return; const id = U.sheet.id; stopSeatMemberScan(); U.sheet = { type: 'seatBind', id, recordID: U.sheet.recordID, member: '', memberPick: null }; },
  seatBackToPanel() { const id = U.sheet.id; stopSeatMemberScan(); U.sheet = { type: 'seat', id, recordID: U.sheet.recordID, step: 'menu', pay: null }; },
  seatBindMemberPick(id) { U.sheet.memberPick = id; },
  resetReviewMember() { return changeReviewMember(U.sheet, true); },
  seatMemberScan() {
    const sh = U.sheet;
    if (!sh?.memberScan) return startSeatMemberScan();
    stopSeatMemberScan();
    if (sh.type === 'seatPay') show('info', '已取消掃描，會員欄位未變更。');
    render();
  },
  lineTempScan() { const sh = U.sheet; if (sh.lineTempScan) { stopLineTempScan(); render(); } else startLineTempScan(); },
  async seatDoBind() {
    if (isReviewStaff()) return;
    const sh = U.sheet, look = seatMemberLookup(sh.member, sh.memberPick);
    if (look.st !== 'ok' || !look.id) return;
    const ss = seatSession(sh.id); if (!ss) { U.sheet = null; return; }
    if (LIVE?.token) {
      await seatFastBind(sh, ss, look.id);
      return;
    }
    if (perform(() => seatBind(sh.id, look.id, U.user), r => `${r.seatID} 已綁定會員 ${memberNoText(r.memberID)}`)) U.sheet = null;
  },
  // 客人打卡核銷（2026-11-20）：座位圖開核銷視窗；送後端核銷，成功後刷新座位圖
  openSeatRedeem() { U.sheet = { type: 'seatRedeem', code: '', busy: false, last: null, scanning: false }; },
  // 2026-12-12 Yume 定案：統一由女僕帶位（點空位開桌），座位圖上的鈕改成掃碼兌換道具：切到「兌換道具」頁直接開相機
  toggleLedgerSound() {
    try { localStorage.setItem(ledgerSoundKey(), ledgerSoundEnabled() ? 'off' : 'on'); }
    catch { show('failure', '這台裝置不能存設定。'); }
  },
  maidTodoVibrateToggle() { try { localStorage.setItem(MAID_TODO_VIBRATE_KEY, maidTodoVibrateOn() ? 'off' : 'on'); } catch (e) { show('failure', '這台裝置不能存設定。'); } },
  openItemRedeemScan() { goSection('redeem'); U.redeem ||= { code: '', busy: false, last: null, scanning: false, list: null, listBusy: false, listError: null, redeemingID: null }; startRedeemScan(); },
  seatRedeemScan() { const sh = U.sheet; if (sh?.type !== 'seatRedeem') return; if (sh.scanning) { stopSeatRedeemScan(); return; } startSeatRedeemScan(); },
  seatRedeemSubmit() {
    const sh = U.sheet; if (!LIVE?.token || sh?.type !== 'seatRedeem' || sh.busy) return;
    stopSeatRedeemScan(); // 手動送出時若還開著相機，先收起來
    const code = (sh.code || '').trim(); if (!code) return;
    sh.busy = true; sh.last = null; render();
    liveFetch('/link/shop/seat-redeem', { code })
      .then(async x => {
        sh.last = { ok: true, message: '核銷成功，已開始計時', seatId: x.seat?.seatId, plan: x.visit?.plan, memberCode: x.visit?.memberCode, startedAt: x.seat?.startedAt, endsAt: x.seat?.endsAt };
        sh.code = '';
        show('success', `已核銷入座${x.seat?.seatId ? `（座位 ${x.seat.seatId}）` : ''}`);
        await liveRefresh(false); // 座位換成後端最新的，新座位就會出現（不強制重讀 Notion：剛核銷的這一桌後端會疊在快照上）
      })
      .catch(e => { sh.last = { ok: false, message: liveMessage(e) }; })
      .finally(() => { sh.busy = false; render(); });
  },
  seatShopBack() {
    const sh = U.sheet, w = sh?.shop;
    if (!w || w.busy) return;
    if (w.maid && seatShopShiftItem(w.item) && seatShopCurrent(sh, w)) return seatShopOpen(sh, w.kind, w.item);
    if (w.maid) { w.maid = null; w.error = ''; w.blocked = false; }
    else if (w.item) { w.item = null; w.error = ''; }
    else { sh.shop = null; sh.step = 'menu'; }
  },
  seatShopReload() { const sh = U.sheet; if (sh?.shop) seatShopOpen(sh, sh.shop.kind); },
  seatShopPick(i) {
    const sh = U.sheet, w = sh?.shop;
    if (w && !w.item && seatShopCurrent(sh, w) && w.items?.[i]) {
      if (seatShopShiftItem(w.items[i])) return seatShopOpen(sh, w.kind, w.items[i]);
      w.item = w.items[i];
    }
  },
  seatShopMaid(i) {
    const sh = U.sheet, w = sh?.shop;
    if (w?.item && !w.maid && seatShopCurrent(sh, w) && w.item.maids[i]) {
      if (seatShopShiftItem(w.item)) return seatShopOpen(sh, w.kind, w.item, w.item.maids[i]);
      w.maid = w.item.maids[i]; w.retry = !!seatShopToken(seatShopOrderKey(w));
    }
  },
  seatShopSubmit,
  seatShopCancel(id) {
    const sh = U.sheet, ss = seatSession(sh.id), a = ss?.addOns.find(a => a.id === id);
    if (sh.shopCancel || !seatShopEnabled(ss) || !seatShopCanCancel(a) || !sh.stmt?.lines?.some(l => l.detailId === id && l.cancellable === true)) return;
    ask('確認取消加購？', `${a.maidName}・${a.name}　${money(a.unitPrice)}${a.kind === 'shopItem' ? '。會一併收回會員道具。' : ''}`,
      [{ label: '確認取消加購', run: () => seatShopCancel(sh, ss, id) }], '保留');
  },
  seatAddonCancel(id) {
    const sh = U.sheet;
    if (sh?.type === 'seat' && sh.step === 'menu') askSeatAddonCancel(sh, id);
  },
  seatStep(step) {
    const sh = U.sheet;
    if (sh?.type !== 'seat' || sh.shop?.busy || sh.shopCancel) return;
    if (role() === 'maidManager' && !['menu', 'plan520'].includes(step)) return;
    if (step === 'item' || step === 'interact') return seatShopOpen(sh, step);
    if (step === 'menu' && sh.step === 'addOn') refreshSeatAddonTodos(seatSession(sh.id));
    sh.shop = null; sh.step = step; sh.pay = null;
    if (step === 'statement') { sh.stmt = null; sh.stmtError = null; }
    if (step === 'plan520') loadSeatPlan520(sh);
  },
  // 2026-12-11 修復（終審 F-N2）：點女僕名字先跳確認，確定才綁（原本點一下就生效）
  seatPlan520Bind(maidID) {
    const sh = U.sheet; if (!sh || sh.type !== 'seat') return;
    const ss = seatSession(sh.id); if (!ss) return;
    const m = seatBoard().maids.find(x => x.id === maidID), name = m ? m.name : maidID;
    // 2026-12-11 最終核對（核對清單 3.5）：這一桌已經綁定的話，這次是「改綁」（只有店家帳號的畫面會列出可以改的人，後端也只放行店家帳號）
    const rebind = !!(ss.plan520MaidID || sh.plan520?.bound);
    if (!keepSeatRecord(sh) || !seatIs520(ss) || (LIVE && role() === 'maidManager' && (sh.plan520Loading || sh.plan520?.bound !== false)) || (rebind && role() !== 'shopManager')) return;
    const done = rebind ? '已改綁套餐女僕' : '已綁定套餐女僕';
    ask(rebind ? `要改綁給${name}嗎？` : `要綁定給${name}嗎？`,
      rebind ? `${sh.id} 的 520 套餐還沒做完的服務會改由${name}服務，待辦和業績跟著她；已經做完的，業績留給原本那位。`
        : `${sh.id} 的 520 套餐（拍立得、畫盤、施魔法）會由${name}服務，待辦和業績都歸她。綁定之後只有店家帳號（iPad）可以改綁。`,
      [{ label: rebind ? '確定改綁' : '確定綁定', run: () => {
      if (!keepSeatRecord(sh) || (LIVE && role() === 'maidManager' && (sh.plan520Loading || sh.plan520?.bound !== false)) || (rebind && role() !== 'shopManager')) return;
      if (LIVE) {
        liveFetch('/link/shop/plan520-bind', { seatRecordId: ss.id, maidId: maidID })
          .then(() => { sh.plan520 = { bound: true, maidId: maidID, maidName: name }; show('success', done); sh.step = 'menu'; render(); })
          .catch(e => { show('error', liveMessage(e)); loadSeatPlan520(sh); }); // 被擋（例如別台先綁了）：重問一次狀態
      } else {
        ss.plan520MaidID = maidID; ss.plan520MaidName = name;
        show('success', done); sh.step = 'menu'; render();
      }
    } }], '取消');
  },
  seatExtend(m) { const id = U.sheet.id; if (perform(() => seatExtend(id, +m, U.user), `${id} 已續座 ${extLabel(+m)}（${money(SEAT_FEE_EXT[+m])}）`)) U.sheet.step = 'menu'; },
  seatAddItem(itemID) { perform(() => seatAddOn(U.sheet.id, itemID, U.user)); },
  seatRemoveItem(itemID) { perform(() => seatRemoveAddOn(U.sheet.id, itemID, U.user)); },
  seatMaidFolder(maidID, only) { const o = (U.sheet.openMaids ||= {}); o[maidID] = !(o[maidID] ?? only === '1'); },
  // 結帳防呆：先問一次，確定才開收款畫面（2026-11-03）
  // 2026-12-11 修復（終審 F-X2，Yume 裁示：未綁定 520 不得結帳）：這一桌是 520 套餐、還沒綁定女僕時，
  // 不開確認視窗，改提醒先去綁定。接後端時綁定記在後端，先向後端問（問不到就不在這裡擋，後端寫入時還會再擋一次）；
  // 沒接後端（測試資料）看這台自己記的綁定。店家和女僕結帳都走這裡，兩邊一起擋。
  async seatAskCheckout() {
    if (role() === 'maidManager' || U.sheet?.type !== 'seat' || !keepSeatRecord(U.sheet)) return;
    const sh = U.sheet, id = sh.id;
    const askBindFirst = () => ask('這桌的 520 套餐還沒綁定女僕', `${id} 是 520 套餐，要先綁定一位女僕才能結帳。綁定之後，套餐的拍立得、畫盤、施魔法由她服務，待辦和業績都歸她。`, [{ label: '去綁定', run: () => { if (U.sheet === sh) { sh.step = 'plan520'; loadSeatPlan520(sh); } } }], '取消');
    if (sh.checking || U.confirm) return;
    const before = seatSession(id), owner = U.user;
    const billKey = seatShopBillKey(before);
    sh.checking = true;
    ask('正在核對帳單', `${id}・核對會員、明細及應收金額中…`, [{ label: '核對金額中…', dis: true, run: () => {} }], '取消');
    const dlg = U.confirm;
    render();
    try {
      const checked = await checkSeatBill(sh, billKey);
      if (U.confirm !== dlg || U.sheet !== sh || U.user !== owner) return;
      U.confirm = null;
      if (maidDutyAction('seatAskCheckout') && !maidDutyGuard()) return;
      const { services: pending, plan520, ...bill } = checked;
      const ss = seatSession(id);
      if (!seatBillValid(ss) || billKey !== seatShopBillKey(ss)) return reopenSeatBill(sh);
      if (LIVE && seatIs520(ss)) sh.plan520 = plan520;
      if (bill.offline) show('info', SEAT_BILL_OFFLINE);
      if (plan520?.bound === false || (!LIVE && seatIs520(ss) && !ss.plan520MaidID)) { askBindFirst(); return; }
      const openPay = () => {
        if (U.user !== owner || !keepSeatRecord(sh)) return;
        if (maidDutyAction('seatAskCheckout') && !maidDutyGuard()) return;
        const ss = seatSession(id);
        if (!seatBillValid(ss) || billKey !== seatShopBillKey(ss)) return reopenSeatBill(sh);
        U.sheet = { type: 'seatPay', id, recordID: sh.recordID, payment: 'cash', cashGiven: '', debtor: '', carrier: '', member: ss.memberID || '', memberPick: null, finished: null, ...bill };
      };
      const retry = seatShopRetry(ss.id);
      if (retry) {
        if (retry.legacy) return reopenSeatBill(sh, '舊版只留下操作編號，無法核對原帳號、金額及版本。請先查原單，勿再次收款。');
        if (!seatShopMatches(retry, bill, ss))
          return reopenSeatBill(sh, '無法核對原帳號、金額或版本，請先查原單，勿再次收款。');
        openPay();
        if (U.sheet?.type === 'seatPay') Object.assign(U.sheet, { payRetry: true, retryOpId: retry.op.opId,
          payment: retry.payment, carrier: retry.op.fields['載具'] || '' });
        return;
      }
      const warning = bill.offline ? SEAT_BILL_OFFLINE + ' ' : '';
      if (pending?.length) {
        const list = pending.slice(0, 6).map(x => `${x.label}${x.qty > 1 ? ` ×${x.qty}` : ''}${x.maidName ? `（${x.maidName}）` : ''}`).join('、') + (pending.length > 6 ? ` 等 ${pending.length} 項` : '');
        ask('還有事情沒有完成哦... ><"', warning + `${id} 還沒完成：${list}`, [{ label: '仍要結帳', run: openPay }], '取消');
        return;
      }
      const fee = seatFee(ss), add = seatAddOnTotal(ss);
      ask('你確定要結帳嗎><', warning + `${id}・座位費 ${money(fee)}${add ? `＋加購 ${money(add)}` : ''}＝合計 ${money(fee + add)}`, [{ label: '確定結帳', run: openPay }], '取消');
    } catch (e) {
      if (U.confirm === dlg && U.user === owner) reopenSeatBill(sh, e.message || '無法核對，請重開帳單。');
    } finally {
      sh.checking = false;
      if (U.confirm === dlg) U.confirm = null;
      render();
    }
  },
  // 女僕管理帳號（2026-11-05）
  openShopCash(kind) { const day = selDay(), box = shopCashBox(day); const v = box[kind]; U.sheet = { type: 'shopCash', kind, day, owner: U.user.id, amount: v == null ? '' : String(v), registrar: (kind === 'opening' ? box.openingRegistrar : box.actualRegistrar) || '' }; },
  shopCashRegistrar(name) { U.sheet.registrar = name; },
  saveShopCash() {
    const sh = U.sheet; if (sh?.type !== 'shopCash' || sh.amount === '' || !sh.registrar) return;
    if (!sh.owner || sh.owner !== U.user?.id) {
      U.sheet = null;
      return show('failure', '帳號已變動，請重新開啟錢箱。');
    }
    const day = sh.day, amount = parseInt(sh.amount, 10);
    if (stageMoney(() => shopSetCash(sh.kind, day, amount, U.user, sh.registrar), null,
      { kind: 'shopBox', key: 'shopBox-' + day + '-' + sh.kind, field: sh.kind, day, amount, registrar: sh.registrar },
      '已儲存' + (sh.kind === 'opening' ? '起始現金' : '下班前清點'))) U.sheet = null;
  },
  // 女僕業績統計／結算／發薪（2026-12-05）
  statsRankMode(mode) { (U.stats ||= { month: today().slice(0, 7), maidID: null, day: null, payroll: false }).rank = Object.hasOwn(STATS_RANK_MODES, mode) ? mode : 'gross'; },
  statsMonth(d) { const st = (U.stats ||= { month: today().slice(0, 7), maidID: null, day: null, payroll: false }); const [y, m] = st.month.split('-').map(Number); const dt = new Date(y, m - 1 + Number(d), 1); st.month = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`; st.day = null; },
  // Coser 業績排名（Coser 管理帳號，2026-12-07）
  cstatsMode(mode) { const st = (U.cstats ||= { mode: 'month', month: today().slice(0, 7), coserID: null }); st.mode = mode; st.coserID = null; },
  cstatsMonth(d) { const st = (U.cstats ||= { mode: 'month', month: today().slice(0, 7), coserID: null }); const [y, m] = st.month.split('-').map(Number); const dt = new Date(y, m - 1 + Number(d), 1); st.month = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`; st.coserID = null; },
  cstatsOpen(coserID) { const st = (U.cstats ||= { mode: 'month', month: today().slice(0, 7), coserID: null }); st.coserID = coserID; },
  cstatsBack() { const st = (U.cstats ||= { mode: 'month', month: today().slice(0, 7), coserID: null }); st.coserID = null; },
  statsOpen(maidID) { const st = (U.stats ||= { month: today().slice(0, 7), maidID: null, day: null, payroll: false }); st.maidID = maidID; st.day = null; st.focusDay = null; },
  /* 營業額頁點女僕名字直達她的逐日業績今日列（2026-12-14 Yume 指示）：帶入營業額頁正在看的那天（selDay，預設即今日），
     明細頁展開該日列（st.day）並以 focusDay 讓 render 把該列捲進畫面（scrollAnchorID 一次性，同座位深跳機制） */
  statsOpenDay(maidID) { const d = selDay(); U.stats = { month: d.slice(0, 7), maidID, day: d, payroll: false, fromRoster: null, focusDay: d }; U.section = 'maidStats'; U.stack = []; scrollTop(); },
  statsBack() { const st = (U.stats ||= { month: today().slice(0, 7), maidID: null, day: null, payroll: false }); st.maidID = null; st.day = null; if (st.fromRoster) { const back = st.fromRoster; st.fromRoster = null; U.section = 'maids'; U.stack = []; U.rosterMaid = back; scrollTop(); } },
  // 女僕名冊個人頁（2026-12-05 追加定案：點女僕看基本資料＋個人業績；編輯表單改從個人頁開）
  openRosterMaid(id) { U.rosterMaid = id; },
  rosterMaidBack() { U.rosterMaid = null; },
  rosterSort(mode) { U.rosterSort = ['sales', 'perHour', 'hours'].includes(mode) ? mode : 'default'; },
  rosterMaidStats(id) { U.stats = { month: today().slice(0, 7), maidID: id, day: null, payroll: false, fromRoster: id }; U.section = 'maidStats'; U.stack = []; scrollTop(); },
  statsDay(day) { const st = (U.stats ||= { month: today().slice(0, 7), maidID: null, day: null, payroll: false }); st.day = st.day === day ? null : day; },
  statsPayroll() { const st = (U.stats ||= { month: today().slice(0, 7), maidID: null, day: null, payroll: false }); st.payroll = true; st.maidID = null; },
  statsPayrollBack() { const st = (U.stats ||= { month: today().slice(0, 7), maidID: null, day: null, payroll: false }); st.payroll = false; },
  statsSettleAsk(maidID) {
    if (!canSubmitMaidStats(maidID, U.stats?.month, true)) return;
    const st = (U.stats ||= { month: today().slice(0, 7), maidID: null, day: null, payroll: false });
    const login = U.user, month = st.month;
    ask(`立即結算 ${monthLabel(st.month)}？`, '結算後這個月的業績金額會鎖定，不能重複結算，也不會被之後的新紀錄改動。', [{ label: '結算', run: () => { if (login === U.user && U.stats === st && month === st.month) A.statsSettle(maidID); } }], '取消');
  },
  async statsSettle(maidID) {
    if (!canSubmitMaidStats(maidID, U.stats?.month, true)) return;
    const st = (U.stats ||= { month: today().slice(0, 7), maidID: null, day: null, payroll: false });
    if (LIVE) {
      try { await liveFetch('/link/shop/maid-stats/settle', { maidID, month: st.month }); delete statsLiveCache[`rank|${st.month}`]; delete statsLiveCache[`detail|${maidID}|${st.month}`]; delete statsLiveCache[`payroll|${st.month}`]; show('success', '已結算'); }
      catch (e) { show('error', liveMessage(e)); }
      render(); return;
    }
    const all = statsSettlements(), key = `${maidID}|${st.month}`;
    if (all[key]) { show('error', '這位女僕這個月已經結算了，不能重複結算。'); render(); return; }
    const snapshot = localMaidMonthStats(maidID, st.month);
    all[key] = { maidID, month: st.month, gross: snapshot.gross, share: snapshot.share, at: new Date(nowMs()).toISOString(), by: U.user.id, payrollStatus: '待交接', snapshot };
    statsSaveSettlements(all); show('success', '已結算');
  },
  async payrollAdvance(maidID) {
    const st = (U.stats ||= { month: today().slice(0, 7), maidID: null, day: null, payroll: false });
    if (LIVE) {
      const rows = payrollRows(st.month) || [];
      const row = rows.find(r => r.maidID === maidID);
      const i = PAYROLL_FLOW.indexOf(row?.payrollStatus || '');
      if (i < 0 || i >= PAYROLL_FLOW.length - 1) return;
      try { await liveFetch('/link/shop/payroll/status', { maidID, month: st.month, status: PAYROLL_FLOW[i + 1] }); delete statsLiveCache[`payroll|${st.month}`]; show('success', `已標記${PAYROLL_FLOW[i + 1]}`); }
      catch (e) { show('error', liveMessage(e)); }
      render(); return;
    }
    const all = statsSettlements(), key = `${maidID}|${st.month}`, s = all[key];
    if (!s) return;
    const i = PAYROLL_FLOW.indexOf(s.payrollStatus);
    if (i < 0 || i >= PAYROLL_FLOW.length - 1) return;
    s.payrollStatus = PAYROLL_FLOW[i + 1];
    statsSaveSettlements(all); show('success', `已標記${s.payrollStatus}`);
  },
  askShopSettle(id) {
    const r = seatBoard().history.find(x => x.id === id);
    ask(`${r.debtor || '這筆'} ${money(r.total)} 用什麼方式收到？`, null, ['cash', 'transfer', 'linePay'].map(k => ({ label: PAY[k].label, run: () => {
      if (seatBoard().history.find(row => row.id === id)?.total !== r.total) { show('failure', '金額已變動，請重新確認'); return; }
      stageMoney(() => shopSettle(id, k, U.user), null,
        { kind: 'shopSettle', key: 'shopSettle-' + id, amount: r.total, method: k }, '已登記收到（' + PAY[k].label + '）');
    } })), '取消');
  },
  seatPaidReload() {
    const sh = U.sheet;
    const paid = paidItemsBySheet.get(sh);
    if (paid && !sh.finished && !sh.checkoutPending) paid.reload = true;
  },
  redeemScan() { if (U.redeem?.scanning) { stopRedeemScan(); return; } if (redeemReady(U.redeem)) startRedeemScan(); },
  redeemSubmit(expectedId) {
    const r = U.redeem;
    if (!redeemReady(r) || U.confirm) return;
    const raw = r.code.trim();
    if (r.scanning) stopRedeemScan();
    if (/^LSQ-/i.test(raw)) return previewRedeemCode(r, raw, expectedId);
    if (expectedId) return show('failure', '請掃描這件道具的限時使用碼。');
    const code = raw.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    if (code.length < 6) return;
    const item = r.list?.find(x => x.code === code);
    if (item?.requiresQr) return show('failure', '請掃描這件道具的限時使用碼。');
    if (item && isDeliveryItem(item.name)) return show('info', '拍立得請從交付待辦處理。');
    if (maidOf(U.user)) return doRedeemCode(code, null);
    pickRedeemMaid(maidId => {
      if (U.redeem === r && r.code.trim() === raw) doRedeemCode(code, maidId);
    }, item);
  },
  toggleSeatRedeems() {
    if (seatRedeemsCurrent(seatRedeems)) seatRedeems.expanded = !seatRedeems.expanded;
  },
  refreshSeatRedeems() { return loadSeatRedeems(); },
  redeemListReload() { const r = U.redeem; if (!LIVE || !r) return; r.list = null; r.listError = null; liveRedeemList(); render(); },
  redeemItem(itemId) {
    const r = U.redeem;
    if (!redeemReady(r) || U.confirm) return;
    const item = r.list?.find(x => x.itemID === itemId);
    if (!item || isDeliveryItem(item.name)) return;
    if (item.requiresQr) return A.scanPendingItem(itemId);
    if (maidOf(U.user)) return doRedeemItem(itemId, null);
    pickRedeemMaid(maidId => {
      if (U.redeem === r && r.list?.includes(item)) doRedeemItem(itemId, maidId);
    }, item);
  },
  scanPendingItem(itemId) {
    if (!maidOf(U.user) && role() !== 'shopManager') return show('failure', '請用店鋪管理或當班女僕帳號掃描使用碼。');
    if (U.sheet?.type === 'todoRedeemPick') U.sheet = null;
    if (currentSectionName() !== 'redeem') goSection('redeem');
    if (U.redeem?.scanning) stopRedeemScan();
    U.redeem ||= { code: '', busy: false, list: null };
    if (!redeemReady(U.redeem)) return;
    U.redeem.code = '';
    startRedeemScan(itemId);
  },
  guestBkDay(n) { const g = U.guestBk; if (!g) return; g.day = +n ? dayKey(new Date(Date.parse(g.day + 'T12:00:00') + +n * 864e5)) : today(); g.data = null; liveGuestBookings(); },
  openMaidForm(id) {
    if (id && !seatBoard().maids.some(m => m.id === id)) return;
    if (U.section === 'maidStats' && !canSubmitMaidStats(id, U.stats?.month)) return;
    const m = id ? seatBoard().maids.find(x => x.id === id) : null;
    U.sheet = { type: 'maidForm', id: m ? m.id : null, form: { name: m ? m.name : '', coserID: m?.coserID || '', colorHex: m ? m.colorHex : suggestedMaidColor(), active: m ? m.active !== false : true, prices: Object.fromEntries(SHOP_KINDS.map(([k]) => [k, String(SHOP_KIND_PRICE[k])])),
      studentNo: m?.studentNo || '', joinedAt: m?.joinedAt || '', photo: m?.photo || null } };
  },
  maidPhotoClear() { U.sheet.form.photo = null; },
  maidColor(h) { U.sheet.form.colorHex = h; },
  maidActive() { U.sheet.form.active = !U.sheet.form.active; },
  saveMaid() {
    if (U.section === 'maidStats' && !canSubmitMaidStats(U.sheet?.id, U.stats?.month)) return;
    const sh = U.sheet, f = sh.form, prices = { ...SHOP_KIND_PRICE }; // 目錄四項固定價（2026-12-05 定案），表單不再輸入價格
    if (f.photoBusy) { show('info', '公式照還在上傳，請稍等一下。'); return; }
    const ok = perform(() => {
      const m = sh.id ? maidUpdate(sh.id, f.name, f.colorHex, prices, f.active, U.user) : maidAdd(f.name, f.colorHex, prices, U.user); maidLinkCoser(m.id, f.coserID, U.user);
      if (f.joinedAt && !/^\d{4}-\d{2}-\d{2}$/.test(f.joinedAt)) fail('到職日格式不對。');
      m.studentNo = trimOrNull(f.studentNo); m.joinedAt = trimOrNull(f.joinedAt); m.photo = f.photo || null;
      return m;
    }, `${sh.id ? '已儲存' : '已新增女僕'} ${f.name.trim()}`);
    if (ok) U.sheet = null;
  },
  // 女僕店排班（2026-11-06）
  openAvail() {
    const m = maidOf(U.user); if (!m) return;
    const mk = fillMonth(), sel = {};
    for (const a of schedule().availability) if (personalScheduleRow(a, m) && a.day.startsWith(mk + '-')) sel[`${a.day}|${a.period}`] = a.preferred ? 2 : 1;
    U.sheet = { type: 'avail', month: mk, sel, maidID: m.id };
    if (LIVE && isMaidUser()) void liveSlotStats(U.sheet);
  },
  availToggle(d, p) { const k = `${d}|${p}`; U.sheet.sel[k] = ((U.sheet.sel[k] || 0) + 1) % 3; U.sheet.pick = d; },
  availPick(d) { U.sheet.pick = d; },
  availWeek(wd, p) { const sh = U.sheet, ds = monthDays(sh.month).filter(d => dayDate(d).getDay() === +wd); const on = ds.every(d => sh.sel[`${d}|${p}`]); for (const d of ds) sh.sel[`${d}|${p}`] = on ? 0 : (sh.sel[`${d}|${p}`] || 1); },
  availClear() { U.sheet.sel = {}; },
  availSubmit() {
    if (U.sheet?.type !== 'avail' || !U.sheet.maidID || U.sheet.maidID !== maidOf(U.user)?.id) return;
    const sh = U.sheet, entries = Object.entries(sh.sel).filter(([, v]) => v).map(([k, v]) => { const [day, period] = k.split('|'); return { day, period, preferred: v === 2 }; });
    if (perform(() => submitAvailability(sh.month, entries, U.user), entries.length ? `已送出 ${monthLabel(sh.month)} ${entries.length} 個時段` : `已清除 ${monthLabel(sh.month)} 的時段`)) U.sheet = null;
  },
  shiftConfirmNow(id) { perform(() => shiftConfirm(id, U.user), '已確認出勤'); },
  /* 打卡 handler 已移除（2026-12-09）：個人帳號不再有報到／下班動作，打卡只在店家 iPad 生日打卡 */
  openLeave(id) { U.sheet = { type: 'leave', id, reason: '' }; },
  // 2026-12-12 Yume：確認出席跟請假點下去都要先跳「確定要XXX嗎？」確認視窗
  shiftConfirmAsk(id, label) {
    const login = U.user, x = shiftByID(id);
    if (!personalScheduleRow(x, maidOf(login))) return;
    ask(`確定要${label === '確定出席' ? '出席' : '確認出勤'}嗎？`, shiftLabel(x),
      [{ label: '確定', run: () => { if (login === U.user) A.shiftConfirmNow(id); } }], '取消');
  },
  shiftLeaveAsk(id) { const x = shiftByID(id); ask('確定要請假嗎？', x ? shiftLabel(x) : '', [{ label: '確定', run: () => A.openLeave(id) }], '取消'); },
  leaveSubmit() { const sh = U.sheet; const r = perform(() => ({ e: shiftLeave(sh.id, sh.reason, U.user) }), x => x.e ? `已請假，信用分 ${x.e.points}` : '已請假'); if (r) U.sheet = null; },
  openScheduleHistory() {
    if (isReviewStaff() || !(isScheduleManager(U.user) || maidOf(U.user))) return;
    const day = scheduleYesterday(scheduleToday());
    U.sheet = { type: 'scheduleHistory', from: day, through: day, range: false };
  },
  scheduleRange(mode) { U.sheet.range = mode === 'range'; },
  schedMonth(n) {
    const t = scheduleToday(), month = shiftMonth(scheduleMonth(t), +n);
    if (month >= t.slice(0, 7)) U.schedMonth = month;
  },
  askGenerate() {
    const mk = scheduleMonth(), drafts = schedule().shifts.filter(x => x.status === '草稿' && x.day.startsWith(mk + '-')).length;
    ask(`產生 ${monthLabel(mk)} 的班表草稿？`, `照大家填的時段排，平日每班最多 2 人、週六 3 人、週日早・中 3 人、晚 2 人。${drafts ? `原本的 ${drafts} 個草稿會重排；` : ''}已公布的班不會動。`, [{ label: '產生草稿', run: () => perform(() => generateSchedule(mk, U.user), n => `已產生 ${n} 個班（草稿）`) }], '取消');
  },
  askPublish() {
    const mk = scheduleMonth(), n = schedule().shifts.filter(x => x.status === '草稿' && x.day.startsWith(mk + '-')).length;
    ask(`公布 ${monthLabel(mk)} 的 ${n} 個班？`, '公布後女僕看得到自己的班，開始有出勤義務（臨時請假會扣信用分，未到只標記）。', [{ label: '公布', run: () => perform(() => publishSchedule(mk, U.user), k => `已公布 ${k} 個班`) }], '取消');
  },
  openSlot(k, replacing) { const [day, period] = k.split('|'); if (day < scheduleToday()) return; U.sheet = { type: 'slot', day, period, replacing: replacing || null }; },
  openSlotView(k) { const [day, period] = k.split('|'); U.sheet = { type: 'slotView', day, period }; },
  openMaidProfile(maidID) { const cur = U.sheet; U.sheet = { type: 'maidProfile', maidID, back: cur && cur.type === 'slotView' ? { day: cur.day, period: cur.period } : null }; },
  backSlotView() { const b = U.sheet && U.sheet.back; U.sheet = b ? { type: 'slotView', day: b.day, period: b.period } : null; },
  slotAssign(maidID) { const sh = U.sheet; perform(() => assignShift(sh.day, sh.period, maidID, sh.replacing, U.user), x => `已排入 ${x.maidName}${sh.replacing ? '（補班）' : ''}`); sh.replacing = null; },
  slotCheckIn(id) { perform(() => shiftCheckIn(id, U.user), x => `${x.maidName} 已報到`); },
  slotCheckOut(id) { perform(() => shiftCheckOut(id, U.user), x => `${x.maidName} 已下班`); },
  askNoShow(id) { const x = shiftByID(id); ask(`${x.maidName} 未到？`, `${shiftLabel(x)}。開班 30 分鐘還沒報到。確定後只標記、不扣分，這一班會列在「要補班」。`, [{ label: '確定未到', danger: true, run: () => perform(() => markNoShow(id, U.user), `已標記未到`) }], '取消'); },
  askCancelShift(id) { const x = shiftByID(id); ask(`取消 ${x.maidName} 這一班？`, `${shiftLabel(x)}。店方取消，不扣信用分。`, [{ label: '取消這一班', danger: true, run: () => perform(() => cancelShift(id, U.user), '已取消') }], '不要'); },
  openCredit(maidID) { U.sheet = { type: 'credit', maidID, kind: '更正', points: '', note: '' }; },
  creditKind(k) { U.sheet.kind = k; },
  creditSave() {
    const sh = U.sheet, m = seatBoard().maids.find(x => x.id === sh.maidID), pts = parseInt(String(sh.points).replace('−', '-'), 10);
    if (perform(() => adjustCredit(m.coserID, m.id, sh.kind, pts, sh.note, U.user), e => `已登記 ${e.points > 0 ? '+' : ''}${e.points} 分`)) { sh.points = ''; sh.note = ''; }
  },
  async seatReopenBill() {
    const sh = U.sheet, owner = U.user;
    if (sh?.type !== 'seatPay' || !sh.billRejected || !sh.checkoutError || sh.busy) return;
    sh.busy = true; render();
    try {
      const fresh = await liveFreshen();
      if (owner !== U.user || sh !== U.sheet) return;
      if (!fresh) { show('failure', '無法重讀帳單，請連線後再試。'); return; }
      reopenSeatBill(sh, '已重讀座位，請重新核對帳單。');
    } finally { sh.busy = false; render(); }
  },
  seatPayBack() { if (U.sheet?.busy) return; stopSeatCamera(seatCamera); U.sheet = { type: 'seat', id: U.sheet.id, recordID: U.sheet.recordID, step: 'menu' }; },
  seatPayMethod(k) {
    const sh = U.sheet;
    if (sh?.type === 'seatPay' && !sh.finished && !sh.checkoutPending && !sh.busy && !sh.payRetry && seatShopPayments(seatSession(sh.id)).includes(k)) sh.payment = k;
  },
  seatCashPick(value) {
    const sh = U.sheet;
    if (sh?.type !== 'seatPay' || sh.finished || sh.checkoutPending || sh.payment !== 'cash' || !keepSeatRecord(sh)) return;
    const session = seatSession(sh.id);
    if (!['100', '500', '1000', 'exact'].includes(value) || seatTotal(session) <= 0) return;
    document.getElementById('f-sheet-cashGiven')?.blur();
    sh.cashGiven = value === 'exact' ? String(seatTotal(session)) : value;
  },
  seatMemberPick(id) { U.sheet.memberPick = id; },
  seatCarrierScan() { const sh = U.sheet; if (sh.carrierScan) { stopSeatCarrierScan(); render(); } else startSeatCarrierScan(); },
  async seatDoCheckout() {
    const sh = U.sheet;
    if (role() === 'maidManager' || sh?.type !== 'seatPay' || sh.busy || sh.finished || sh.checkoutPending || !keepSeatRecord(sh)) return;
    let ss = seatSession(sh.id);
    if (!seatBillValid(ss) || sh.billKey !== seatShopBillKey(ss)) return reopenSeatBill(sh);
    const total = seatTotal(ss);
    const cash = seatCashState(sh.cashGiven, total, sh.payment);
    if (cash.error) { show('failure', cash.error); return; }
    if (LIVE && (!LIVE.token || LIVE.mustChange || !shopLiveRole(U.user))) { show('failure', '請確認登入狀態。'); return; }
    const owner = U.user, token = LIVE?.token;
    const payment = () => JSON.stringify([sh.payment, sh.member, sh.memberPick, sh.carrier, sh.cashGiven, sh.debtor]);
    const original = payment();
    if (U.confirm) return;
    sh.busy = true; render();
    let checked;
    try {
      checked = await checkSeatBill(sh, sh.billKey);
    } catch (e) {
      if (owner === U.user && sh === U.sheet) reopenSeatBill(sh, e.message || '無法核對，請重開帳單。');
      return;
    } finally { sh.busy = false; }
    if (owner !== U.user || token !== LIVE?.token || sh !== U.sheet) return;
    if (maidDutyAction('seatDoCheckout') && !maidDutyGuard()) { render(); return; }
    ss = seatSession(sh.id);
    if (original !== payment() || !seatBillValid(ss) || sh.billKey !== seatShopBillKey(ss) ||
        (LIVE && (LIVE.mustChange || seatBillPending(ss)))) return reopenSeatBill(sh);
    // 離線開帳後恢復連線，已有完整報價才能補上版本。讀取中斷時不可洗掉原版本。
    if (!sh.quoted && checked.quoted) { sh.billVersion = checked.billVersion; sh.quoted = true; }
    if (checked.offline && !sh.offline) {
      ask('請再核對本桌金額', SEAT_BILL_OFFLINE + ` ${sh.id}・合計 ${money(total)}`, [{ label: '已核對，繼續結帳', run: () => {
        if (sh !== U.sheet || owner !== U.user || token !== LIVE?.token || original !== payment()) return;
        sh.offline = true;
        return A.seatDoCheckout();
      } }], '取消');
      render();
      return;
    }
    if (seatShopHas(ss)) return seatShopCheckout(sh, ss);
    if (seatShopRetry(ss.id)) return reopenSeatBill(sh, '原收款結果尚未確認，請先查原單。');
    const board = seatBoard(), before = LIVE ? shopCapture() : null;
    // 結帳只在副本試算，明細與收款操作整批存妥後才交替座位圖。
    if (LIVE) S.seats = { ...board, sessions: { ...board.sessions }, history: [...board.history], leaving: { ...board.leaving } };
    const r = perform(() => seatCheckout(sh.id, total > 0 ? sh.payment : null, U.user, sh.debtor, undefined, total > 0 ? (seatMemberLookup(sh.member, sh.memberPick).id || sh.member) : '', sh.carrier || ''));
    if (!r) { if (LIVE) S.seats = board; render(); return; }
    if (LIVE) {
      const ops = shopSyncDiff(before, true);
      const receipt = ops?.find(op => op.key === r.id && isCheckoutOp(op));
      if (receipt && sh.billVersion) receipt.expectedBillVersion = sh.billVersion;
      if (!receipt?.opId || !liveEnqueue(receipt, { batch: ops, flush: false })) {
        S.seats = board;
        show('failure', '結帳未確認存妥，請檢查裝置儲存空間，已收款請先核對，勿重複收款。');
        render(); return;
      }
      sh.checkoutPending = r; sh.checkoutOpId = receipt.opId;
      if (ledgerPersonal(owner)) {
        const stored = await maidLedgerSaved();
        if (owner !== U.user || LIVE.token !== token) return;
        if (!stored) {
          S.seats = board;
          show('failure', maidLedgerWarning);
          render(); return;
        }
      }
      if (r.plan || r.nominatedMaidID) recordNominatedVisit(r, r.plan, r.nominatedMaidID);
      liveFlush();
    } else { sh.finished = r; playLedgerSound('checkout'); }
    stopSeatCamera(seatCamera);
    render();
  },
  seatTest(sec) { const id = U.sheet.id, t = SEAT_TEST.find(x => x[0] === +sec); perform(() => seatTestSetRemaining(id, +sec, U.user), `${id} ${t[1]}`); },
  maidImageOpen(kind, id) {
    if (U.confirm || !maidImageSource(kind, id)) return;
    ask('照片大圖', null, [], '關閉');
    Object.assign(U.confirm, { maidImage: kind, id });
    focusAfter = 'maid-image-close';
  },
  confirmCancel() { U.confirm = null; },
  confirmPick(i) { if (LIVE && ledgerConfirmOwner.get(U.confirm) !== U.user) return; const b = U.confirm?.buttons[+i]; if (!b || b.dis) return; U.confirm = null; b.run(); },
  toastClose() { U.toast = null; },
  openTodoNotice() {
    if (!U.toast?.todo || toastOwner !== U.user || !canHearMaidTodos()) return;
    U.toast = null;
    goSection('mHome');
  },

  // 登入
  demoLogin(id) { signIn(ACCOUNTS.find(a => a.id === id)); },
  quickLogin(id) { const acc = ACCOUNTS.find(a => a.id === id); if (acc) signIn(acc); },
  forgetQuick(id) { forgetQuickAccount(id); },
  liveQuickLogin(account) { const q = liveQuickList().find(x => x.account === account); if (q && !U.login.busy) liveLogin(q.account, q.password, true); },
  forgetLiveQuick(account) { forgetLiveQuick(account); },
  forgotOpen() { U.login.forgot = { step: 'ask', account: U.login.account || '', code: '', password: '', password2: '', busy: false, error: null, info: null, testCode: null }; U.login.error = null; },
  forgotClose() { if (U.login.forgot?.account) U.login.account = U.login.forgot.account; U.login.forgot = null; },
  forgotSend() { if (!U.login.forgot?.busy) forgotSend(); },
  forgotReset() { if (!U.login.forgot?.busy) forgotReset(); },
  doLogin() {
    const a = U.login.account.trim().toLowerCase(), p = U.login.password;
    if (!a || !p) { U.login.error = '請輸入帳號和密碼。'; return; }
    if (LIVE) { if (!U.login.busy) liveLogin(a, p); return; }
    // 用帳號代號（例如 cocoa）或登入帳號 email 都可以
    const acc = ACCOUNTS.find(x => (x.id === a || (x.email || '').toLowerCase() === a) && x.password === p);
    if (!acc) { U.login.error = '帳號或密碼不正確，可以點上方的帳號直接登入。'; return; }
    signIn(acc);
  },
  cancelLedgerRestore() {
    if (restoringLedger) liveSignOut();
  },
  maidReviewRejected(opId) {
    const owner = U.user, q = ledgerQueue;
    const op = LIVE.rejected.find(o => o.opId === opId && o.by === owner?.id && maidCashRow(o));
    const valid = () => q === ledgerQueue && owner === U.user && ledgerPersonal(owner) && maidLedgerReady() &&
      !!op?.rejectedAt && LIVE.rejected.includes(op) && !LIVE.outbox.some(o => o.opId === opId);
    if (!valid()) return;
    ask('核對本人退件', [op.key, op.opId, (op.fields?.合計 ?? op.cashAudit?.amount ?? '待核對') + ' 元',
      op.message, '請先確認入帳狀態。只清除此筆本機退件，不會送出或更動後端。'].filter(Boolean).join('／'), [{
      label: '已核對，清除此筆', run: async () => {
        if (!valid() || !await maidLedgerSaved() || !valid()) return;
        const keep = LIVE.rejected.filter(o => o !== op);
        if (!savePersonalQueue(owner, LIVE.outbox, keep)) return;
        LIVE.rejected = keep;
        if (!await maidLedgerSaved() && q === ledgerQueue && owner === U.user) LIVE.rejected.push(op);
        if (owner === U.user) render();
      }
    }], '稍後核對');
    U.confirm.duty = false;
  },
  maidResumeQueue() {
    if (!ledgerPersonal(U.user) || !maidLedgerReady() || !maidLedgerHeld() || !myMaid()) return;
    const owner = U.user, q = ledgerQueue, original = liveMine().filter(maidCashRow);
    if (!original.length) return;
    const details = original.map(op => [op.key, op.opId, op.fields?.收款方式,
      (op.fields?.合計 ?? op.cashAudit?.amount ?? '待核對') + ' 元'].filter(Boolean).join('／'));
    ask('核對本人待送收款', details.join('。') + '。請核對實收與原單。只補送原紀錄，不要再次收款。', [{
      label: '已核對，重送原紀錄', run: async () => {
        if (q !== ledgerQueue || owner !== U.user || !maidLedgerHeld() || !await maidLedgerSaved() ||
            q !== ledgerQueue || owner !== U.user || !original.every(op => liveMine().includes(op))) return;
        q.vault.hold = false;
        await liveFlush();
      }
    }], '稍後核對');
    U.confirm.duty = false;
    U.confirm.ledgerReview = true;
  },
  askSignOut() {
    const orders = personalOrderNotes();
    const pending = LIVE ? liveMine().length + orders.length : 0;
    const warning = ledgerPersonal(U.user)
      ? `${orders.join(' ')}還有 ${pending} 筆資料尚未確認送達。待送及原單會保留在本機，請用同一帳號登入核對，勿重複收款。`
      : `還有 ${pending} 筆還沒上傳到 Notion。資料會留在這台，下次用同一個帳號登入會自動補送。`;
    ask('確定要登出嗎？', pending ? warning : null,
      [{ label: '登出', danger: true, run: () => { if (LIVE) liveSignOut(); U.user = null; U.sheet = null; U.stack = []; U.homeCoserID = null; resetCart(); scrollTop(); } }], '取消');
  },
  // 接資料庫（2026-11-06）
  reviewEntryRejected,
  liveRefreshNow() { loadSeatRedeems(true); const login = U.user; liveRefresh(!isMaidUser()).then(ok => { if (login !== U.user) return; if (ok) show('success', isMaidUser() ? '已重新整理' : '已更新成 Notion 上最新的資料'); else if (LIVE.lastError) show('failure', LIVE.lastError); else if (liveMine().length) show('info', '還有資料在上傳，傳完再更新'); render(); }); },
  liveRetry() { liveFetch('/ops/retry', {}).then(r => { show('info', `已重新排隊 ${r.retried} 筆`); liveStatus(); }).catch(e => show('failure', liveMessage(e))).finally(render); },
  askReset() { ask('要重設資料嗎？', '在網頁上做過的記帳、座位、預約、商品和名冊修改都會清掉，回到一開始的資料。', [{ label: '重設', danger: true, run: () => { clearSavedData(); resetData(U.dataset); resetCart(); U.stack = []; U.pickedDay = null; show('success', '已重設資料'); } }], '不要'); },

  // 導覽
  tab(s) { goSection(s); },
  jump(s, before) {
    if (before && before.startsWith('filter:')) U.costumeFilter = before.slice(7);
    if (isWide() || tabsFor().includes(s)) goSection(s); else push({ type: 'section', section: s });
  },
  // 側欄錨點入口（2026-12-14 Yume 定案）：待辦事項／快捷打卡／帳務明細不是獨立頁，是座位頁裡的區塊；
  // 去座位頁（已經在座位頁就原地）後，render 完捲到對應區塊
  seatJump(anchor) { if (U.section !== 'seats' || U.stack.length) goSection('seats'); scrollAnchorID = anchor; },
  // 黑板一鍵清座（2026-12-14 Yume 指示）：黑板本體就是入口，行為在 seatClearExpiredSeats（LIVE 走後端複核）
  seatClearExpired() { seatClearExpiredSeats(); },
  pushSection(s) { push({ type: 'section', section: s }); },
  pushCostume(id) { push({ type: 'costume', id }); },
  pushLoan(id) { push({ type: 'loan', id }); },
  pushMember(id) { push({ type: 'member', id }); },
  pushShopMember(id) { push({ type: 'shopMember', id }); },
  pushMemberSpend(id) { push({ type: 'memberSpend', id }); },
  cartMemberPick(id) { U.cartMemberPick = id; },
  memberSheetPick(id) { U.sheet.pick = id; },
  openShopMember(id) { const m = id ? shopMemberByID(id) : null; U.sheet = { type: 'shopMember', id: m?.id ?? null, name: m?.name ?? '', birthday: m ? m.birthday.replace('-', '') : '', phone: m?.phone ?? '', note: m?.note ?? '', lineTemp: '', lineTempScan: false }; },
  // 店內儲值（2026-12-06 定案）：查會員 → 確認本人 → 入帳；txId 在選定會員時產生、重試沿用，成功後換新
  openShopTopup() { stopTopupScan(); U.sheet = { type: 'shopTopup', step: 'find', query: '', scan: false, candidates: [], found: null, amount: '', quick: null, method: '現金', txId: null, error: null, busy: false, result: null, doneAmount: 0 }; },
  topupScan() { const sh = U.sheet; if (sh?.scan) { stopTopupScan(); render(); } else startTopupScan(); },
  async topupLookup() {
    const sh = U.sheet; if (sh?.type !== 'shopTopup' || sh.busy) return;
    const q = (sh.query || '').trim(); if (!q) return;
    sh.busy = true; sh.error = null; render();
    try {
      const digits = q.replace(/\D/g, '');
      const isPhone = digits.length >= 9 && /^[\d-]+$/.test(q);
      const d = await liveFetch(isPhone ? `/link/shop/member-lookup?phone=${digits}` : `/link/shop/member-lookup?code=${encodeURIComponent(q)}`);
      const list = Array.isArray(d.members) ? d.members : [];
      sh.busy = false;
      if (list.length === 1) selectTopupMember(sh, list[0]);
      else if (list.length > 1) { sh.candidates = list; }
      else sh.error = '找不到這位會員';
    } catch (e) { sh.busy = false; sh.error = liveMessage(e); }
    render();
  },
  topupPick(code) {
    const sh = U.sheet, m = (sh.candidates || []).find(x => x.memberCode === code);
    if (!m || sh.busy) return;
    try { selectTopupMember(sh, m); } catch { sh.error = '無法核對原收款，請暫停儲值。'; }
    render();
  },
  topupQuick(v) { const sh = U.sheet; if (sh.busy) return; sh.quick = Number(v); sh.amount = ''; render(); },
  topupMethod(k) { if (U.sheet.busy) return; U.sheet.method = k; render(); },
  topupChangeMember() { const sh = U.sheet; if (sh.busy) return; stopTopupScan(); Object.assign(sh, { step: 'find', found: null, candidates: [], amount: '', quick: null, error: null, txId: null }); render(); },
  async topupSubmit() {
    const sh = U.sheet, login = U.user;
    if (sh?.type !== 'shopTopup' || sh.busy || !sh.found || sh.step !== 'confirm' || !login || login.id !== sh.confirmedBy) return;
    const amount = topupAmountOf(sh);
    if (!Number.isSafeInteger(amount) || amount <= 0 || amount > 100000) { sh.error = '金額不正確'; render(); return; }
    const memberCode = sh.found.memberCode, staff = login.id, key = topupIntentKey(staff, memberCode);
    let receipt;
    try {
      receipt = readTopupIntent(staff, memberCode);
      if (!receipt) {
        receipt = { staff, memberCode, amount, method: sh.method, txId: sh.txId };
        localStorage.setItem(key, JSON.stringify(receipt));
      }
      sh.txId = receipt.txId;
      if (receipt.amount !== amount || receipt.method !== sh.method) {
        sh.error = `上筆 ${receipt.method} ${money(receipt.amount)} 待確認，請重送原收款，勿重複收款。`; render(); return;
      }
    } catch { sh.error = '無法保存或核對原收款，請暫停儲值。'; render(); return; }
    sh.busy = true; sh.error = null; render();
    try {
      const r = await liveFetch('/link/shop/member-topup', { memberCode, amount, method: receipt.method, txId: receipt.txId });
      if (login !== U.user || U.sheet !== sh) return;
      if (!r?.ok || r.memberCode !== memberCode) { sh.error = '結果待確認，請重送原收款，勿重複收款。'; return; }
      try {
        if (readTopupIntent(staff, memberCode)?.txId === receipt.txId) localStorage.removeItem(key);
      } catch { /* 保留原編號，下次只會查回此筆 */ }
      sh.result = r; sh.doneAmount = amount; sh.step = 'done';
      show('success', `${r.name} 儲值 ${money(amount)} 完成，餘額 ${money(r.balance)}`);
    } catch (e) { sh.error = liveMessage(e) + ' 請重送原收款，勿重複收款。'; }
    finally { sh.busy = false; if (login === U.user && U.sheet === sh) render(); }
  },
  topupAgain() { A.openShopTopup(); render(); },
  // 櫃檯 QR 儲值（2026-12-10）：掃客人 App 的動態碼 → 預覽 → 確認收款入帳（端點只放行店鋪管理帳號）
  qrTopupScan() { const r = U.qrTopup; if (!r || r.busy || r.preview || r.result) return; if (r.scanning) { stopQrTopupScan(); render(); } else startQrTopupScan(); },
  async qrTopupPreview() {
    const r = U.qrTopup, login = U.user;
    if (!login || !r || r.busy || r.preview || r.result) return;
    const code = (r.code || '').trim(); if (!code) return;
    stopQrTopupScan();
    r.busy = true; r.error = null; render();
    try {
      const preview = await liveFetch('/link/shop/topup-qr-preview', { code });
      if (login !== U.user || r !== U.qrTopup) return;
      if (code !== (r.code || '').trim()) { r.error = '儲值碼已變更，請重新讀取。'; return; }
      if (!preview?.memberCode || !Number.isSafeInteger(preview.amount) || preview.amount <= 0) {
        r.error = '無法核對會員或儲值金額，請重新讀取。'; return;
      }
      r.preview = Object.freeze({ ...preview, confirmedCode: code, confirmedBy: login.id });
    } catch (e) { r.error = liveMessage(e); }
    finally { r.busy = false; if (login === U.user && r === U.qrTopup) render(); }
  },
  qrTopupMethod(k) { if (U.qrTopup?.preview && !U.qrTopup.busy) { U.qrTopup.method = k; render(); } },
  async qrTopupSubmit() {
    const r = U.qrTopup, login = U.user;
    if (!login || !r || r.busy || !r.preview) return;
    const { confirmedCode: code, confirmedBy } = r.preview;
    if (!code || confirmedBy !== login.id || code !== (r.code || '').trim()) {
      r.preview = null; r.error = '會員或儲值碼已變更，請重新讀取。'; render(); return;
    }
    r.busy = true; r.error = null; render();
    try {
      const d = await liveFetch('/link/shop/topup-qr-redeem', { code, method: r.method });
      if (login !== U.user || r !== U.qrTopup) return;
      r.result = d; r.preview = null;
      show('success', `${d.name} 儲值 ${money(d.amount)} 完成，餘額 ${money(d.balance)}`);
      if (U.toast) { U.toast.reportMember = d.memberCode; U.toast.contactReported = d.contactReported; }
    } catch (e) { r.error = liveMessage(e); }
    finally { r.busy = false; if (login === U.user && r === U.qrTopup) render(); }
  },
  qrTopupReset() { if (U.qrTopup?.busy) return; stopQrTopupScan(); U.qrTopup = { code: '', preview: null, method: '現金', busy: false, error: null, result: null, scanning: false }; render(); },
  async saveShopMember() {
    const sh = U.sheet, form = { name: sh.name, birthday: sh.birthday, phone: sh.phone, note: sh.note };
    if (sh.id) { if (perform(() => updateShopMember(sh.id, form, U.user), '已更新會員資料')) U.sheet = null; return; }
    if (LIVE?.token) {
      if (sh.registrationBusy || U.user?.role !== 'shopManager') return;
      const owner = U.user, token = LIVE.token;
      const current = () => owner === U.user && token === LIVE.token;
      const temp = (sh.lineTemp || '').trim().toUpperCase();
      const unchanged = () => U.sheet === sh && Object.keys(form).every(k => sh[k] === form[k]) &&
        (sh.lineTemp || '').trim().toUpperCase() === temp;
      if (temp && !/^L[0-9]{7}$/.test(temp)) { show('failure', '請確認 LINE 臨時編號。'); return; }
      sh.registrationBusy = true;
      let job;
      try {
        job = memberRegistration(owner.id, parseBirthday(sh.birthday), parsePhone(sh.phone));
        if (job) {
          if (job.member.name !== sh.name.trim() || job.member.note !== trimOrNull(sh.note))
            throw Error('上筆登記尚待核對，請確認原姓名、電話、生日及備註，勿重複建檔。');
          if (!!job.op.registrationTempCode !== !!temp) throw Error('本次 LINE 資料已變更，請先確認會員本人，再以原表單重試。');
        } else {
          const m = registerShopMember(form, owner, nowMs(), false);
          const op = { kind: 'row', opId: liveOpID('shopMembers'), db: 'shopMembers', key: m.id,
            memberAction: 'create', ...(temp ? { registrationTempCode: temp } : {}),
            fields: { '會員編號': m.id, '稱呼': m.name, '生日': m.birthday, '電話': m.phone,
              '登記時間': isoTime(m.registeredAt), '登記帳號': m.registeredBy, '備註': m.note || null } };
          job = { member: m, op, confirmed: false };
          saveRegistration(owner.id, null, job);
        }
        const { member: m, op } = job;
        if (!job.confirmed) {
          let ack;
          try { ack = await liveFetch('/ops', op); }
          catch (e) {
            if (current() && e.status === 409 && e.registrationNotAccepted) saveRegistration(owner.id, job, null);
            throw e;
          }
          if (!current()) return;
          if (ack?.ok !== true || ack.registrationOpId !== op.opId || ack.memberCode !== m.id)
            throw Error('無法核對本次會員編號。');
          const saved = { ...job, confirmed: true };
          saveRegistration(owner.id, job, saved);
          job = saved;
        } else await Promise.resolve(); // 避免同步表單差異再次排入同一筆會員
        if (!current()) return;
        if (!unchanged()) {
          if (U.sheet === sh) show('failure', '資料已變更，請核對原登記資料後重試。');
          await liveRefresh(true); return;
        }
        if (temp) {
          const reply = await liveFetch('/line-bind', { tempCode: temp, previousTempCode: op.registrationTempCode,
            memberPhone: m.phone, memberCode: m.id, registrationOpId: op.opId });
          if (!current()) return;
          if (reply?.ok !== true || reply.memberCode !== m.id || reply.tempCode !== temp)
            throw Error('LINE 回條未核實，請先核對會員。');
        }
        saveRegistration(owner.id, job, null);
        if (unchanged()) {
          if (!shopMemberByID(m.id)) shopMembers().push(m);
          stopLineTempScan(); U.sheet = null;
          show('success', temp ? '已綁定 LINE 會員（' + memberNoText(m.id) + '）' : '已登記會員 ' + memberNoText(m.id));
          push({ type: 'shopMember', id: m.id });
        }
        await liveRefresh(true);
      } catch (e) {
        if (current()) {
          if (U.sheet === sh) show('failure', (job?.confirmed ? '會員已登記，請核對原回條再重試。' : '未確認建檔，請先核對會員。') + e.message);
          await liveRefresh(true);
        }
      } finally { sh.registrationBusy = false; if (current()) render(); }
      return;
    }
    const m = perform(() => registerShopMember(form, U.user), r => `已登記會員 ${memberNoText(r.id)}`);
    if (m) {
      const temp = (sh.lineTemp || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
      stopLineTempScan();
      U.sheet = null; push({ type: 'shopMember', id: m.id });
      if (temp) bindLineTempAfterRegister(temp, m.id);
    }
  },
  back() { stopQrTopupScan(); U.stack.pop(); scrollTop(); },

  // 日期
  dayShift(n) { selectDay(addDays(selDay(), +n)); },
  dayToday() { selectDay(today()); },
  pickDay(d) { selectDay(d); scrollTop(); },
  openCalendar() { U.sheet = { type: 'calendar', month: selDay().slice(0, 7) }; },
  calPick(d) { selectDay(d); U.sheet = null; },
  calMonth(n) { U.sheet.month = shiftMonth(U.sheet.month, +n); },

  // 首頁、結帳
  homeCoser(id) { U.homeCoserID = id || null; },
  openCoserDay() { push({ type: 'coserDay' }); },
  openProductDay() { push({ type: 'productDay' }); },
  openCoserDayDetail(id) { push({ type: 'coserDayDetail', id }); },
  themeFilter(id) { U.themeFilter = !id || U.themeFilter === id ? null : id; },
  toggleSide() { U.sideCollapsed = !U.sideCollapsed; },
  addCart(id) { const p = productByID(id); if (p) addToCart(p); },
  toggleFolder(id, only) { const open = !folderOpen(id, only === '1'); U.openFolders[id] = open; U.justOpened = open ? id : null; },
  qty(id, d) { changeQty(id, +d); },
  askClearCart() { ask('要清空購物車嗎？', null, [{ label: '清空', danger: true, run: resetCart }], '不要'); },
  openPayment() {
    if (unverifiedRestocks().length) return show('failure', '原進貨未確認，請先核對庫存與實收，勿重複收款。');
    const opening = paymentPrices();
    if (!opening && !dayCurrencyMatches(activeCheckoutCoser(), selDay(), menuCurrency())) return show('failure', recheckCurrencyMessage);
    U.sheet = { type: 'payment', payment: 'cash', cashGiven: '', finished: null, opening };
  },
  payMethod(m) { if (!paymentStockHold(U.sheet)) U.sheet.payment = m; },
  doCheckout(approved) {
    const sh = U.sheet;
    if (sh?.type !== 'payment' || sh.finished || sh.checkoutPending || U.confirm) return;
    if (paymentStockHold(sh)) return saveStockIntent(sh);
    if (!currentPayment(sh)) return show('failure', paymentReviewMessage(sh));
    const quote = sh.opening, now = today(), { owner, day, cur, total } = quote;
    if (now !== quote.openedOn && !(approved?.sheet === sh && approved.date === now)) {
      const { payment, cashGiven } = sh;
      return ask('已跨日，請確認記帳日期', `目前 ${now}，這筆記在 ${day}，應收 ${money(total, cur)}。`,
        [{ label: `確認記在 ${day}`, run: () => {
          if (U.sheet === sh && sh.opening === quote && sh.payment === payment && sh.cashGiven === cashGiven) A.doCheckout({ sheet: sh, date: now });
        } }], '取消');
    }
    const book = SB();
    // 收銀先在副本結帳，待送寫入失敗時保留原購物車、庫存、會員、交易及異動。
    if (LIVE) S.sales = { ...book, products: book.products.map(p => ({ ...p })), members: [...book.members],
      movements: [...book.movements], sales: [...book.sales] };
    const sale = perform(() => checkout(U.cart, day, sh.payment, isMemberCardOn(owner) ? (coserMemberLookup(U.cartMember, U.cartMemberPick).id || U.cartMember) : '', U.cartDebtor, U.user, cur, 0, sh.cashGiven));
    if (!sale) { S.sales = book; return; }
    if (!LIVE) { resetCart(); sh.finished = sale; playLedgerSound('checkout'); return; }
    const op = liveSaleOp(sale);
    if (!liveStage([op])) {
      S.sales = book;
      show('failure', '收款未儲存，請檢查登入與裝置儲存空間。');
      return;
    }
    sale.pendingReceipt = op.opId;
    resetCart();
    sh.checkoutPending = sale;
    sh.checkoutOpId = op.opId;
    liveFlush();
  },

  // 今日菜單幣別、報表幣別（2026-10-27）
  openMenuCur() { U.sheet = { type: 'menuCur', day: selDay(), owner: U.user.id }; },
  setMenuCur(c) {
    const day = selDay();
    if (U.sheet?.type !== 'menuCur' || U.sheet.day !== day || U.sheet.owner !== U.user?.id) {
      U.sheet = null;
      return show('failure', '日期或帳號已變動，請重新確認。');
    }
    if (menuReadPending(U.user.coserID, day)) return show('failure', recheckCurrencyMessage);
    if (c === menuCurrencyOf(U.user.coserID, day)) { U.sheet = null; return; }
    if (!perform(() => setMenuCurrency(c, day, U.user))) return;
    U.sheet = null;
    const removed = U.cart.map(i => productByID(i.productID)).filter(p => p && priceIn(p, c) == null);
    U.cart = U.cart.filter(i => !removed.some(p => p.id === i.productID));
    const text = removed.length ? `改用${CUR[c].label}；${removed.map(p => p.name).join('、')}沒有${CUR[c].label}售價，已從購物車拿掉` : `今日菜單改用${CUR[c].label}（${CUR[c].symbol}）`;
    if (!LIVE) return show('info', text);
    menuNotices.set(pendingMenuOp(U.user.coserID, day), { owner: U.user, text });
    liveFlush();
  },
  reportCur(c) { U.reportCur = c; },

  // Coser 名冊（公司）
  openProfile(id) { U.sheet = { type: 'profile', id, password: '' }; if (LIVE) liveContractPhotos(id); },
  profAddPhotos(list) { perform(() => addContractPhotos(U.sheet.id, list, U.user), `已加入 ${list.length} 頁合約照片`); },
  profDelPhoto(pid) {
    const r = rosterProfile(U.sheet.id);
    if (LIVE && r && !r.photosLoaded && r.notionPhotos) { show('info', '有合約照片是直接在 Notion 上傳的，請到 Notion 刪除。'); return; }
    if (perform(() => removeContractPhoto(U.sheet.id, pid, U.user), '已刪除這頁合約照片') && LIVE && /^[0-9a-f]{32}$/.test(pid)) liveFetch(`/media/${pid}/delete`, {}).catch(() => { /* 照片留著沒關係，名冊已經拿掉 */ });
  },

  // 對帳
  openCash(kind) {
    const day = selDay(), cid = cashCoserID(), inf = dayInfo(day, cid);
    const v = kind === 'opening' ? inf?.openingCash : inf?.actualCash;
    U.sheet = { type: 'cash', kind, day, coserID: cid, owner: U.user.id, currency: menuCurrencyOf(cid, day),
      text: !SB().cashReview && v != null ? String(v) : '' };
  },
  saveCash() {
    const sh = U.sheet; if (sh?.type !== 'cash' || sh.text === '') return;
    const { day, coserID: cid, currency } = sh, amount = parseInt(sh.text, 10), opening = sh.kind === 'opening';
    if (sh.owner !== U.user?.id || cid !== cashCoserID() || currency !== menuCurrencyOf(cid, day)) {
      U.sheet = null;
      return show('failure', '帳本或幣別已變動，請重新確認。');
    }
    if (!perform(() => checkDayCurrency(cid, day, currency))) return;
    if (!stageMoney(() => setCash(sh.kind, day, cid, amount, U.user),
      () => ({ kind: 'cashBox', opId: liveOpID('cash'), '日期': day, CoserID: cid, expectedCurrency: currency, fields: { [opening ? '起始現金' : '收攤實點']: amount } }),
      { kind: 'cashBox', key: 'box-' + cid + '-' + day + '-' + sh.kind, field: opening ? 'openingCash' : 'actualCash', day, cid, amount, currency },
      '已記錄' + (opening ? '起始現金' : '收攤實點現金'))) return;
    U.sheet = null;
  },
  cashCoser(id) { U.cashCoserID = id; },
  openSettle(id) {
    const s = saleByID(id);
    if (s?.status !== 'outstanding' || collectionWaiting(id)) return show('failure', '款項已收或待核對，請勿重複收款。');
    U.sheet = { type: 'settle', saleID: id, amount: s.total, currency: s.currency, coserID: s.coserID };
  },
  settleWith(m) {
    if (!SALE_SETTLE_METHODS.includes(m)) { show('failure', '請選收款方式。'); return; }
    const sh = U.sheet;
    if (sh?.type !== 'settle') return;
    const { saleID: id, amount, currency, coserID } = sh;
    if (!currentCollection(sh, saleByID(id)) || collectionWaiting(id)) {
      U.sheet = null;
      show('failure', '金額已變動，請重新確認'); return;
    }
    if (!stageMoney(() => settle(id, m, U.user),
      () => ({ kind: 'settle', opId: liveOpID('settle'), expectedAmount: amount, '交易編號': id, '收款方式': PAY[m].label, '收款登記時間': isoTime(saleByID(id).settledAt) }),
      { kind: 'settle', key: 'settle-' + id, amount, currency, coserID, method: m }, '已登記收到（' + PAY[m].label + '）')) return;
    U.sheet = null;
  },

  // 服裝、紀錄
  costumeFilter(k) { U.costumeFilter = k; },
  locFilter(l) { U.locationFilter = !l || U.locationFilter === l ? null : l; },
  costumeReset() { U.costumeSearch = ''; U.costumeFilter = 'all'; U.locationFilter = null; },
  recordsKind(k) { U.recordsKind = k; if (!U.venueDay) U.venueDay = today(); },
  recordsTab(t) { U.recordsTab = t; },
  venueDayShift(n) { U.venueDay = addDays(U.venueDay || today(), +n); },
  venueDayToday() { U.venueDay = today(); },
  venueDetail(id) { U.sheet = { type: 'venueDetail', id }; },
  togglePast() { U.showPast = !U.showPast; },

  // 預約服裝
  openLend() {
    U.sheet = { type: 'lend', step: 1, selected: [], search: '', avail: 'all', start: null, due: null, month: today().slice(0, 7), warning: null, renterName: U.user.displayName, renterPhone: '', purpose: '拍攝', event: '' };
  },
  lendAvail(k) { U.sheet.avail = k; },
  lendMonth(n) { U.sheet.month = shiftMonth(U.sheet.month, +n); },
  // 點日曆：還沒選借用日、或兩個都選好了 → 重選借用日；只選了借用日 → 這次是歸還日
  lendPick(d) {
    const sh = U.sheet; sh.warning = null;
    if (sh.start && !sh.due && d >= sh.start) { const clash = lendClash(sh.selected, sh.start, d); if (clash) sh.warning = clash; else sh.due = d; }
    else { sh.start = d; sh.due = null; }
  },
  lendLen(n) {
    const sh = U.sheet; if (!sh.start) return;
    const due = addDays(sh.start, +n);
    if (due > latestBookable()) { sh.warning = `歸還日超過可以預約的範圍（${dayText(latestBookable())} 以前），請直接在日曆上點歸還日。`; return; }
    const clash = lendClash(sh.selected, sh.start, due);
    if (clash) sh.warning = clash; else { sh.warning = null; sh.due = due; }
  },
  lendNext() {
    const sh = U.sheet;
    if (sh.step === 1 && sh.selected.length) {
      // 換了服裝後，原本選的日子不能借了就清掉
      if (sh.start) { const clash = lendClash(sh.selected, sh.start, sh.due || sh.start); if (clash) { sh.start = null; sh.due = null; sh.warning = '換了服裝之後，原本的日子不能借了，請重新選。' + clash; } }
      sh.step = 2;
    } else if (sh.step === 2 && sh.start && sh.due) sh.step = 3;
  },
  lendBack() { U.sheet.step = Math.max(1, U.sheet.step - 1); },
  lendToggle(id) { const s = U.sheet.selected; const i = s.indexOf(id); if (i >= 0) s.splice(i, 1); else s.push(id); },
  lendRenter(i) { const r = recentRenters(U.user)[+i]; if (r) { U.sheet.renterName = r.name; U.sheet.renterPhone = r.phone || ''; } },
  lendPurpose(p) { U.sheet.purpose = p; },
  doLend() {
    const sh = U.sheet; const start = sh.start, due = sh.due; if (!start || !due) return;
    const what = sh.selected.length === 1 ? costumeDisplay(costumeByID(sh.selected[0])) : `${sh.selected.length} 套服裝`;
    const msg = diffDays(today(), start) > 0 ? `已預約 ${what}（${dayText(start)} 開始）` : `已登記借用 ${what}`;
    if (perform(() => lend(sh.selected, { name: sh.renterName, phone: sh.renterPhone }, start, due, { purpose: sh.purpose, event: sh.event }, U.user), msg)) U.sheet = null;
  },

  // 歸還、取消、恢復
  openReturn(id) { U.sheet = { type: 'return', loanID: id, checked: [], condition: null, note: '' }; },
  retCheck(i) { const sh = U.sheet; const c = costumeByID(loanByID(sh.loanID).costumeID); const a = c.accessories[+i]; const k = sh.checked.indexOf(a); if (k >= 0) sh.checked.splice(k, 1); else sh.checked.push(a); },
  retCond(k) {
    const sh = U.sheet; sh.condition = k;
    if (k === 'missingParts' && !sh.note) { const c = costumeByID(loanByID(sh.loanID).costumeID); const miss = c.accessories.filter(a => !sh.checked.includes(a)); if (sh.checked.length && miss.length) sh.note = '缺少：' + miss.join('、'); }
    if (k !== 'normal') focusAfter = 'f-sheet-note';
  },
  doReturn() { const sh = U.sheet; if (perform(() => confirmReturn(sh.loanID, sh.condition, sh.note, U.user), sh.condition === 'normal' ? '歸還完成，服裝可以再借用' : '歸還完成，服裝已暫停借用，整理好再恢復')) U.sheet = null; },
  askCancelLoan(id) { ask('確定要取消這筆服裝預約嗎？', null, [{ label: '取消預約', danger: true, run: () => perform(() => cancelLoan(id, U.user), '已取消預約') }], '不要'); },
  askResume(cid) { ask('確定這套服裝已整理好、可以再借用了嗎？', null, [{ label: '確定，恢復可借用', run: () => perform(() => resumeLending(cid, U.user), '已恢復可借用') }], '還沒有'); },

  // 預約場地
  openVenue() { U.sheet = { type: 'venue', day: today(), month: today().slice(0, 7), venue: 'studioA', start: null, end: null, note: '', done: null }; },
  vDay(d) { Object.assign(U.sheet, { day: d, start: null, end: null }); },
  vMonth(n) { U.sheet.month = shiftMonth(U.sheet.month, +n); },
  vVenue(v) { Object.assign(U.sheet, { venue: v, start: null, end: null }); },
  vSlot(h) {
    const sh = U.sheet; h = +h;
    if (sh.start == null) { sh.start = h; sh.end = h + 1; return; }
    if (h >= sh.start && venueFree(sh.venue, sh.day, sh.start, h + 1)) sh.end = h + 1; else { sh.start = h; sh.end = h + 1; }
  },
  doVenue() { const sh = U.sheet; const b = perform(() => bookVenue(sh.venue, sh.day, sh.start, sh.end, sh.note, U.user)); if (b) sh.done = b.id; },
  askCancelVenue(id) { const b = venueBooking(id); ask(`確定要取消 ${VENUES[b.venue].label} ${dayText(b.day)} ${vTime(b)} 嗎？`, null, [{ label: '取消預約', danger: true, run: () => { if (perform(() => cancelVenue(id, U.user), '已取消場地預約')) U.sheet = null; } }], '不要'); },

  // 商品
  openProductOrder, finishProductOrder,
  openProduct(pid, tid) { openProductForm(pid, tid); },
  openProductCat(cat) { openProductForm(null, null, cat); },
  pfCategory(c) { U.sheet.category = c; },
  pfItemTheme(tid) { const t = themeByID(tid); if (!t) return; U.sheet.name = (t.character || t.work || '') + (U.sheet.category || '').trim(); },
  pfDigital() { U.sheet.digital = !U.sheet.digital; },
  pfSave() {
    const sh = U.sheet, p = sh.productID && productByID(sh.productID);
    if (sh.productID && !p) return show('failure', recountMessage);
    if (p && (stockRecheck(p.id) || sh.observedProduct !== JSON.stringify([liveProductRow(p), p.themeID, p._productVersion]))) {
      return show('failure', '商品已異動，請同步後重新開啟並確認。');
    }
    const d = productDraft(sh);
    if (!d) return;
    if (p && priceWaiting(p.id) && CURRENCIES.some(c => (d.prices[c] ?? null) !== priceIn(p, c))) {
      return show('failure', '商品售價待核對，請同步後重新開啟並確認。');
    }
    if (!d.digital && sh.stock !== '' && (!/^[0-9]+$/.test(sh.stock) || !Number.isSafeInteger(d.stock))) return show('failure', '請輸入 0 以上的整數。');
    if (p && !d.digital && (sh.observedStock !== (p.stock ?? null) ||
        (d.stock !== sh.observedStock && (d.stock == null || !countIsCurrent(sh, p))))) return show('failure', recountMessage);
    const n = d.name.trim();
    if (perform(() => saveProduct(d, sh.productID, U.user), sh.productID ? `已更新「${n}」` : `已新增「${n}」`)) U.sheet = null;
  },
  pfDiscontinue() { const p = productByID(U.sheet.productID); const to = !p.discontinued; if (perform(() => { ownProduct(p.id, U.user).discontinued = to; }, to ? `「${p.name}」已停售` : `「${p.name}」恢復販售`)) U.sheet = null; },
  askDeleteProduct() { const p = productByID(U.sheet.productID); ask(`確定要刪除「${p.name}」嗎？`, '刪除後找不回來。過去的交易紀錄不受影響。', [{ label: '刪除', danger: true, run: () => { if (perform(() => { ownProduct(p.id, U.user); SB().products.splice(SB().products.indexOf(p), 1); }, `已刪除「${p.name}」`)) U.sheet = null; } }], '不要'); },
  resumeSale(id) { const p = productByID(id); perform(() => { ownProduct(id, U.user).discontinued = false; }, `「${p.name}」恢復販售`); },
  openRestock(id) { U.sheet = { type: 'restock', productID: id, text: '' }; },
  rsAdd(n) { U.sheet.text = String(parseInt(U.sheet.text || '0', 10) + +n); },
  doRestock() { const sh = U.sheet; const add = parseInt(sh.text || '0', 10); const p = productByID(sh.productID); const after = (p.stock ?? 0) + add; if (add > 0 && perform(() => restock(p.id, add, U.user), `「${p.name}」進貨 ${add} 件，現在 ${after} 件`)) U.sheet = null; },
  openCount(id) { const p = productByID(id); U.sheet = { type: 'count', productID: id, ...stockObservation(p), text: p.stock != null ? String(p.stock) : '' }; },
  cntStep(n) { U.sheet.text = String(Math.max(0, parseInt(U.sheet.text || '0', 10) + +n)); },
  doCount() {
    const sh = U.sheet, p = productByID(sh.productID), n = Number(sh.text);
    if (!/^[0-9]+$/.test(sh.text) || !Number.isSafeInteger(n)) return show('failure', '請輸入 0 以上的整數。');
    if (!countIsCurrent(sh, p)) return show('failure', recountMessage);
    if (perform(() => setStock(p.id, n, U.user), `已更新「${p.name}」庫存為 ${n} 件`)) U.sheet = null; },
  openSeries(id) { const t = themeByID(id); U.sheet = { type: 'series', themeID: id, work: t.work, character: t.character, tint: t.tintHex }; },
  sfTint(h) { U.sheet.tint = h; },
  saveSeries() { const sh = U.sheet; if (perform(() => updateTheme(sh.themeID, sh.work, sh.character, sh.tint, U.user), '已更新作品・角色')) U.sheet = null; },
  askDeleteSeries() { const t = themeByID(U.sheet.themeID); ask(`確定要刪除「${themeName(t)}」嗎？`, null, [{ label: '刪除', danger: true, run: () => { if (perform(() => deleteTheme(t.id, U.user), `已刪除「${themeName(t)}」`)) U.sheet = null; } }], '不要'); },

  // 會員
  toggleMemberCard() { const on = !memberCardOn(); if (on) SB().memberCard.add(U.user.coserID); else SB().memberCard.delete(U.user.coserID); show('success', on ? '已打開會員卡，「會員」在「更多」裡' : '已關閉會員卡，會員資料會保留'); if (!on && U.stack.some(e => e.section === 'members')) U.stack = []; },
  togglePushEnabled() { PUSH_PREFS.pushEnabled = !PUSH_PREFS.pushEnabled; render(); savePushPrefs(); },
  pushRegRetry() {
    if (!pushPlugin() || !canRegisterPush() || pushAttempt || !pushRegNeedsRetry()) return;
    lsSet(PUSH_REG_INFLIGHT_KEY, null);
    pushRegBlocked = false;
    return pushActivate();
  },
  togglePushSound() { if (!PUSH_PREFS.pushEnabled) return; PUSH_PREFS.soundEnabled = !PUSH_PREFS.soundEnabled; render(); savePushPrefs(); },
  openMember(id) { const m = id ? SB().members.find(x => x.id === id) : null; U.sheet = { type: 'member', memberID: m?.id ?? null, fanID: m?.fanID ?? '', nickname: m?.nickname ?? '', note: m?.note ?? '' }; },
  saveMember() { const sh = U.sheet; const ok = sh.memberID ? perform(() => updateMember(sh.memberID, sh.nickname, sh.note, U.user), '已更新會員資料') : perform(() => addMember(coserMemberLookup(sh.fanID, sh.pick).id || sh.fanID, sh.nickname, sh.note, U.user), r => `已新增會員 ${memberNoText(normalizeMemberNo(coserMemberLookup(sh.fanID, sh.pick).id || sh.fanID))}`); if (ok) U.sheet = null; },

  // 意見回饋
  openFeedback() { U.sheet = { type: 'feedback', text: '', sending: false, sent: false, error: null }; },
  sendFeedback() {
    const sh = U.sheet; const text = sh.text.trim(); if (!text || !FB.db) return;
    sh.sending = true; sh.error = null; sh.sent = false;
    const screen = U.user ? `${currentContent().title}・${U.user.displayName}` : '登入畫面';
    FB.db.collection('feedback').add({ text: text.slice(0, 2000), screen, dataset: U.dataset, wide: isWide(), at: new Date().toISOString() })
      .then(() => { if (U.sheet === sh) { sh.text = ''; sh.sent = true; } })
      .catch(err => { if (U.sheet === sh) sh.error = err?.code === 'invalid_argument' ? '這個連結沒有留言權限，請直接把意見傳給巧。' : '送出失敗，請稍後再試一次。'; })
      .finally(() => { sh.sending = false; render(); });
  }
};
// 女僕端的動作（2026-11-12）
Object.assign(A, {
  maidGo(s, tab) { if (s === 'mMsg' && tab) U.maidMsgTab = tab; A.jump(s); },
  pushMaidGuest(id) { push({ type: 'maidGuest', id }); },
  openGuestGroups() { U.sheet = { type: 'guestGroups', gname: '', gcolor: GUEST_GROUP_COLORS[0], editId: null }; },
  pickGroupColor(hex) { if (U.sheet?.type === 'guestGroups') U.sheet.gcolor = hex; },
  createGuestGroup() {
    const r = perform(() => orgCreateGroup(U.sheet?.gname, U.sheet?.gcolor, U.user), '已新增分組');
    if (r && U.sheet?.type === 'guestGroups') { U.sheet.gname = ''; U.sheet.gcolor = GUEST_GROUP_COLORS[0]; U.sheet.editId = null; }
  },
  editGuestGroup(id) { const g = guestGroupById(id); if (!g || U.sheet?.type !== 'guestGroups') return; U.sheet.editId = id; U.sheet.gname = g.name; U.sheet.gcolor = g.color; },
  cancelGroupEdit() { if (U.sheet?.type === 'guestGroups') { U.sheet.editId = null; U.sheet.gname = ''; U.sheet.gcolor = GUEST_GROUP_COLORS[0]; } },
  saveGuestGroup() {
    const r = perform(() => orgUpdateGroup(U.sheet?.editId, U.sheet?.gname, U.sheet?.gcolor, U.user), '已儲存分組');
    if (r && U.sheet?.type === 'guestGroups') { U.sheet.editId = null; U.sheet.gname = ''; U.sheet.gcolor = GUEST_GROUP_COLORS[0]; }
  },
  delGuestGroup(id) {
    const g = guestGroupById(id); if (!g) return;
    ask(`要刪除分組「${g.name}」嗎？`, '組裡的來賓會變成未分組，釘選不會被取消。', [{ label: '刪除', danger: true, run: () => perform(() => orgDeleteGroup(id, U.user), '已刪除分組') }], '取消');
  },
  maidGuestPin(memberID) {
    const now = guestMarkOf(memberID).pinned;
    perform(() => orgSetGuestPin(memberID, !now, U.user), now ? '已取消釘選' : '已釘選，之後會排在最上面');
  },
  maidGuestGroup(memberID, groupId) {
    perform(() => orgSetGuestGroup(memberID, groupId || null, U.user), groupId ? '已換分組' : '已移出分組');
  },
  pushMaidToggles(id) { push({ type: 'maidToggles', id }); },
  pushMaidInteract() { push({ type: 'maidInteract' }); },
  pushMaidComm(kind) { push({ type: 'maidComm', id: kind }); },
  pushMaidStory() { push({ type: 'maidStory' }); if (LIVE && !S.liveMaid && !LIVE.maidLoading) liveMaidLoad(); },
  maidCommRetry() { delete MAID_INCOME.error[U.maidCommMonth || today().slice(0, 7)]; }, // 清掉失敗紀錄，重畫時會再向後端要一次（審查 M-04）
  maidCommMonth(d) {
    const cur = U.maidCommMonth || today().slice(0, 7), [y, mo] = cur.split('-').map(Number);
    const nd = new Date(y, mo - 1 + (+d), 1), nmk = `${nd.getFullYear()}-${pad(nd.getMonth() + 1)}`;
    if (nmk > today().slice(0, 7)) return;
    U.maidCommMonth = nmk === today().slice(0, 7) ? null : nmk; render();
  },
  maidGuestZone(memberID, zone) {
    perform(() => orgSetGuestZone(memberID, zone || null, U.user), zone ? '已移到這個分區' : '已回到自動分區');
  },
  pushMaid(kind) { push({ type: kind }); },
  maidSchedTab(t) { U.maidSchedTab = t; },
  maidSchedMonth(n) { U.maidSchedMonth = shiftMonth(U.maidSchedMonth || msCalendarDay(nowMs()).slice(0, 7), +n); },
  maidMsgTab(t) { U.maidMsgTab = t; if (t === 'messages') { const m = myMaid(); if (m) markMessagesRead(m.id); } },
  maidRateNext() { const m = myMaid(); const v = m && pendingRatings(m.id)[0]; U.rateFlowDay = null; if (v) U.sheet = { type: 'maidRate', visitID: v.id }; },
  maidRateOpen(id) { U.rateFlowDay = null; U.sheet = { type: 'maidRate', visitID: id }; },
  maidMsgTabJump() { U.maidMsgTab = 'messages'; goSection('mMsg'); },
  maidRateLater() { if (U.sheet?.visitID) (U.rateSnooze ||= []).push(U.sheet.visitID); U.rateFlowDay = null; U.sheet = null; consumeRatingPrompt(); },
  maidRate(visitID, p) {
    const r = perform(() => rateVisit(visitID, +p, U.user), x => x.points ? `已給 ${guestName(x.memberID)} +${x.points}` : `${guestName(x.memberID)}：這次暫不給分`);
    if (!r) return;
    if (U.toast) U.toast.reportMember = r.memberID;
    if (U.sheet?.type === 'maidRate') { const m = myMaid(); const next = pendingRatings(m.id).find(v => !(U.rateSnooze || []).includes(v.id) && (!U.rateFlowDay || v.day === U.rateFlowDay)); if (!next) U.rateFlowDay = null; U.sheet = next ? { type: 'maidRate', visitID: next.id } : null; }
  },
  maidReport(memberID) {
    const name = guestName(memberID);
    askContact(`要舉報 ${name} 私下聯繫嗎？`, '請確定這位來賓真的有私下聯繫你（例如私訊要聯絡方式、約店外見面）。舉報會留下紀錄。', [{ label: '我確定，繼續', danger: true, run: () => {
      askContact(`確定後，你和 ${name} 的好感度會歸零`, '只會將這位來賓對你的好感歸零，無法復原。依好感開放的資格會重新判斷，既有拍立得和互動紀錄仍會保留。店員會看到舉報標記。', [{ label: '確定舉報，好感歸零', danger: true, run: () => perform(() => reportPrivateContact(memberID, U.user), '已舉報，好感已歸零') }], '先不要', memberID);
    } }], '取消', memberID);
  },
  maidToggle(memberID, itemID) { const m = myMaid(); if (!m) return; const on = !interactOn(m.id, memberID, itemID); perform(() => setInteract(memberID, itemID, on, U.user), on ? '已開放' : '已關閉（來賓只看到剪影）'); },
  maidMenuToggle(itemID) { const m = myMaid(); if (!m) return; const on = !maidMenuHas(itemID); perform(() => setInteractMenu(itemID, on, U.user), on ? '已放進你的清單' : '已移出你的清單'); },
  openMaidLetter(id) {
    if (!ownMaidLetter(id)) return;
    U.sheet = { type: 'maidLetter', id };
  },
  maidLetterDone(id) { if (perform(() => replyLetter(id, U.user), l => `已回信，蓋${stampText(l.stamp)}`)) U.sheet = null; },
  openMaidMsg(id) { const x = MS().messages.find(m => m.id === id); if (x) x.read = true; U.sheet = { type: 'maidMsg', id, reply: '' }; },
  maidMsgReply(id) { if (perform(() => replyMessage(id, U.sheet.reply, U.user), '已送出回覆')) U.sheet = null; },
  openRankTable() { U.sheet = { type: 'rankTable' }; },
  maidStoryPost() { if (perform(() => postStory(U.maidStoryDraft, U.user), `已發布限動（${STORY_LEVEL_TEXT}的好友看得到）`)) U.maidStoryDraft = null; },
  maidStoryDelete(id) { ask('要刪除這則限動嗎？', null, [{ label: '刪除', danger: true, run: () => perform(() => deleteStory(id, U.user), '已刪除') }]); },
  maidTest(kind) {
    if (kind === 'checkout') { const v = perform(() => maidTestCheckout(U.user)); if (v) U.sheet = { type: 'maidRate', visitID: v.id }; return; }
    if (kind === 'message') { perform(() => maidTestMessage(U.user), '收到一則付費訊息'); return; }
    perform(() => maidTestLetter(kind, U.user), `收到一封${kind}`);
  }
});
// 個人畫面以這次登入所對應的在職女僕為準。總覽與每次操作回傳的總覽都要重新核對。
function maidInteractionID() {
  if (!LIVE?.token || LIVE.mustChange || !isMaidUser() || isReviewStaff()) return null;
  return myMaid()?.id || null;
}
function ownMaidRow(row, id = maidInteractionID()) {
  return !!id && !!row && typeof row === 'object' &&
    [row.coserID, row.CoserID].every(x => x == null || String(x).toLowerCase() === U.user?.coserID?.toLowerCase()) &&
    [row.maidID, row.maidId, row.assignedMaidID, row.assignedMaidId, row['女僕ID']].every(x => x == null || x === id);
}
function ownMaidOverview(data) {
  const id = maidInteractionID(), owner = data?.maid;
  return !!id && owner?.maidID === id && ownMaidRow(owner, id) &&
    (owner.coserID == null || String(owner.coserID).toLowerCase() === U.user.coserID.toLowerCase());
}
function personalOverview(data) {
  if (!ownMaidOverview(data)) return null;
  const id = data.maid.maidID;
  const own = x => ownMaidRow(x, id);
  const rows = list => Array.isArray(list) ? list.filter(own) : [];
  const services = list => rows(list).map(({ linePhoto, ...task }) => task);
  const out = {
    maid: data.maid, generatedAt: data.generatedAt, ratingPrompt: data.ratingPrompt === true,
    guests: rows(data.guests).map(g => ({ ...g, history: rows(g.history),
      spendDays: rows(g.spendDays).map(d => ({ ...d, lines: rows(d.lines) })) })),
    guestGroups: rows(data.guestGroups), pending: rows(data.pending), toggles: rows(data.toggles),
    letters: rows(data.letters), messages: rows(data.messages), stories: rows(data.stories),
    chekiDeliveries: rows(data.chekiDeliveries), interactMenu: (Array.isArray(data.interactMenu) ? data.interactMenu : []).filter(v => typeof v === 'string'),
    interactTiers: (Array.isArray(data.interactTiers) ? data.interactTiers : []).map(t => ({ tier: +t.tier || 0, level: t.level, score: t.score, items: (Array.isArray(t.items) ? t.items : []).filter(v => typeof v === 'string'), prices: t.prices && typeof t.prices === 'object' ? { ...t.prices } : {} })),
    levels: rows(data.levels), income: data.income ? personalIncomeRows(data.income, myMaid()) : null,
    todos: { seats: rows(data.todos?.seats), services: services(data.todos?.services), unfinished: services(data.todos?.unfinished) }
  };
  if (Array.isArray(data.reportedContactCodes)) {
    const visible = new Set([out.guests, out.pending, out.letters, out.messages, out.todos.services,
      out.todos.seats, out.todos.unfinished, out.chekiDeliveries].flat().map(r => r.memberCode).filter(Boolean));
    out.reportedContactCodes = data.reportedContactCodes.filter(code => visible.has(code));
  }
  return out;
}
let maidTodoRevision = 0;
function refreshMaidTodos(afterCancellation = false) {
  ++maidTodoRevision;
  LIVE.maidLoading = false;
  return liveMaidLoad(afterCancellation);
}
async function liveMaidLoad(afterCancellation = false) {
  const started = maidTodoRevision;
  // 取消待辦期間保留連點鎖，仍須重新核對本人待辦。
  if (!maidInteractionID() || LIVE.maidLoading || (LIVE.maidBusy && afterCancellation !== true)) return;
  const login = U.user, token = LIVE.token;
  const current = () => started === maidTodoRevision && login === U.user && token === LIVE.token;
  LIVE.maidLoading = true;
  try {
    const data = await liveFetch('/link/maid/overview');
    if (!current()) return;
    const mine = personalOverview(data);
    if (!mine) { S.liveMaid = null; show('failure', '無法核對女僕帳號，請重新整理。'); return; }
    S.liveMaid = hidePendingDone(mine); LIVE.link = true; noteMaidTodos(S.liveMaid.todos, false);
    if (mine.ratingPrompt && U.ratingPromptDay !== today()) { U.ratingPromptDay = today(); checkoutRatingPrompt(); }
    return true;
  } catch (e) {
    if (!current()) return;
    if (e.status === 404 || e.status === 403) {
      clearPersonalMedia(); LIVE.link = false;
      U.sheet = U.confirm = null; U.stack = []; U.section = 'mHome';
      Object.assign(MAID_INCOME, { user: null, maidID: null, byMonth: {}, loading: {}, error: {} });
    }
    if (!S.liveMaid) show('failure', liveMessage(e));
  } finally {
    if (started === maidTodoRevision && login === U.user) {
      LIVE.maidLoading = false; LIVE.maidAt = Date.now(); render();
    }
  }
}
// 待辦點完成馬上消失（2026-12-12 Yume）：先從畫面拿掉（記在 MAID_PENDING_DONE，之後抓回來的總覽也先濾掉），
// 再排隊送後端；前一筆還在送就等它（最多 15 秒）；送失敗就把這筆放回來（重抓總覽）並提示再按一次。
const MAID_PENDING_DONE = new Set();
function hidePendingDone(m) {
  if (!m?.todos || !MAID_PENDING_DONE.size) return m;
  const keep = x => !MAID_PENDING_DONE.has(x.id);
  return { ...m, todos: { ...m.todos, services: (m.todos.services || []).filter(keep), unfinished: (m.todos.unfinished || []).filter(keep) } };
}
async function maidDoneOptimistic(id, path, body, ok, after) {
  const todos = LMx()?.todos;
  if (!id || !todos || MAID_PENDING_DONE.has(id)) return;
  const row = [...(todos.services || []), ...(todos.unfinished || [])].find(r => r.id === id);
  if (!ownMaidRow(row) || !['basic','interact','addon'].includes(row.kind) ||
      path !== '/link/maid/' + row.kind + '-done' || (body.detailId || body.orderId) !== id ||
      (row.doneKey && body.doneKey !== row.doneKey)) return;
  const login = U.user, token = LIVE.token, owner = maidInteractionID();
  MAID_PENDING_DONE.add(id); S.liveMaid = hidePendingDone(S.liveMaid); render();
  for (let i = 0; i < 75 && login === U.user && LIVE.maidBusy; i++) await new Promise(r => setTimeout(r, 200));
  if (login !== U.user) return;
  if (token !== LIVE.token || maidInteractionID() !== owner || !LMx() || LIVE.maidBusy) {
    MAID_PENDING_DONE.delete(id); show('failure', '這筆尚未送出，請重新整理待辦。'); liveMaidLoad(); return;
  }
  let failed = false;
  await liveMaidCall(path, body, ok, after || null, () => { failed = true; });
  if (login !== U.user) return;
  MAID_PENDING_DONE.delete(id);
  if (failed) liveMaidLoad();
}
async function liveMaidCall(path, body, ok, after, onFail) {
  if (!LMx() || LIVE.maidBusy || !path.startsWith('/link/maid/')) return;
  if (body.memberCode && !liveG(body.memberCode) &&
      !(path === '/link/maid/conversation-mute' && LMx().messages?.some(m => m.memberCode === body.memberCode))) return;
  const login = U.user, token = LIVE.token, owner = maidInteractionID();
  const current = () => login === U.user && token === LIVE.token && owner === maidInteractionID();
  // 先前已在途的讀取不能覆蓋這次寫入的結果。
  ++maidTodoRevision; LIVE.maidLoading = false;
  LIVE.maidBusy = true; render();
  try {
    const r = await liveFetch(path, body);
    if (!current()) return;
    // 只有限動及靜音會回傳局部結果。任何其他操作都必須取得同一位女僕的完整總覽。
    const story = path === '/link/maid/story' || path === '/link/maid/story-delete';
    if (r?.maid && !ownMaidOverview(r)) throw Object.assign(Error('無法核對女僕帳號。'), { status: 403 });
    const next = story && Array.isArray(r?.stories) ? { ...LMx(), stories: r.stories }
      : path === '/link/maid/conversation-mute' && r?.ok === true ? LMx() : r;
    const mine = personalOverview(next);
    if (!mine) throw Object.assign(Error('無法核對操作結果，請重新整理。'), { status: 502 });
    S.liveMaid = hidePendingDone(mine); LIVE.maidAt = Date.now();
    noteMaidTodos(S.liveMaid.todos, true);
    if (ok) show('success', typeof ok === 'function' ? ok() : ok);
    if (after) after();
  } catch (e) {
    if (!current()) return;
    show('failure', liveMessage(e) + ' 請核對最新資料後再試。');
    if (onFail) { LIVE.maidBusy = false; onFail(e); }
  } finally {
    if (login === U.user) { LIVE.maidBusy = false; render(); }
  }
}
function liveMaidTick() {
  if (!maidInteractionID() || LIVE.link === false || LIVE.maidLoading || LIVE.maidBusy) return;
  if (!LIVE.maidAt || Date.now() - LIVE.maidAt > 30000) liveMaidLoad();
}
// ---------- 全店待辦總數（女僕座位圖橫幅，2026-12-10 Yume 更正） ----------
// 橫幅數字是全店總筆數不是她本人的：後端 GET /link/maid/store-todo-count 用跟個人總覽同一套
// 組裝彙總（店內區只算一次＋互動區逐位女僕加總），只回 { seats, services, total } 不回明細，
// 可見範圍與舊版橫幅的全店待核銷數字同級。抓取失敗保留上次數字，不讓橫幅閃爍歸零。
const STORE_TODO_COUNT = { total: null, loading: false, lastTry: 0 };
async function loadStoreTodoCount() {
  if (!LIVE?.token || !isMaidUser() || STORE_TODO_COUNT.loading) return;
  const login = U.user;
  STORE_TODO_COUNT.loading = true; STORE_TODO_COUNT.lastTry = nowMs();
  try { const r = await liveFetch('/link/maid/store-todo-count'); if (typeof r?.total === 'number') STORE_TODO_COUNT.total = r.total; }
  catch (e) { /* 失敗保留上次數字 */ }
  finally { if (login === U.user) { STORE_TODO_COUNT.loading = false; if (seatMapOpen()) render(); } }
}
// 付費訊息語音錄製（2026-12-10）：按下錄音鈕才 getUserMedia（權限時機）；MediaRecorder 錄音、
// mimeType 優先 audio/mp4、退 audio/webm（後端兩者都收）；停錄後組 dataUrl 上傳 message-media 帶 durationMs。
const MSG_REC = { recorder: null, stream: null, timer: null, sheet: null };
let personalVoicePreview = null;
function discardVoicePreview() {
  if (personalVoicePreview) URL.revokeObjectURL(personalVoicePreview.url);
  personalVoicePreview = null;
}
function cancelPersonalRecording() {
  const { recorder, stream, timer, sheet } = MSG_REC;
  Object.assign(MSG_REC, { recorder: null, stream: null, timer: null, sheet: null });
  clearInterval(timer);
  if (sheet) sheet.recording = false;
  if (recorder) {
    recorder.ondataavailable = recorder.onstop = recorder.onerror = null;
    try { if (recorder.state !== 'inactive') recorder.stop(); } catch (_) {}
  }
  stream?.getTracks().forEach(track => track.stop());
}
function personalMediaGuard() {
  if (MSG_REC.sheet && (MSG_REC.sheet !== U.sheet || !LMx())) cancelPersonalRecording();
  if (personalVoicePreview && (personalVoicePreview.sheet !== U.sheet || !LMx() ||
      U.sheet?.attach?.preview !== personalVoicePreview.url)) discardVoicePreview();
}
function clearPersonalMedia() {
  ++maidTodoRevision;
  pendingGuestGroup = null;
  MAID_PENDING_DONE.clear();
  maidTodoBaseline = maidTodoOwner = null;
  TODO_PROBE.maid = null;
  cancelPersonalRecording();
  discardVoicePreview();
  U.maidStoryDraft = null;
  S.liveMaid = null;
  if (LIVE) Object.assign(LIVE, { maidBusy: false, maidLoading: false, maidAt: null });
}
function mayAttach(sh) {
  if (!sh || sh !== U.sheet || !LMx()) return false;
  if (sh.type === 'chekiDeliver') return pendingChekis().some(x => x.id === sh.id);
  const msg = sh.type === 'maidMsg' && msMsg(sh.id);
  return !!msg && !msg.reply && !msg.replyMedia;
}
async function startMsgRecording() {
  const sh = U.sheet;
  if (sh?.type !== 'maidMsg' || !mayAttach(sh) || sh.attachBusy || MSG_REC.sheet) return;
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { sh.micDenied = true; render(); return; }
  const login = U.user, token = LIVE.token;
  const current = () => U.user === login && token === LIVE.token && MSG_REC.sheet === sh && mayAttach(sh);
  MSG_REC.sheet = sh;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (!current()) { stream.getTracks().forEach(t => t.stop()); if (MSG_REC.sheet === sh) cancelPersonalRecording(); return; }
    MSG_REC.stream = stream;
    const mime = ['audio/mp4', 'audio/webm'].find(m => MediaRecorder.isTypeSupported(m));
    const rec = MSG_REC.recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    const chunks = [], started = Date.now();
    rec.ondataavailable = e => { if (current() && e.data?.size) chunks.push(e.data); };
    rec.onerror = () => { if (MSG_REC.recorder === rec) { cancelPersonalRecording(); sh.micDenied = true; render(); } };
    rec.onstop = () => {
      if (MSG_REC.recorder !== rec) return;
      const keep = current();
      cancelPersonalRecording();
      if (keep) void finishMsgRecording(sh, new Blob(chunks, { type: mime || 'audio/webm' }), Math.min(180000, Date.now() - started));
    };
    rec.start();
    sh.micDenied = false; sh.recording = true; sh.recSec = 0;
    MSG_REC.timer = setInterval(() => {
      if (MSG_REC.recorder !== rec) return;
      if (!current()) { cancelPersonalRecording(); return; }
      sh.recSec = Math.floor((Date.now() - started) / 1000);
      if (sh.recSec >= 180) stopMsgRecording();
      render();
    }, 500);
  } catch (e) {
    if (MSG_REC.sheet !== sh) return;
    cancelPersonalRecording(); sh.micDenied = true;
  }
  render();
}
function stopMsgRecording() { if (MSG_REC.recorder && MSG_REC.recorder.state !== 'inactive') MSG_REC.recorder.stop(); }
async function finishMsgRecording(sh, blob, durationMs) {
  if (!blob.size || !mayAttach(sh)) { render(); return; }
  const login = U.user, token = LIVE.token;
  const current = () => login === U.user && token === LIVE.token && mayAttach(sh);
  sh.attachBusy = true; render();
  try {
    const dataUrl = await new Promise(res => {
      const r = new FileReader(); r.onload = () => res(r.result); r.onerror = r.onabort = () => res(null); r.readAsDataURL(blob);
    });
    if (!current()) return;
    if (!dataUrl) { show('failure', '這段語音讀不到，請重錄一次。'); return; }
    const up = await liveFetch('/link/maid/message-media', { dataUrl, durationMs });
    if (!current()) return;
    if (!up?.mediaId) throw Error();
    discardVoicePreview();
    const preview = URL.createObjectURL(blob);
    personalVoicePreview = { sheet: sh, url: preview };
    sh.attach = { kind: 'audio', mediaId: up.mediaId, preview, durationMs };
  } catch (err) { if (current()) show('failure', liveMessage(err)); }
  finally { if (sh === U.sheet && login === U.user) { sh.attachBusy = false; render(); } }
}
const LIVE_MAID_ACTIONS = {
  maidFirstRate(visitID, p) {
    const v = msVisit(visitID), points = Number(p), login = U.user;
    if (maidBusy() || v?.firstTime !== true || p == null || p === '' || !Number.isInteger(points) || points < 0 || points > 20) return;
    askContact(`確定給 ${guestName(v.memberID)} 初見 ${points} 分？`,
      points ? '送出後，這次來店就不能再改分。' : '「暫不給分」會記錄 0 分並完成初見評分，下次只能加 0–3 分。',
      [{ label: '確認送出', run: () => {
        if (login !== U.user) return;
        if (msVisit(visitID)?.memberID !== v.memberID) return show('info', '待給分名單已更新，請重新確認。');
        A.maidRate(visitID, points, true);
      } }], '重選', v.memberID);
  },
  maidRate(visitID, p, firstTime = false) {
    const v = msVisit(visitID);
    if (!v || v.firstTime !== firstTime) { show('info', '待給分名單已更新，請重新確認。'); return; }
    if (p == null || p === '' || !Number.isInteger(+p) || +p < 0 || +p > (firstTime ? 20 : 3)) return;
    const code = v.memberID, name = guestName(code);
    const message = firstTime ? `${name} 的初見評分已記錄為 ${p} 分`
      : +p ? `已給 ${name} +${+p}` : `${name}：這次暫不給分`;
    liveMaidCall('/link/maid/rate', { seatRecordId: visitID, points: +p }, message, () => {
      if (U.toast) U.toast.reportMember = code;
      if (U.sheet?.type === 'maidRate') { const next = pendingRatings(myMaid()?.id).find(v => !(U.rateSnooze || []).includes(v.id) && (!U.rateFlowDay || v.day === U.rateFlowDay)); if (!next) { U.rateFlowDay = null; consumeRatingPrompt(); } U.sheet = next ? { type: 'maidRate', visitID: next.id } : null; }
    }, e => { if (e.code === 'bad_points' || e.code === 'not_pending') liveMaidLoad(); });
  },
  maidReport(memberID) {
    const name = guestName(memberID);
    askContact(`要舉報 ${name} 私下聯繫嗎？`, '請確定這位來賓真的有私下聯繫你（例如私訊要聯絡方式、約店外見面）。舉報會留下紀錄。', [{ label: '我確定，繼續', danger: true, run: () => {
      askContact(`確定後，你和 ${name} 的好感度會歸零`, '只會將這位來賓對你的好感歸零，無法復原。依好感開放的資格會重新判斷，既有拍立得和互動紀錄仍會保留。店員會看到舉報標記。', [{ label: '確定舉報，好感歸零', danger: true, run: () => liveMaidCall('/link/maid/report', { memberCode: memberID, opId: 'r' + Date.now().toString(36) + rid() }, '已舉報，好感已歸零') }], '先不要', memberID);
    } }], '取消', memberID);
  },
  maidToggle(memberID, itemID) {
    const m = myMaid(); if (!m) return;
    const on = !interactOn(m.id, memberID, itemID), item = interactMenuNow().flatMap(x => x.items).find(i => i.id === itemID)?.name;
    liveMaidCall('/link/maid/toggle', { memberCode: memberID, item, on }, on ? '已開放' : '已關閉（來賓只看到剪影）');
  },
  maidMenuToggle(itemID) {
    const m = myMaid(); if (!m) return;
    const on = !maidMenuHas(itemID), item = menuItemName(itemID);
    liveMaidCall('/link/maid/interact-menu', { item, on }, on ? '已放進你的清單' : '已移出你的清單');
  },
  maidInteractDone(id) { maidDoneOptimistic(id, '/link/maid/interact-done', { orderId: id }, '專屬互動已完成'); },
  maidBasicDone(id) { maidDoneOptimistic(id, '/link/maid/basic-done', { orderId: id }, '基礎互動已完成'); },
  // 2026-12-11 修復（終審 F-N2）：取消後不能復原，先跳確認，確定才取消（原本點一下就生效）
  maidBasicCancel(id) { askServiceCancel('basic', id); },
  maidUnfinishedDone(kind, id, doneKey) { if (kind === 'basic') maidDoneOptimistic(id, '/link/maid/basic-done', { orderId: id }, '已補做完成'); else if (kind === 'interact') maidDoneOptimistic(id, '/link/maid/interact-done', { orderId: id }, '已補做完成'); else maidDoneOptimistic(id, '/link/maid/addon-done', { detailId: id, doneKey }, '已補做完成'); },
  maidAddonDone(id, _, doneKey) { maidDoneOptimistic(id, '/link/maid/addon-done', { detailId: id, doneKey }, '加購已完成'); },
  maidLetterDone(id) {
    const l = ownMaidLetter(id), sh = U.sheet;
    if (sh?.type !== 'maidLetter' || sh.id !== id || !l || !['待回信', '待寫信'].includes(l.status)) return;
    if (l.status === '待寫信' && l.kind !== '信紙') return;
    liveMaidCall('/link/maid/letter-reply', { letterId: id },
      l.status === '待寫信' ? '已寫好，下次上班請把信帶來交給店員寄存。' :
        () => `已回信，蓋${stampText(msLetter(id)?.stamp ?? 0)}`, () => { if (U.sheet === sh) U.sheet = null; });
  },
  openMaidMsg(id) {
    const x = msMsg(id); if (!x) return;
    U.sheet = { type: 'maidMsg', id, reply: '' };
    if (!x.read) liveMaidCall('/link/maid/messages-read', {});
  },
  maidMsgReply(id) {
    const sh = U.sheet;
    if (sh?.type !== 'maidMsg' || sh.id !== id || !mayAttach(sh) || sh.recording || sh.attachBusy || MSG_REC.sheet) return;
    const body = { messageId: id, text: (sh.reply || '').trim() };
    if (sh.attach?.mediaId) body.mediaId = sh.attach.mediaId;
    if ((!body.mediaId && !body.text) || body.text.length > 70) return;
    liveMaidCall('/link/maid/message-reply', body, '已送出回覆', () => { if (sh === U.sheet) U.sheet = null; });
  },
  maidMsgAttachClear() {
    if (U.sheet?.type === 'maidMsg') { discardVoicePreview(); U.sheet.attach = null; }
  },
  // 每次確認都重新核對名下待辦和原始附件，避免遲來的確認把另一張照片交給新來賓。
  openChekiDeliver(itemId) {
    if (!pendingChekis().some(x => x.id === itemId)) return;
    U.sheet = { type: 'chekiDeliver', id: itemId, text: '', attach: null, attachBusy: false };
  },
  chekiAttachClear() { const sh = U.sheet; if (sh?.type === 'chekiDeliver' && !maidBusy()) sh.attach = null; },
  chekiDeliverAsk() {
    const sh = U.sheet;
    if (sh?.type !== 'chekiDeliver' || !mayAttach(sh) || sh.attachBusy || !sh.attach?.mediaId || maidBusy()) return;
    const text = (sh.text || '').trim(); if (text.length > 70) return;
    const x = pendingChekis().find(v => v.id === sh.id), name = x.name || '這位來賓';
    const login = U.user, token = LIVE.token, mediaId = sh.attach.mediaId;
    askContact('要交付這張照片嗎？', `送出後${name}會馬上收到，這一張線上拍立得就核銷了，不能換照片。`, [{ label: '交付', run: () => {
      if (login !== U.user || token !== LIVE.token || U.sheet !== sh || sh.attachBusy || mediaId !== sh.attach?.mediaId ||
          text !== (sh.text || '').trim() || !pendingChekis().some(v => v.id === x.id && v.memberCode === x.memberCode)) return;
      const body = { chekiItemId: x.id, mediaId }; if (text) body.text = text;
      liveMaidCall('/link/maid/cheki-deliver', body, `已交付給${name}`, () => { if (U.toast) U.toast.reportMember = x.memberCode; if (U.sheet === sh) U.sheet = null; });
    } }], '取消', x.memberCode);
  },
  maidMsgRecStart() { startMsgRecording(); },
  maidMsgRecStop() { stopMsgRecording(); },
  maidMsgMute(id) { const x = msMsg(id); if (!x) return; const cur = liveG(x.memberID)?.muted === true; liveMaidCall('/link/maid/conversation-mute', { memberCode: x.memberID, muted: !cur }, cur ? '已取消靜音' : '已靜音這個對話', () => { const g = (LMx()?.guests || []).find(g => g.memberCode === x.memberID); if (g) g.muted = !cur; }); },
  maidMsgTab(t) { U.maidMsgTab = t; if (t === 'messages' && myMessages(myMaid()?.id).some(x => !x.read)) liveMaidCall('/link/maid/messages-read', {}); },
  maidStoryPost() {
    const d = U.maidStoryDraft; if (!d || typeof d !== 'object' || !d.url) { show('info', d ? '照片還在上傳，請稍等一下。' : '請先選一張照片。'); return; }
    liveMaidCall('/link/maid/story', { storyId: 'ST' + Date.now().toString(36) + rid(), photoUrl: d.url }, `已發布限動（${STORY_LEVEL_TEXT}的好友看得到）`, () => { U.maidStoryDraft = null; });
  },
  maidStoryDelete(id) {
    const login = U.user;
    ask('要刪除這則限動嗎？', null, [{ label: '刪除', danger: true, run: () => {
      if (login === U.user && LMx()?.stories.some(r => r.storyID === id)) liveMaidCall('/link/maid/story-delete', { storyId: id }, '已刪除');
    } }]);
  },
  createGuestGroup() {
    const sh = U.sheet; if (!sh) return;
    const name = (sh.gname || '').trim();
    if (!name || [...name].length > 12) { show('failure', '分組名稱要 1–12 字。'); return; }
    liveMaidCall('/link/maid/group-create', { name, color: sh.gcolor }, '已新增分組', () => { if (U.sheet?.type === 'guestGroups') { U.sheet.gname = ''; U.sheet.editId = null; } });
  },
  saveGuestGroup() {
    const sh = U.sheet; if (!sh?.editId || !guestGroupById(sh.editId)) return;
    const name = (sh.gname || '').trim();
    if (!name || [...name].length > 12) { show('failure', '分組名稱要 1–12 字。'); return; }
    liveMaidCall('/link/maid/group-update', { groupId: sh.editId, name, color: sh.gcolor }, '已儲存分組', () => { if (U.sheet?.type === 'guestGroups') { U.sheet.editId = null; U.sheet.gname = ''; } });
  },
  delGuestGroup(id) {
    const g = guestGroupById(id); if (!g) return;
    ask(`要刪除分組「${g.name}」嗎？`, '組裡的來賓會變成未分組，釘選不會被取消。', [{ label: '刪除', danger: true, run: () => liveMaidCall('/link/maid/group-delete', { groupId: id }, '已刪除分組') }], '取消');
  },
  maidGuestPin(memberID) {
    const now = guestMarkOf(memberID).pinned;
    liveMaidCall('/link/maid/guest-pin', { memberCode: memberID, pinned: !now }, now ? '已取消釘選' : '已釘選，之後會排在最上面');
  },
  async maidGuestGroup(memberID, groupId) {
    if (!LMx() || LIVE.maidBusy || (groupId && !guestGroupById(groupId))) return;
    const target = groupId || null, g = liveG(memberID);
    if (!g || (g.groupId ?? null) === target) return;
    const edit = { login: U.user, id: memberID, target };
    pendingGuestGroup = edit;
    ++maidTodoRevision; LIVE.maidLoading = false;
    LIVE.maidBusy = true;
    render();
    try {
      const reply = personalOverview(await liveFetch('/link/maid/guest-group', { memberCode: memberID, groupId: target }));
      if (pendingGuestGroup !== edit || U.user !== edit.login) return;
      const row = reply?.guests?.find(x => x.memberCode === memberID);
      if (!reply?.maid || !row || row.groupId !== target || (target && !reply.guestGroups?.some(x => x.id === target))) {
        show('failure', '分組未獲確認，已恢復原顯示。請重新整理。');
        return;
      }
      S.liveMaid = hidePendingDone(reply);
      LIVE.maidAt = Date.now();
      noteMaidTodos(S.liveMaid.todos, true);
      show('success', target ? '已換分組' : '已移出分組');
    } catch (e) {
      if (U.user === edit.login) show('failure', '分組未獲確認，已恢復原顯示。' + liveMessage(e));
    } finally {
      if (pendingGuestGroup === edit) pendingGuestGroup = null;
      if (U.user === edit.login) { LIVE.maidBusy = false; render(); }
    }
  },
  maidGuestZone(memberID, zone) {
    liveMaidCall('/link/maid/guest-zone', { memberCode: memberID, zone: zone || null }, zone ? '已移到這個分區' : '已回到自動分區');
  },
  maidRefresh() { loadSeatRedeems(true); liveRefresh(false); liveMaidLoad(); }
};
for (const [k, fn] of Object.entries(LIVE_MAID_ACTIONS)) { const local = A[k]; A[k] = (...args) => (LIVE ? fn(...args) : local ? local(...args) : undefined); }

/** 給分提醒改制（2026-12-04 定案）：不再登入／重整就跳出給分視窗；
    改成女僕打卡下班後才跳今天的（見 checkoutRatingPrompt）。平常待給分留在女僕首頁待辦，隨時補評。
    2026-12-09 觸發點搬家：打卡只能在店家 iPad 用生日進行，本人下班成功後後端在總覽帶
    ratingPrompt 旗標，liveMaidLoad 讀到旗標才跳（見 liveMaidLoad）；經理代下班後端不立旗標、不觸發。
    本函式保留為登入時的空操作（真正的觸發在 liveMaidLoad 完成後）。 */
function maidAutoPrompt() { }

/** 消耗後端下班評分提示旗標（POST /link/maid/rating-prompt-done）：評完或按「稍後再評」後呼叫，
    同一個下班在別的裝置／下次開啟不再重複跳；失敗就算了（旗標還在也只是再提醒一次） */
function consumeRatingPrompt() {
  if (!LMx()?.ratingPrompt) return;
  S.liveMaid.ratingPrompt = false;
  liveFetch('/link/maid/rating-prompt-done', {}).catch(() => {});
}

/** 下班後一次評分（2026-12-04 定案，觸發點 2026-12-09 改為 iPad 生日下班的後端旗標）：
    今天還有客人沒給分才跳出流程，一次評完今天的；沒有就不打擾。「稍後」可跳過，待給分留在女僕首頁待辦補評 */
function checkoutRatingPrompt() {
  if (!isMaidUser() || U.sheet || U.confirm) return;
  const m = myMaid(); if (!m) return;
  const t = today();
  const v = pendingRatings(m.id).filter(x => x.day === t).find(x => !(U.rateSnooze || []).includes(x.id));
  if (v) { U.rateFlowDay = t; U.sheet = { type: 'maidRate', visitID: v.id }; }
}
function maidBadge(s) {
  if (!isMaidUser()) return 0;
  const m = myMaid(); if (!m) return 0;
  if (s === 'mHome') { const t = LIVE ? LMx()?.todos : null; return t ? (t.seats?.length || 0) + (t.services?.length || 0) + (t.unfinished?.length || 0) + pendingRatings(m.id).length : pendingRatings(m.id).length; }
  if (s === 'mMsg') return pendingLetters(m.id).length + myMessages(m.id).filter(x => !x.read).length;
  return 0;
}

// 切換工作階段後不套用舊畫面的差異。女僕個人頁分開比對本人排班與店務，互動以本人端點直接送出。
let liveDepth = 0;
/** 接資料庫時執行一個會改資料的動作：前後各比對一次，改了什麼就送什麼；只算最外層那一次 */
function liveTrack(fn, self, args = [], stagesShop = false) {
  const u = U.user, r = u?.role, shop = !!shopLiveRole(u);
  if (!LIVE || liveDepth || !(r === 'coser' || r === 'company' || shop) || !LIVE.token) return fn.apply(self, args);
  if (ledgerPersonal(u)) {
    const stage = shop && !stagesShop && !maidDutyBlocked();
    const captured = stage ? shopCapture() : null;
    const board = stage ? JSON.parse(JSON.stringify(S.seats)) : null;
    const saved = JSON.parse(JSON.stringify(S.schedule));
    const before = { user: u.id, gen: LIVE.gen, sched: schedCapture() };
    liveDepth++;
    try { return fn.apply(self, args); } finally {
      liveDepth--;
      if (captured && u === U.user && before.gen === LIVE.gen) {
        const ops = shopSyncDiff(captured, true);
        if (ops?.length && !liveEnqueue(ops[0], { batch: ops })) S.seats = board;
      }
      if (u === U.user && before.gen === LIVE.gen && schedSyncDiff(before) === false) {
        S.schedule = saved;
        show('failure', '這次班表變更未存妥，請核對後重試。');
      }
    }
  }
  const shopBefore = shop && !stagesShop ? shopCapture() : null;
  const before = r === 'coser' ? liveCapture() : null;
  const sched = { user: u.id, gen: LIVE.gen, sched: schedCapture() };
  const extra = r === 'coser' || r === 'company' ? extraCapture() : null;
  liveDepth++;
  try { return fn.apply(self, args); } finally { liveDepth--; if (shopBefore) shopSyncDiff(shopBefore); if (before) liveSyncDiff(before); if (extra) extraSyncDiff(extra); if (r !== 'company') schedSyncDiff(sched); }
}
const liveWrapped = new Set();
function liveWrapActions() {
  if (!LIVE) return;
  for (const k of Object.keys(A)) {
    // 加購自管一次完整落盤，避免先送合計、待送明細卻沒有存好，也不能再由 liveTrack 重複送。
    if (k === 'openProductOrder' || k === 'finishProductOrder' || k === 'seatAddConfirm' || liveWrapped.has(k)) continue;
    liveWrapped.add(k);
    const f = A[k];
    A[k] = function (...args) { return liveTrack(f, this, args, k === 'seatDoCheckout'); };
  }
}
liveWrapActions();

// ================= 畫面更新 =================
const APP = document.getElementById('app');
let composing = false, focusAfter = null;
// ================= 切換裝置時保留狀態 =================
// 外框頁（選 iPhone／iPad）負責保管；App 每次畫面更新後把目前的資料與畫面狀態交給外框。
const IN_FRAME = !!DEVICE && DEVICE !== 'full' && window.parent !== window;
const STATE_VERSION = 11; // 11/13 ここあ也是女僕、女僕名冊加學號等 +1 // 11/10 加店鋪會員 +1 // 11/06 加女僕店排班 +1 // 11/05 測試資料固定完整情境後 +1（舊的暫存不沿用）
// // 10/27 改成照正式資料庫的欄位後 +1 // 10/22 補測試售價後 +1；10/27 多幣別、Coser 名冊後再 +1，舊的暫存狀態不再沿用
const KEEP_UI = ['schedMonth', 'user', 'section', 'stack', 'sheet', 'pickedDay', 'cart', 'cartMember', 'cartMemberPick', 'cartDebtor', 'homeCoserID', 'reportCur', 'openFolders', 'cashCoserID',
  'costumeFilter', 'locationFilter', 'costumeSearch', 'recordsKind', 'recordsTab', 'recordsSearch', 'venueDay', 'showPast', 'themeFilter', 'memberSearch', 'shopMemberSearch', 'memberSpendSearch'];
function snapshotState() {
  const ui = {}; for (const k of KEEP_UI) ui[k] = U[k];
  if (ui.sheet?.step === 'seatCancel' || ['feedback', 'storage'].includes(ui.sheet?.type) || ui.sheet?.shop || ui.sheet?.shopCancel) ui.sheet = null;
  // 外框切換裝置時的畫面快照也不帶出座位實收。
  if (['seatPay', 'payment'].includes(ui.sheet?.type)) { ui.sheet = { ...ui.sheet }; delete ui.sheet.cashGiven; }
  return JSON.stringify({ v: STATE_VERSION, S: { ...S, sales: { ...S.sales, memberCard: [...S.sales.memberCard] } }, U: ui });
}
function restoreState(json) {
  try {
    const o = JSON.parse(json);
    if (!o || o.v !== STATE_VERSION) return false;
    Object.assign(S, o.S);
    S.sales.memberCard = new Set(o.S.sales.memberCard || []);
    syncPeople();
    for (const k of KEEP_UI) if (k in o.U) U[k] = o.U[k];
    U.sideCollapsed = U.section === 'checkout' && !U.stack.length;
    U.confirm = null; U.toast = null;
    return true;
  } catch (e) { return false; }
}
// 測試資料存在這個瀏覽器（2026-11-05）：登出、重新整理、關掉分頁再打開都還在；「重設測試資料」才清掉
const DATA_KEY = 'yv-test-data';
function dataSnapshot() {
  return JSON.stringify({ v: STATE_VERSION, savedAt: nowMs(), S: { ...S, sales: { ...S.sales, memberCard: [...S.sales.memberCard] } } });
}
let saveTimer = null;
function queueSave() {
  clearTimeout(saveTimer);
  if (LIVE) { if (U.user && !isMaidUser()) saveTimer = setTimeout(liveSave, 300); return; }
  saveTimer = setTimeout(() => { try { localStorage.setItem(DATA_KEY, dataSnapshot()); } catch (e) { /* 存不了（私密模式等）就只存在這個分頁 */ } }, 300);
}
function loadSavedData() {
  try {
    const o = JSON.parse(localStorage.getItem(DATA_KEY) || 'null');
    if (!o || o.v !== STATE_VERSION || !o.S?.sales) return false;
    Object.assign(S, o.S);
    S.sales.memberCard = new Set(o.S.sales.memberCard || []);
    syncPeople();
    return true;
  } catch (e) { return false; }
}
function clearSavedData() { try { localStorage.removeItem(DATA_KEY); } catch (e) { /* 沒有也沒關係 */ } }
let snapTimer = null;
let countdownTick = false; // 座位倒數每秒重畫：資料沒有變，不要每秒把整份資料重寫進裝置
function queueSnapshot() {
  if (!countdownTick) queueSave();
  if (!IN_FRAME || LIVE) return;
  clearTimeout(snapTimer);
  snapTimer = setTimeout(() => { try { window.parent.postMessage({ type: 'yv-state', state: snapshotState() }, '*'); } catch (e) { /* 外框收不到就算了 */ } }, 150);
}

// ================= 動畫：格子位置改變時平順移動（FLIP） =================
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function captureTiles() {
  if (REDUCED_MOTION) return null;
  const tiles = document.querySelectorAll('[data-flip]');
  if (!tiles.length) return null;
  const map = new Map();
  tiles.forEach(el => map.set(el.dataset.flip, el.getBoundingClientRect()));
  return map;
}
function playFlip(before) {
  if (!before) return;
  document.querySelectorAll('[data-flip]').forEach(el => {
    const a = before.get(el.dataset.flip); if (!a) return;
    const b = el.getBoundingClientRect();
    // 只移動位置、不拉伸，字不會變形；格子大小直接換成新的
    const dx = a.left - b.left, dy = a.top - b.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    el.animate([
      { transform: `translate(${dx}px, ${dy}px)`, opacity: 0.6 },
      { transform: 'none', opacity: 1 }
    ], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
  });
}
/** 購物車收回時先滑出去再移除，不會一下子消失 */
function slideOutCartPanel(node) {
  if (REDUCED_MOTION || !node.isConnected) return true;
  const grid = node.parentNode; const rect = node.getBoundingClientRect(); const gridRect = grid.getBoundingClientRect();
  node.classList.add('leaving');
  Object.assign(node.style, { top: `${rect.top - gridRect.top}px`, width: `${rect.width}px` });
  node.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(60px)', opacity: 0 }], { duration: 260, easing: 'ease-in' })
    .finished.then(() => node.remove(), () => node.remove());
  return false;
}

function render() {
  if (HOST_MODE) return;
  if (orderDrag) {
    if (U.sheet === orderDrag.sh && U.sheet.key === productOrderState()?.key && !U.confirm) return;
    stopOrderDrag(false, false);
  }
  if (seatRedeems && !seatRedeemsCurrent(seatRedeems)) seatRedeems = null;
  personalMediaGuard();
  ShopInteraction.guard();
  AcademyMusic.guard();
  checkPhotoPreview();
  storageCleanup();
  const flip = captureTiles();
  if (U.user) { liveMaidTick(); maidAutoPrompt(); }
  const html = restoringLedger
    ? `<main class="page" style="max-width:420px">${card('<p>正在確認登入身分…</p>' + btn('登出', 'cancelLedgerRestore', null, { kind: 'secondary', ic: 'log-out' }))}</main>`
    : (U.user ? (LIVE?.mustChange ? viewForcePassword() : viewShell()) : viewLogin())
      + (U.sheet ? viewSheet() : '') + (U.confirm ? viewConfirm() : '') + toastHTML();
  if (window.morphdom) {
    morphdom(APP, `<div id="app">${html}</div>`, {
      onBeforeElUpdated(from, to) {
        if (from === document.activeElement && (from.tagName === 'INPUT' || from.tagName === 'TEXTAREA')) { from.className = to.className; return false; }
        return !from.isEqualNode(to);
      },
      onBeforeNodeDiscarded(node) {
        if (node.id === 'cart-panel' && node.parentNode?.id === 'checkout-grid') return slideOutCartPanel(node);
        return true;
      }
    });
  } else APP.innerHTML = html;
  maidTotalObserver?.disconnect();
  maidTotalObserver = null;
  if (U.user?.role === 'maidManager' && U.section === 'home') fitMaidTotal();
  playFlip(flip);
  U.justOpened = null; // 資料夾展開動畫只播一次
  queueSnapshot();
  document.body.classList.toggle('lock', !!(U.sheet || U.confirm));
  if (wantScrollTop) { wantScrollTop = false; window.scrollTo(0, 0); }
  if (focusAfter) { const el = document.getElementById(focusAfter); focusAfter = null; if (el) el.focus(); }
  if (scrollAnchorID) { const el = document.getElementById(scrollAnchorID); scrollAnchorID = null; if (el) el.scrollIntoView({ block: 'start' }); }
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el || el.disabled) return;
  const name = el.dataset.a;
  if (name === 'noop') return;
  if (el.tagName === 'BUTTON') e.preventDefault();
  e.stopPropagation();
  if (!Object.hasOwn(A, name)) return;
  const fn = A[name]; if (!fn) return;
  if (LIVE && LIVE_BLOCKED.has(name)) { show('info', LIVE_BLOCKED_TEXT); render(); return; }
  fn(el.dataset.p, el.dataset.q, el.dataset.doneKey);
  if (U.confirm && name === 'maidBasicCancel')
    U.confirm.reportMember = LMx()?.todos?.services?.find(s => s.id === el.dataset.p)?.memberCode;
  if (U.confirm && name === 'shopTodoCancelBasic')
    U.confirm.reportMember = SHOP_TODOS.data?.groups?.flatMap(g => g.services).find(s => s.id === el.dataset.p)?.memberCode;
  render();
});
document.addEventListener('compositionstart', () => { composing = true; });
document.addEventListener('compositionend', e => { composing = false; onInput(e); });
function onInput(e) {
  const el = e.target; if (!el.dataset || !el.dataset.bind) return;
  if (LIVE && (el.isConnected === false || /(^|\.)(?:__proto__|constructor|prototype|user)(?:\.|$)/.test(el.dataset.bind))) return;
  const storeField = () => {
    const key = el.dataset.bind;
    if (key === 'redeem.code') return !!U.redeem && currentSectionName() === 'redeem';
    if (['confirm.pin', 'confirm.doneCount'].includes(key)) return U.confirm?.duty && ledgerConfirmOwner.get(U.confirm) === U.user;
    return personalShopSheets.has(U.sheet?.type) && /^sheet\.(member|redeemCode|carrier|cashGiven|debtor|amount)$/.test(key);
  };
  if (LIVE && isMaidUser() && !(storeField() && !maidDutyBlocked()) && !/^(maidGuestSearch|sheet\.(gname|text|reply|from|through)|pwForm\.(current|next|confirm))$/.test(el.dataset.bind)) return;
  let v = el.value;
  // 收款欄保留貼上的原文給 seatCashState，避免把 -100 或 10.50 改成另一筆金額。
  const seatCash = el.dataset.bind === 'sheet.cashGiven' && ['seatPay', 'payment'].includes(U.sheet?.type);
  if (seatCash && (U.sheet.finished || U.sheet.checkoutPending)) return;
  if (el.dataset.num && !seatCash) {
    // 「12.50」去掉小數點會變成 1250：小數點後面不收，並提醒只收整數
    const point = /^[\d,]*\.\d*$/.test(v);
    const d = v.replace(/^([\d,]*)\.\d*$/, '$1').replace(/\D/g, ''); if (d !== v) { el.value = d; v = d; }
    if (point) show('failure', '這一欄只收整數，請確認金額。');
  }
  setBind(el.dataset.bind, v);
  if (el.dataset.bind.startsWith('login.')) U.login.error = null;
  if (U.sheet?.type === 'feedback') U.sheet.sent = false;
  if (!composing) render();
}
document.addEventListener('input', onInput);
// 合約照片：拍照或選相簿，縮到長邊 1600px 的 JPEG（只存在這個瀏覽器分頁）
function shrinkImage(file) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, 1600 / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', 0.75));
      };
      img.onerror = () => resolve(null);
      img.src = reader.result;
    };
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}
document.addEventListener('change', async e => {
  const el = e.target; if (!el.dataset?.photos || !el.files?.length) return;
  const target = el.dataset.photos, files = [...el.files]; el.value = '';
  const login = U.user, token = LIVE?.token, startSheet = U.sheet;
  const personal = ['maidStory', 'maidMsgPhoto', 'chekiPhoto'].includes(target);
  if (LIVE && (personal ? !LMx() : isMaidUser())) return;
  const attachment = personal && target !== 'maidStory' && LIVE;
  if (attachment && (!mayAttach(startSheet) || startSheet.attachBusy || startSheet.recording || MSG_REC.sheet ||
      startSheet.type !== (target === 'maidMsgPhoto' ? 'maidMsg' : 'chekiDeliver'))) return;
  if (attachment) { startSheet.attachBusy = true; render(); }
  const current = () => login === U.user && token === LIVE?.token && startSheet === U.sheet && (!personal || !LIVE || !!LMx());
  const srcs = (await Promise.all(files.map(shrinkImage))).filter(Boolean);
  if (!current()) return;
  if (!srcs.length) {
    if (attachment) startSheet.attachBusy = false;
    show('failure', '讀不到這張照片，請換一張再試。'); render(); return;
  }
  if (target === 'maidStory') {
    if (!LIVE) U.maidStoryDraft = srcs[0];
    else {
      const m = myMaid(), d = U.maidStoryDraft = { src: srcs[0], url: null, busy: true }; render();
      try {
        const result = await liveUpload(srcs[0], `story:${m.id}`);
        if (login !== U.user || U.maidStoryDraft !== d) return;
        if (!result?.url) throw Error();
        d.url = result.url;
      } catch (err) {
        if (login !== U.user || U.maidStoryDraft !== d) return;
        U.maidStoryDraft = null; show('failure', liveMessage(err));
      }
      d.busy = false;
    }
  } else if (attachment) {
    // 聊天與線上拍立得都先取得自己的附件編號。壓縮、上傳任一步離開原視窗都不帶往下一筆。
    try {
      if (!mayAttach(startSheet)) return;
      const up = await liveFetch('/link/maid/message-media', { dataUrl: srcs[0] });
      if (!current() || !mayAttach(startSheet)) return;
      if (!up?.mediaId) throw Error();
      discardVoicePreview();
      startSheet.attach = { kind: 'image', mediaId: up.mediaId, preview: srcs[0] };
    } catch (err) { if (current()) show('failure', liveMessage(err)); }
    finally { if (current()) { startSheet.attachBusy = false; render(); } }
    return;
  } else if (target === 'maidMsgPhoto' && !LIVE) {
    show('info', '附照片要接後端才能用。');
  } else if (target === 'maidPhoto' && U.sheet?.type === 'maidForm') {
    const sh = U.sheet, f = sh.form;
    if (!LIVE) f.photo = srcs[0];
    else {
      f.photoBusy = true; render();
      try { f.photo = (await liveUpload(srcs[0], `maid:${sh.id || 'new'}`)).url; } catch (err) { show('failure', liveMessage(err)); }
      f.photoBusy = false;
    }
  } else if (target === 'claimReceipt' && U.sheet?.type === 'claimForm') {
    const sh = U.sheet; sh.busy = true; render();
    try { for (const src of srcs) { const up = await liveUpload(src, `claim:${CLAIMS.mine?.coserID || ''}`); sh.receipts.push(up.url); } }
    catch (err) { show('failure', liveMessage(err)); }
    sh.busy = false;
  } else if (target === 'profile' && U.sheet?.type === 'profile') {
    if (!LIVE) perform(() => addContractPhotos(U.sheet.id, srcs, U.user), `已加入 ${srcs.length} 頁合約照片`);
    else {
      const id = U.sheet.id, r = rosterProfile(id);
      if (r && !r.photosLoaded && r.notionPhotos) { show('info', '這位 Coser 有直接在 Notion 上傳的合約照片，為了不蓋掉，請到 Notion 加照片。'); render(); return; }
      U.sheet.photoBusy = true; render();
      try {
        const list = [];
        for (const src of srcs) { const up = await liveUpload(src, `contract:${id}`); list.push({ id: up.id, src: up.url }); }
        if (U.sheet?.type === 'profile' && U.sheet.id === id) A.profAddPhotos(list);
      } catch (err) { show('failure', liveMessage(err)); }
      if (U.sheet) U.sheet.photoBusy = false;
    }
  }
  render();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (U.confirm) U.confirm = null; else if (U.sheet && !storageFlow?.busy) U.sheet = null; else return; render(); return; }
  if (e.key === 'Enter' && !e.isComposing && e.target.dataset?.enter && Object.hasOwn(A, e.target.dataset.enter)) { e.preventDefault(); A[e.target.dataset.enter](); render(); }
});
window.matchMedia('(min-width: 768px)').addEventListener('change', render);
// 跨日、時段過期：每分鐘重畫一次（沒有開彈出畫面時）
setInterval(() => { if (!U.sheet && !document.activeElement?.dataset?.bind) render(); }, 60000);
// 座位倒數：在座位圖時每秒重畫（懸浮視窗開著也更新）
setInterval(() => { if ((U.user?.role === 'shopManager' || isMaidUser()) && U.section === 'seats' && !U.confirm && !seatDrag && !document.activeElement?.dataset?.bind) { countdownTick = true; try { render(); } finally { countdownTick = false; } } }, 1000);

// ================= 2026-12-08 同步原生端 build 35：待辦面板・座位明細・強制改密碼・請款・來賓資訊 =================
const currentSectionName = () => { const top = U.stack[U.stack.length - 1]; return top ? (top.type === 'section' ? top.section : null) : U.section; };

// ---------- 座位圖待辦面板（店家彙整，獨立刷新鏈） ----------
// 待辦版本探針（2026-12-11 探針版即時化）：每 3 秒只問後端版本號（GET /link/todo-version，
// 成本約 1–2 列讀取），版本有變立刻照 20 秒輪詢同一組條件重抓待辦——客人下單後幾秒內就出現。
// 第一次探到只建基線不重抓（進頁面時本來就會先抓一次完整待辦）；探針失敗靜默跳過，
// 20 秒全量輪詢保留當保險絲。啟停條件同 20 秒組：前景、已登入、對應頁面開著。
const TODO_PROBE = { shop: null, maid: null };
// 額外的前景提醒只讀待辦，不替換當前分頁資料或觸發下班評分。
const ledgerSoundProbes = new WeakMap();
async function probeLedgerSound(version) {
  const login = U.user;
  if (!canHearMaidTodos() || document.hidden || LIVE.maidBusy || LIVE.maidLoading) return;
  const baseline = maidTodoBaseline;
  const probe = ledgerSoundProbes.get(login) || {};
  if (probe.busy || (typeof version === 'number' && version === probe.version)) return;
  probe.busy = true;
  ledgerSoundProbes.set(login, probe);
  try {
    const data = await liveFetch('/link/maid/overview');
    if (login !== U.user || document.hidden || LIVE.mustChange || LIVE.maidBusy || LIVE.maidLoading ||
        baseline !== maidTodoBaseline || currentSectionName() === 'mHome') return;
    noteMaidTodos(hidePendingDone(personalOverview(data))?.todos, false, true);
    probe.version = version;
  } catch { /* 等下一次探針 */ }
  finally { probe.busy = false; }
}
async function probeTodoVersion(otherTab = false) {
  if (document.hidden || !U.user || !LIVE.token || LIVE.mustChange) return;
  const shopSide = (U.user.role === 'shopManager' || U.user.role === 'maidManager') && seatMapOpen();
  const maidHome = isMaidUser() && LIVE.link !== false && (currentSectionName() === 'mHome' || seatMapOpen());
  const ambient = otherTab && canHearMaidTodos() && !LIVE.maidBusy;
  if (!shopSide && !maidHome && !ambient) return;
  const login = U.user;
  try {
    const maidID = (maidHome || ambient) ? (S.liveMaid?.maid?.maidID || '') : '';
    if (ambient && !maidID) return probeLedgerSound();
    if (maidHome && !maidID) return;
    const r = await liveFetch('/link/todo-version' + (maidID ? `?maid=${encodeURIComponent(maidID)}` : ''));
    if (login !== U.user || document.hidden || LIVE.mustChange || !r || typeof r.shop !== 'number') return;
    const prevShop = TODO_PROBE.shop, prevMaid = TODO_PROBE.maid;
    if (ambient) { probeLedgerSound(r.maid); return; }
    TODO_PROBE.shop = r.shop;
    if (typeof r.maid === 'number') TODO_PROBE.maid = r.maid;
    if (prevShop === null) return; // 第一次只建基線
    const changed = r.shop !== prevShop || (typeof r.maid === 'number' && prevMaid !== null && r.maid !== prevMaid);
    if (!changed) return;
    // 另一台新增或取消的加購也要同步到座位金額。編輯中沿用原有重新核對流程。
    if (!U.sheet && !U.confirm && !U.cart?.length && !SHOP_TODOS.busy && !LIVE.maidBusy) liveRefresh(false);
    if (shopSide) loadShopTodos();
    if (maidHome) { liveMaidLoad(); if (seatMapOpen()) { loadStoreTodoCount(); loadSeatRedeems(true); } }
  } catch (e) { /* 探針失敗靜默跳過：20 秒輪詢仍在 */ }
}

const SHOP_TODOS = { data: null, error: null, loading: false, busy: false, lastTry: 0, updatedAt: 0 };
let todoRevision = 0;
function refreshShopTodos() {
  ++todoRevision;
  SHOP_TODOS.loading = false;
  return loadShopTodos();
}
async function loadShopTodos() {
  if (!LIVE?.token || SHOP_TODOS.loading) return;
  const owner = U.user, revision = todoRevision;
  SHOP_TODOS.loading = true; SHOP_TODOS.lastTry = nowMs();
  try {
    const data = await liveFetch('/link/shop/todos');
    if (owner !== U.user || revision !== todoRevision) return;
    SHOP_TODOS.data = data; SHOP_TODOS.error = null; SHOP_TODOS.updatedAt = nowMs(); return true;
  } catch (e) { if (owner === U.user && revision === todoRevision) SHOP_TODOS.error = liveMessage(e); }
  finally { if (owner === U.user && revision === todoRevision) { SHOP_TODOS.loading = false; if (seatMapOpen()) render(); } }
}
async function shopTodoPost(path, body, okMsg = '已完成') {
  const login = U.user;
  if (SHOP_TODOS.busy) return;
  SHOP_TODOS.busy = true; render();
  try { SHOP_TODOS.data = await liveFetch(path, body); SHOP_TODOS.error = null; SHOP_TODOS.updatedAt = nowMs(); show('success', okMsg); }
  catch (e) { if (login === U.user) show('failure', liveMessage(e)); }
  finally { if (login === U.user) { SHOP_TODOS.busy = false; render(); } }
}
// 只處理當前帳號看到的待辦。未完成數量與版本一起送，避免同一列後續追加時誤取消。
const addonChecks = new WeakMap();
function addonNeedsRefresh(record) {
  const checks = addonChecks.get(U.user);
  return checks && [...checks.values()].some(c => c.record === record);
}
function verifyAddonRefresh() {
  const checks = addonChecks.get(U.user);
  if (!checks) return;
  for (const [id, check] of checks) {
    if (check.sending) continue;
    const active = Object.values(seatBoard().sessions).find(s => s.id === check.record);
    // 已完成部分的投影不接受加減。相同品項後來新開的 ADD- 不參與這筆核對。
    const kept = active?.addOns.find(a => a.id === 'KEPT-' + id)?.quantity ?? 0;
    if (!active || check.qty == null || (!active.addOns.some(a => a.id === id) && kept === check.qty)) checks.delete(id);
  }
}
// 只有仍在店內的 services 可取消。另列的 unfinished 都已付款，不能用同名品項替代。
function cancellationTarget(kind, id) {
  if (!LIVE?.token || LIVE.mustChange || !U.user || isReviewStaff() || LIVE.token.startsWith('rs1_')) return null;
  const shop = ['shopManager', 'maidManager'].includes(U.user.role);
  const group = shop ? SHOP_TODOS.data?.groups?.find(g => g.services?.some(s => s.kind === kind && s.id === id)) : null;
  const maid = shop ? group : myMaid();
  if (!maid || (!shop && (!isMaidUser() || LMx()?.maid?.maidID !== maid.id))) return null;
  const todo = (shop ? group.services : LMx()?.todos?.services)?.find(s => s.kind === kind && s.id === id);
  if (!todo || !id || id.startsWith('plan520:') || todo.checkedOutAt || todo.paid === true) return null;
  if (kind !== 'basic') return null;
  return { todo, maid, shop };
}
const addonCancelKey = todo => todo?.cancelKeyV2 ?? todo?.cancelKey;
// 按鈕依使用中的座位明細顯示。待辦只提供未完成件數和版本，不能用它決定按鈕是否出現。
function refreshSeatAddonTodos(ss) {
  if (!ss?.addOns.some(a => canCancelSeatAddon(ss, a))) return;
  if (role() === 'shopManager') loadShopTodos(); else liveMaidLoad();
}
// 與後端 cancelKeyFor 的 v1 版本指紋一致。登入與取消權限仍由後端核對。
function seatAddonCancelKey(detailId, seatRecordId, remainingQty, unitPrice, maidId) {
  const s = `${detailId}|${seatRecordId}|${remainingQty}|${unitPrice}|${maidId}`;
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < s.length; i++) {
    const ch = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (ch + i), 0x85ebca6b) >>> 0;
  }
  return `ck${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`;
}
function seatAddonCancelFields(a, record, kept) {
  // 全數完成仍送正數，交由後端回覆 already_done。
  const pending = a.quantity - kept;
  // 指紋綁定畫面上核對的剩餘數，避免「取消 0 件」在完成紀錄不符時變成整筆取消。
  return { qty: pending || a.quantity, cancelKey: seatAddonCancelKey(a.id, record, pending, a.unitPrice, a.maidID) };
}
function seatAddonCancelTarget(sh, id, declaredDone = 0) {
  if (!LIVE?.token || !U.user || (sh && (U.sheet !== sh || sh.type !== 'seat' || sh.step !== 'menu' || !sameSeatRecord(sh)))) return null;
  const shop = isScheduleManager(U.user);
  const groups = shop ? SHOP_TODOS.data?.groups : [{ maidID: LMx()?.maid?.maidID, services: LMx()?.todos?.services }];
  const matches = s => s.kind === 'addon' && s.id === id;
  const found = Array.isArray(groups) ? groups.flatMap(g =>
    (g.services || []).filter(matches).map(todo => ({ group: g, todo }))) : [];
  if (found.length > 1) return null;
  const { group, todo } = found[0] || {};
  // 只處理當前帳號看到的待辦。未完成數量與版本一起送，避免同一列後續追加時誤取消。
  // 待辦必須仍在原桌。座位入口可以在待辦缺列時直接核對當前明細。
  if (!sh && !todo) return null;
  const rows = Object.values(seatBoard().sessions).flatMap(ss =>
    ss.addOns.filter(a => a.id === id).map(a => ({ ss, a })));
  if (rows.length !== 1) return null;
  const { ss, a } = rows[0];
  if (sh && seatSession(sh.id) !== ss) return null;
  if (!canCancelSeatAddon(ss, a, !sh) || addonCancellationConfirmed(id) || (sh?.recordID && sh.recordID !== ss.id) ||
      liveMine().some(op => op.db === 'seatAddOns' && op.key === id)) return null;
  if (shop && SHOP_TODOS.error) return null;
  if (!a.maidID || !ss.id || !Number.isSafeInteger(a.unitPrice) || a.unitPrice < 0) return null;
  if (todo && (group.maidID !== a.maidID || (todo.seatRecordId != null && todo.seatRecordId !== ss.id) ||
      (todo.seat && todo.seat !== ss.seatID) || todo.checkedOutAt || todo.paid ||
      (todo.qty != null && (!Number.isSafeInteger(todo.qty) || todo.qty < 0 || todo.qty > a.quantity)))) return null;
  // 不同時間取得的待辦與桌單都要核對。V2 存在時不可自行改送舊版。
  const projected = ADDON_DONE && Object.prototype.hasOwnProperty.call(ADDON_DONE, id) ? ADDON_DONE[id] : undefined;
  const done = projected !== undefined ? projected : a.completedQty;
  if (projected !== undefined && a.completedQty !== undefined && a.completedQty !== projected) return null;
  if (done !== undefined) {
    const completed = done === null ? a.quantity : done;
    if (!Number.isSafeInteger(completed) || completed < 0 || completed > a.quantity ||
        (todo?.qty != null && completed !== a.quantity - todo.qty)) return null;
  }
  const issued = addonCancelKey(todo);
  if (done === null || done === a.quantity || todo?.qty === 0 || (issued != null && (typeof issued !== 'string' || !issued.trim() || !todo.qty))) return null;
  if (issued && todo.qty > 0) {
    if (typeof issued !== 'string' || todo.seatRecordId !== ss.id) return null;
    return { shop, todo: { ...todo, cancelKey: issued }, kept: a.quantity - todo.qty, source: 'issued' };
  }
  // 缺列不代表已完成。待辦若仍有剩餘件數就沿用，否則用明細的完成投影。
  let kept, source;
  if (todo?.qty) {
    kept = a.quantity - todo.qty;
    source = 'pending';
  } else if (done !== undefined) {
    kept = done === null ? a.quantity : done;
    source = 'projected';
  } else {
    if (!Number.isSafeInteger(declaredDone) || declaredDone < 0 || declaredDone > a.quantity) return null;
    kept = declaredDone;
    source = 'unknown';
  }
  const manual = source === 'unknown' && a.quantity > 1;
  return { shop, kept, source, manual, todo: { ...todo, kind: 'addon', id, seat: ss.seatID, seatRecordId: ss.id,
    ...seatAddonCancelFields(a, ss.id, kept) } };
}
async function refreshConflictingAddon() {
  const login = U.user;
  if (!login || !LIVE?.token || LIVE.mustChange || isReviewStaff()) return;
  show('failure', '加購或待辦有變動，正在重讀，請重新確認。');
  if (LIVE.refreshing?.owner === login) LIVE.refreshing.outdated = true;
  const [fresh, loaded] = await Promise.all([liveFreshen(), isScheduleManager(login) ? refreshShopTodos() : refreshMaidTodos()]).catch(() => []);
  if (U.user === login) {
    show('failure', fresh && loaded ? '座位與待辦已更新，請重新核對品項及件數。' : '無法核對加購，請更新座位圖與待辦後再試。');
    render();
  }
}
function addonCancelButton(s) {
  return s.kind === 'addon' && seatAddonCancelTarget(null, s.id) ? `<button class="cbtn ghost"${act('cancelAddonAsk', s.id)}${SHOP_TODOS.busy || LIVE.maidBusy ? ' disabled' : ''}>取消登記</button>` : '';
}
function askSeatAddonCancel(sh, id) {
  if (!LIVE?.token || U.confirm || SHOP_TODOS.busy || LIVE.maidBusy || MAID_PENDING_DONE.has(id)) return;
  const login = U.user;
  const read = kept => seatAddonCancelTarget(sh, id, kept);
  const current = read();
  if (!current) return refreshConflictingAddon();
  const target = { ...current.todo };
  if (addonNeedsRefresh(target.seatRecordId)) return show('failure', '請先更新座位圖，再核對這筆待辦。');
  const row = () => Object.values(seatBoard().sessions).find(s => s.id === target.seatRecordId)?.addOns.find(a => a.id === id);
  const a = row();
  if (!a) return;
  const { quantity, unitPrice, name, maidID, maidName } = a;
  const summary = `${[target.seat || sh?.id, !sh && target.name, maidName, name].filter(Boolean).join('・')} ×${quantity}，共 ${money(unitPrice * quantity)}。`;
  const note = kept => {
    const qty = quantity - kept;
    const counts = `取消 ${qty} 件（${money(unitPrice * qty)}），保留 ${kept} 件（${money(unitPrice * kept)}）。`;
    if (!qty) return counts + '已全數完成，送出後由後端核對。';
    return counts + (current.source === 'unknown' ? '如已全數完成，後端會拒絕取消。' : '取消後無法復原。');
  };
  // 舊快照可能同時缺待辦和完成數。多件時由現場核對，絕不試送不同數量。
  const valid = v => /^\d+$/.test(v) && Number(v) <= quantity;
  const initial = current.kept ?? quantity - target.qty;
  const title = sh ? '要取消這筆訂單嗎？' : '確定要取消這筆加購登記嗎？';
  const detail = sh ? summary : summary + (target.label ? `待辦 ${target.label} ×${target.qty}。` : '') +
    '只取消這筆待辦中未完成的數量，不列入結帳。已完成的部分照常計費。';
  ask(title, current.manual ? detail : detail + '\n' + note(initial), [{ label: '確認品項與數量', run: () => {
    if (current.manual && !valid(check.doneCount)) return show('failure', `已完成件數須為 0 到 ${quantity} 的整數。`);
    const kept = current.manual ? Number(check.doneCount) : initial;
    if (current.manual) Object.assign(target, seatAddonCancelFields(a, target.seatRecordId, kept));
    ask('請輸入取消密碼', summary + '\n' + note(kept), [{ label: '確認取消訂單', danger: true, run: () => {
      const pin = String(dialog.pin || '').trim();
      dialog.pin = '';
      if (!pin) return show('failure', '請輸入取消密碼');
      if (login !== U.user) return;
      const next = read(kept), line = row();
      if (!next || next.shop !== current.shop || next.source !== current.source ||
          next.kept !== kept || !line || line.maidID !== maidID || line.name !== name ||
          line.quantity !== quantity || line.unitPrice !== unitPrice || MAID_PENDING_DONE.has(id) ||
          ['seatRecordId', 'qty', 'cancelKey', 'seat', 'memberCode', 'label', 'name'].some(k => next.todo[k] !== target[k]))
        return refreshConflictingAddon();
      sendSeatAddonCancel(login, target, current.shop, kept, pin);
    } }], '先不要');
    const dialog = U.confirm;
    dialog.pin = ''; focusAfter = 'f-confirm-pin';
  } }], '先不要');
  const check = U.confirm;
  check.addonCancel = true;
  if (current.manual) {
    check.doneCount = '0';
    check.preview = v => valid(v) ? note(Number(v)) : `請輸入 0 到 ${quantity} 的整數。`;
  }
}

// 取消不進離線佇列，也不修改本機加購列。以快照中的 KEPT- 保留列重新計價。
async function sendSeatAddonCancel(login, target, shop, expectedKept, cancelPin) {
  if (!cancelPin || login !== U.user || SHOP_TODOS.busy || LIVE.maidBusy) return;
  const { id, seatRecordId, qty, cancelKey } = target;
  if (addonNeedsRefresh(seatRecordId)) return show('failure', '請先更新座位圖，再核對這筆待辦。');
  const checks = addonChecks.get(login) || new Map();
  addonChecks.set(login, checks);
  checks.set(id, { record: seatRecordId, sending: true });
  if (shop) SHOP_TODOS.busy = true; else LIVE.maidBusy = true;
  render();
  try {
    let error, result;
    try {
      result = await liveFetch('/link/shop/addon-cancel', { detailId: id, seatRecordId, qty, cancelKey, cancelPin });
      if (login !== U.user) return;
      if (result?.ok !== true || result.duplicated || !Number.isSafeInteger(result.remainingQty) || result.remainingQty !== expectedKept)
        error = result?.message || '無法確認取消結果，請重新整理核對。';
    } catch (e) {
      if (login !== U.user) return;
      // 密碼錯誤、嘗試次數過多與尚未設定一律原樣顯示，不重送。
      if (['bad_pin', 'wrong_pin', 'too_many_attempts', 'cancel_pin_not_configured'].includes(e.code)) { checks.delete(id); return show('failure', liveMessage(e)); }
      error = e.status ? liveMessage(e) : liveMessage(e) + ' 請核對最新待辦。';
    }
    checks.set(id, { record: seatRecordId, qty: error ? null : result.remainingQty });
    if (!error) {
      if (typeof invalidateStats === 'function') invalidateStats();
      if (!cancelledSeatAddons.has(login)) cancelledSeatAddons.set(login, new Set());
      cancelledSeatAddons.get(login).add(id);
      const groups = shop ? SHOP_TODOS.data?.groups : [LMx()?.todos];
      for (const g of groups || []) {
        if (g?.services) g.services = g.services.filter(s => s.kind !== 'addon' || s.id !== id);
      }
    }
    // 不排入離線佇列。若回應遺失，仍從伺服器更新這桌和待辦。
    if (LIVE.refreshing?.owner === login) LIVE.refreshing.outdated = true;
    // 換掉持有舊明細請求的面板，避免延遲回應蓋回舊金額。
    const panel = U.sheet;
    if (panel?.type === 'seat' && seatSession(panel.id)?.id === seatRecordId)
      U.sheet = { ...panel, stmt: null, stmtError: null, stmtLoading: false };
    else if (panel?.stmt?.seatRecordId === seatRecordId) panel.stmt = null;
    const [fresh, loaded] = await Promise.all([liveFreshen(), shop ? refreshShopTodos() : refreshMaidTodos(true), shop ? null : loadStoreTodoCount()]);
    if (login !== U.user) return;
    const ss = Object.values(seatBoard().sessions).find(s => s.id === seatRecordId);
    const kept = ss?.addOns.find(a => a.id === 'KEPT-' + id)?.quantity ?? 0;
    const pending = shop ? SHOP_TODOS.data?.groups?.flatMap(g => g.services) : LMx()?.todos?.services;
    if (error) show('failure', error);
    else if (!fresh || !loaded || addonNeedsRefresh(seatRecordId) || !pending || pending.some(s => s.id === id && s.kind === 'addon') ||
        (ss && (ss.addOns.some(a => a.id === id) || kept !== result.remainingQty)))
      show('failure', '已取消，資料尚未同步，請更新座位圖再核對。');
    else show('success', '已取消加購登記');
  } catch (e) {
    if (login === U.user) show('failure', liveMessage(e));
  } finally {
    if (login === U.user) {
      if (shop) SHOP_TODOS.busy = false; else LIVE.maidBusy = false;
      render();
    }
  }
}

function askServiceCancel(kind, id) {
  const current = cancellationTarget(kind, id);
  if (!current) return;
  const login = U.user, { todo, maid } = current;
  const guest = todo.name || (todo.memberCode ? '會員 ' + memberNoText(todo.memberCode) : '現場來賓');
  const summary = [maid.name, todo.seat, `${todo.label} ×${todo.qty || 1}`, guest].filter(Boolean).join('・');
  const note = '這筆登記將從結帳金額扣除。';
  const target = { ...todo };
  ask('確定要取消這筆登記嗎？', `${summary}。${note}取消後無法復原。`,
    [{ label: '確認取消', danger: true, run: () => sendServiceCancel(login, target) }], '先不要');
}
// 取消回應確認後才出列。捨棄取消前起跑的舊待辦查詢，避免晚到的資料把該列放回去。
async function sendServiceCancel(login, target) {
  if (login !== U.user || SHOP_TODOS.busy || LIVE.maidBusy) return;
  const { kind, id, seatRecordId } = target;
  const current = cancellationTarget(kind, id);
  if (!current || ['cancelKey', 'qty', 'seatRecordId', 'memberCode', 'label', 'seat', 'name'].some(k => target[k] !== current.todo[k])) {
    show('failure', '待辦已變更，請重新核對。'); return;
  }
  const { shop } = current;
  const record = seatRecordId || seatSession(target.seat)?.id;
  const checks = addonChecks.get(login) || new Map();
  if (record && addonNeedsRefresh(record)) { show('failure', '請先更新座位圖，再核對這筆待辦。'); return; }
  addonChecks.set(login, checks);
  if (record) checks.set(id, { record, sending: true });
  if (shop) SHOP_TODOS.busy = true; else LIVE.maidBusy = true;
  render();
  try {
    let error = '';
    try {
      const result = await liveFetch('/link/shop/basic-cancel', { orderId: id });
      if (login !== U.user) return;
      const valid = shop ? Array.isArray(result?.groups) && !result.groups.some(g => g.services?.some(s => s.id === id))
        : result?.ok === true && result.cancelled === true && result.orderId === id;
      if (!valid) throw new Error('無法確認取消結果，請重新整理核對。');
      if (typeof invalidateStats === 'function') invalidateStats();
      if (record) checks.set(id, { record, qty: 0 });
      if (shop) SHOP_TODOS.data = result;
      else {
        const todos = LMx()?.todos;
        if (todos?.services) todos.services = todos.services.filter(s => s.id !== id || s.kind !== kind);
      }
      if (record && U.sheet?.stmt?.seatRecordId === record) U.sheet.stmt = null;
    } catch (e) {
      if (login !== U.user) return;
      error ||= e.status ? liveMessage(e) : '無法確認取消結果，請重新整理核對。';
      if (record) checks.set(id, { record, qty: null });
      show('failure', error);
    }
    if (LIVE.refreshing?.owner === login) LIVE.refreshing.outdated = true;
    render();
    // 取消不進離線佇列。重新核對座位計費與待辦；未知結果不重送。
    const [fresh, loaded] = await Promise.all([liveFreshen(), shop ? refreshShopTodos() : refreshMaidTodos(true),
      shop ? null : loadStoreTodoCount()]);
    if (login !== U.user) return;
    const pending = shop ? SHOP_TODOS.data?.groups?.flatMap(g => g.services) : LMx()?.todos?.services;
    if (error) show('failure', error);
    else if (!fresh || !loaded || (record && addonNeedsRefresh(record)) || !pending || pending.some(s => s.id === id && s.kind === kind))
      show('failure', '已取消，資料尚未同步，請更新座位圖再核對。');
    else show('success', '已取消登記');
  } catch (e) {
    if (login === U.user) show('failure', '資料尚未同步，請核對待辦與座位金額。');
  } finally {
    if (login === U.user) {
      if (shop) SHOP_TODOS.busy = false; else LIVE.maidBusy = false;
      render();
    }
  }
}
function shopTodoRowHTML(g, s) {
  // LINE 賣出的數位拍立得：上傳照片 → 檢視 → 確認送出。照片只能從這裡交付，不能走一般核銷。
  if (photoAllowed(s)) return `<div class="todo-row">${photoTodoHTML(s, esc(s.displayLabel || s.label))}</div>`;
  // 線上實體拍立得：走既有 printTodoHTML（「完成」→進寄存配保管號）；後端會拒絕用一般「核銷」處理這一類
  if (isPrintTodo(s)) return `<div class="todo-row">${printTodoHTML(s, printSeatLabel(s.seat) + esc(s.displayLabel || s.label))}</div>`;
  let actionBtn = '';
  if (s.kind === 'basic' || s.kind === 'interact' || s.kind === 'addon') actionBtn = `<button class="cbtn"${addonDoneAction(s, 'shopTodoDone', s.kind, s.id)}${SHOP_TODOS.busy ? ' disabled' : ''}>完成</button>`;
  // 登記取消（2026-12-11 裁示第 3 項）：基礎互動登記任何店員都能取消（後端 /link/shop/basic-cancel，訂單與計費列一起取消）
  if (s.kind === 'basic' && cancellationTarget('basic', s.id)) actionBtn += `<button class="cbtn ghost"${act('shopTodoCancelBasic', s.id)}${SHOP_TODOS.busy ? ' disabled' : ''}>取消登記</button>`;
  else if (s.kind === 'addon') actionBtn += addonCancelButton(s);
  if (s.kind === 'item') {
    actionBtn = s.linePhoto || isDeliveryItem(s.label) || isDeliveryItem(s.displayLabel)
      ? '<span class="cap soft">訊息交付</span>'
      : `<button class="cbtn"${act('shopTodoRedeemPick', s.id)}>核銷</button>`;
  }
  return `<div class="row todo-row"${s.seat ? act('tapSeat', s.seat) : ''}><span class="grow stack" style="gap:1px;text-align:left;min-width:0"><span class="row g8" style="flex-wrap:wrap">${s.seat ? `<span class="seat-badge">${esc(s.seat)}</span>` : ''}<b>${esc(svcShownLabel(s))}${s.qty > 1 ? ` ×${s.qty}` : ''}</b>${svcOrdinalHTML(s)}</span><span class="cap soft">${esc(s.name || '')}${contactBadge(s.memberCode)}・${esc(timeText(Date.parse(s.at) || nowMs()))}</span></span>${actionBtn}</div>`;
}
function shopTodosPanelHTML() {
  const d = SHOP_TODOS.data, err = SHOP_TODOS.error;
  const total = d ? d.groups.reduce((n, g) => n + g.services.length, 0) : 0;
  let inner = `<div class="row"><b class="grow" style="font-size:17px">待辦事項${d ? `（${total}）` : ''}</b>${d?.period ? `<span class="cap soft">${esc(d.period)}</span>` : ''}</div>`;
  if (storageAllowed()) inner += `<div><button class="cbtn ghost"${act('jump', 'shopStorage')}>${icon('package', 16)}店內寄存</button></div>`;
  if (d && err) inner += `<div class="row g8" style="color:var(--danger)">${icon('triangle-alert', 16)}<span class="grow sub bold">待辦更新失敗，先顯示上次的資料</span><button class="cbtn ghost"${act('shopTodosRetry')}>重試</button></div>`;
  if (!d) inner += err ? `<div class="sub bold" style="color:var(--danger)">待辦讀取失敗：${esc(err)}</div>` + btn('再試一次', 'shopTodosRetry', null, { kind: 'secondary', ic: 'history' }) : `<div class="sub soft">待辦讀取中…</div>`;
  if (d) {
    // 離店未補做（2026-12-11 裁示第 2 項）：客人已買單離店、已付未做完的服務（後端 shop/todos 的 unfinished）
    if (d.unfinished?.length) {
      inner += `<div class="row g8" style="margin-top:12px"><b class="grow">未補做</b><span class="cap soft">${d.unfinished.length} 件</span></div><div class="cap soft">客人離店時還沒做完的服務；補做完成後按「完成」就會出列。</div>`;
      inner += d.unfinished.map(u => `<div class="row todo-row"><span class="grow stack" style="gap:1px;text-align:left;min-width:0"><span class="row g8" style="flex-wrap:wrap">${u.seat ? `<span class="seat-badge">${esc(u.seat)}</span>` : ''}<b>${esc(u.label)}${u.qty > 1 ? ` ×${u.qty}` : ''}</b></span><span class="cap soft">${esc(u.maidName || '')}・${esc(u.name || '')}${contactBadge(u.memberCode)}・${esc(timeText(Date.parse(u.checkedOutAt) || nowMs()))} 結帳</span></span><button class="cbtn"${addonDoneAction(u, 'shopTodoUnfinishedDone', u.kind, u.id)}${SHOP_TODOS.busy ? ' disabled' : ''}>完成</button></div>`).join('');
    }
    // 未綁定 520 座位（2026-12-11 Yume 裁示・做法 B）：520 套餐還沒綁定女僕，三項套餐服務不能完成（後端 shop/todos 的 unbound520）；點該桌去座位面板綁定，綁好自動出列
    if (d.unbound520?.length) {
      inner += `<div class="row g8" style="margin-top:12px"><b class="grow">未綁定 520 座位</b><span class="cap soft">${d.unbound520.length} 桌</span></div><div class="cap soft">520 套餐還沒綁定女僕，三項套餐服務不能完成，也不能結帳；點座位去綁定一位女僕。</div>`;
      inner += d.unbound520.map(u => `<div class="row todo-row"${u.seat ? act('tapSeat', u.seat) : ''}><span class="grow stack" style="gap:1px;text-align:left;min-width:0"><span class="row g8" style="flex-wrap:wrap">${u.seat ? `<span class="seat-badge">${esc(u.seat)}</span>` : ''}<b>520 套餐・未綁定</b></span><span class="cap soft">${esc(u.name || '')}${contactBadge(u.memberCode)}・${esc(timeText(Date.parse(u.at) || nowMs()))} 入座</span></span></div>`).join('');
    }
    if (!d.groups.length && !d.unbound520?.length && !d.unfinished?.length) inner += empty('circle-check', '目前沒有待辦');
    inner += d.groups.map(g => {
      const col = String(g.color || '999999').replace(/^#/, '');
      let h = `<div class="row g8" style="margin-top:10px"><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#${esc(col)}"></i><b class="grow">${esc(g.name)}${g.maidID ? ` <span class="cap" style="color:${g.onDuty ? 'var(--pink-deep)' : 'var(--ink-soft)'}">${g.onDuty ? '已報到' : esc(g.shiftStatus || '')}</span>` : ''}</b><span class="cap soft">${g.services.length} 件</span></div>`;
      if (!g.services.length) h += `<div class="cap soft">沒有待辦</div>`;
      h += g.services.map(s => shopTodoRowHTML(g, s)).join('');
      return h;
    }).join('');
  }
  return card(inner, 'shop-todos');
}
// ---------- iPad 快捷打卡（2026-12-10 修復，審查 M-02；比照原生 ShopQuickCheckInCard／BirthdayCheckInSheet） ----------
// 快捷打卡沿用店務待辦回應。下班依後端核對的原班次，含昨天已報到仍未下班者。
// 打卡保留今日待報到入口。同一人可以同時看到兩個班別，不把跨日名單加進其他店務。
// 後端查名冊生日比對後才寫班表（POST /link/shop/birthday-checkin、birthday-checkout；店鋪管理、女僕管理帳號可用）。
// 生日只在送出當下給後端比對，這裡不留存、名單也不帶生日。要接後端才有（本機測試版沒有名冊生日可以比對）。
const SHOP_CHECKIN = { done: null };
function birthdayRows(data) {
  const groups = Array.isArray(data?.groups) ? data.groups.filter(g => g?.maidID) : [];
  if (data?.checkoutShifts === undefined) return groups; // 舊後端沒有獨立下班名單
  const shifts = Array.isArray(data.checkoutShifts) ? data.checkoutShifts : [];
  const out = shifts.filter(s => s?.maidID && typeof s.shiftID === 'string' && s.shiftID.trim())
    .map(s => ({ ...s, onDuty: true, period: s.overnight ? `昨日${s.period}（跨日）` : s.period }));
  return out.concat(groups.filter(g => !g.onDuty && (g.shiftStatus == null || ['已排班', '已確認出勤'].includes(g.shiftStatus))));
}
function birthdayRow(maidID, mode) {
  if (!isScheduleManager(U.user) || isReviewStaff() || LIVE?.mustChange) return;
  return birthdayRows(SHOP_TODOS.data).find(g => g.maidID === maidID && (g.onDuty ? 'out' : 'in') === mode);
}
function shopQuickCheckInHTML() {
  const d = SHOP_TODOS.data, groups = birthdayRows(d);
  let inner = `<b style="font-size:17px">快捷打卡</b>`;
  if (SHOP_CHECKIN.done) inner += `<div class="row g8 sub bold" id="quick-checkin-done" style="color:var(--green-deep)">${icon('circle-check', 16)}<span>${esc(SHOP_CHECKIN.done)}</span></div>`;
  if (!d) inner += `<div class="sub ${SHOP_TODOS.error ? 'bold' : 'soft'}"${SHOP_TODOS.error ? ' style="color:var(--danger)"' : ''}>${SHOP_TODOS.error ? '名單讀取失敗，請看待辦事項那邊重試' : '名單讀取中…'}</div>`;
  else if (!groups.length) inner += `<div class="sub soft">現在沒有當班女僕</div>`;
  else inner += groups.map(g => `<div class="row g8" id="quick-${g.shiftID ? 'checkout' : 'checkin'}-${esc(g.maidID)}" style="min-height:40px"><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#${esc(String(g.color || '999999').replace(/^#/, ''))}"></i><b class="grow">${esc(g.name)}${g.period ? ` <span class="cap soft">${esc(g.period)}</span>` : ''}</b>${g.onDuty
    ? `${pill('已報到', 'var(--green-deep)', 'var(--green-pale)')}<button class="cbtn ghost"${act('openBdayCheck', g.maidID, 'out')}>下班</button>`
    : `<button class="cbtn"${act('openBdayCheck', g.maidID, 'in')}>打卡</button>`}</div>`).join('');
  return card(inner + ShopInteraction.entry(), 'shop-quick-checkin');
}
/** 快捷打卡的生日輸入：月日 4 碼（例如 0301，也收完整西元生日 8 碼）；成功就關閉，失敗把後端訊息顯示在欄位下方、不關窗讓她重打 */
function sheetBirthdayCheck(sh) {
  const out = sh.mode === 'out', digits = String(sh.birthday || '').replace(/\D/g, '');
  const body = card(`<b style="font-size:17px">${esc(sh.name)}，輸入你的生日就可以${out ? '下班' : '報到'}</b>
    ${out && sh.shiftLabel ? `<div class="sub soft">${esc(sh.shiftLabel)}</div>` : ''}
    <div class="field"><label for="f-sheet-birthday" class="cap soft">生日（月日 4 碼，例如 0301）</label>${inp('sheet.birthday', { ph: '0301', num: true, enter: 'bdayCheckSubmit' })}</div>`
    + (sh.error ? `<div class="row g8 bold sub" style="color:var(--danger)" id="bday-check-error">${icon('triangle-alert', 16)}<span>${esc(sh.error)}</span></div>` : '')
    + btn(sh.busy ? '處理中…' : out ? '打卡下班' : '打卡上班', 'bdayCheckSubmit', null, { ic: 'check', dis: digits.length < 4 || sh.busy, cls: 'bday-check-submit' }));
  return sheetFrame({ title: '快捷打卡', left: tb('取消', 'closeSheet'), body, cls: 'short' });
}
// 店鋪群組還含已排班、尚未報到的女僕。先重讀這筆待核銷資料，不能以群組直接決定歸屬。
async function openTodoRedemption(itemId) {
  if (!LIVE?.token || LIVE.mustChange || U.sheet || U.confirm) return;
  const row = SHOP_TODOS.data?.groups.flatMap(g => g.services).find(s => s.id === itemId && s.kind === 'item');
  if (!row || isPrintTodo(row) || row.linePhoto || isDeliveryItem(row.label) || isDeliveryItem(row.displayLabel)) return;
  const login = U.user;
  const sh = U.sheet = { type: 'todoRedeemPick', itemId, loading: true };
  try {
    const d = await liveFetch('/link/shop/redeem-list');
    if (U.sheet !== sh || U.user !== login) return;
    const item = d?.items?.find(x => x.itemID === itemId);
    if (!item || isDeliveryItem(item.name) || item.memberCode !== row.memberCode) sh.error = '待辦已變動，請重新核對。';
    else {
      sh.requiresQr = item.requiresQr === true;
      sh.itemName = item.name;
      sh.assignedName = item.maidName;
    }
  } catch (e) {
    if (U.sheet === sh && U.user === login) sh.error = liveMessage(e);
  } finally {
    if (U.sheet === sh && U.user === login) { sh.loading = false; render(); }
  }
}
function sheetTodoRedeemPick(sh) {
  const duty = onDutyMaidsForRedeem();
  let body = sh.loading ? '正在核對道具…' : sh.error ? esc(sh.error) : '';
  if (!body) {
    body = `<b>${esc(sh.itemName)}</b>` + (sh.assignedName ? `<span class="sub">原指名 ${esc(sh.assignedName)}</span>` : '');
    if (sh.requiresQr) body += btn('掃描限時使用碼', 'scanPendingItem', sh.itemId);
    else if (!duty.length) body += empty('user-x', '現在沒有在班的女僕可以核銷');
    else body += '<span class="cap soft">核銷後，業績與分潤算給所選的女僕。</span>' +
      duty.map(m => `<button class="row" style="width:100%;min-height:52px"${act('shopTodoRedeem', sh.itemId, m.id)}><b class="grow" style="text-align:left">${esc(m.name)}</b>${icon('chevron-right', 18, 3)}</button>`).join(HR);
  }
  return sheetFrame({ title: '道具核銷', left: tb('取消', 'closeSheet'), body, cls: 'short' });
}

// ---------- 女僕新待辦偵測（前景提示；徽章在 maidBadge） ----------
// 前景音效依本機帳號儲存。通知音效仍由既有推播偏好與系統控制。
// 共用裝置只保留女僕版兩個開關，不記登入帳號。店鋪沿用原本按帳號儲存的鍵。
function ledgerSoundKey() { return isMaidUser() ? 'yv-maid-foreground-sound' : 'yv-foreground-sound:' + U.user.id; }
function ledgerSoundEnabled() { return !!U.user && lsGet(ledgerSoundKey()) !== 'off'; }
const ledgerNotes = {
  success: [[0,698,.13],[.09,932,.18]],
  checkout: [[0,523,.16],[.09,659,.17],[.18,1047,.27]],
  failure: [[0,415,.14],[.11,311,.22]],
  todo: [[0,784,.18],[.115,1175,.18],[.27,988,.18],[.40,1568,.30]]
};
let ledgerAudio = null;
function primeLedgerAudio() {
  try {
    if (!ledgerSoundEnabled() || document.hidden || window.Capacitor?.getPlatform?.() === 'android') return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ledgerAudio ||= new AC();
    if (ledgerAudio.state === 'suspended') ledgerAudio.resume().catch(() => {});
  } catch { /* 瀏覽器可能限制自動播放 */ }
}
window.addEventListener('pointerup', primeLedgerAudio, true);
window.addEventListener('keydown', primeLedgerAudio, true);

function playLedgerSound(cue) {
  try {
    if (!ledgerSoundEnabled() || document.hidden || MSG_REC.stream || !ledgerNotes[cue]) return;
    const cap = window.Capacitor;
    if (cap?.getPlatform?.() === 'android') {
      // 一律由原生端先檢查靜音、震動、勿擾。插件缺少時也不要改走媒體聲道。
      cap.Plugins?.LedgerSounds?.play({ cue }).catch(() => {});
      return;
    }
    primeLedgerAudio();
    const ctx = ledgerAudio;
    if (!ctx || ctx.state !== 'running') return;
    for (const [offset, hz, length] of ledgerNotes[cue]) {
      const tone = ctx.createOscillator(), gain = ctx.createGain(), at = ctx.currentTime + offset;
      tone.type = 'sine'; tone.frequency.value = hz;
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(.15, at + .008);
      gain.gain.exponentialRampToValueAtTime(.0001, at + length);
      tone.connect(gain); gain.connect(ctx.destination); tone.start(at); tone.stop(at + length);
    }
  } catch { /* 聲音不是交易成功與否的依據 */ }
}
// 加購確認補丁由待送佇列存妥之後發事件。
window.addEventListener('ledger.addon.persisted', () => playLedgerSound('success'));
let maidTodoBaseline = null, maidTodoOwner = null;
function noteMaidTodos(todos, silent, detached = false) {
  if (!Array.isArray(todos?.services) || document.hidden || !U.user || isReviewStaff() ||
      (LIVE && !canHearMaidTodos())) return;
  if (maidTodoOwner !== U.user) { maidTodoOwner = U.user; maidTodoBaseline = null; }
  const services = todos.services;
  const ids = new Map(services.map(s => [s.id, s.qty ?? 1]));
  if (!maidTodoBaseline) { maidTodoBaseline = ids; return; }
  const fresh = services.filter(s => (s.qty ?? 1) > (maidTodoBaseline.get(s.id) ?? 0));
  maidTodoBaseline = ids;
  if (fresh.length && !silent) {
    // 總覽請求可能在切換分頁後才回來。非待辦畫面只保留通用文字。
    const detail = !detached && todoDetailsVisible();
    const text = detail ? (fresh.length === 1 ? `有新的待辦：${fresh[0].label}` : `有 ${fresh.length} 件新的待辦`) : '有新待辦';
    show('info', text, true);
    alertMaidTodo();
  }
}
// 新待辦提示音＋震動（2026-12-12 Yume：女僕個人帳號出現新待辦要發音效、加震動；設定那邊可以關震動）。
// 震動與聲音分開控制。
const MAID_TODO_VIBRATE_KEY = 'yv-maid-todo-vibrate';
function maidTodoVibrateOn() { try { return localStorage.getItem(MAID_TODO_VIBRATE_KEY) !== 'off'; } catch (e) { return true; } }
function alertMaidTodo() {
  if (document.hidden || !U.user || isReviewStaff() || (LIVE && !U.user.maidAccount)) return;
  playLedgerSound('todo');
  try { if (maidTodoVibrateOn() && navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) { /* 不支援震動 */ }
}

// ---------- 座位明細 ----------
function seatStatementHTML(sh, ss) {
  const KIND = { seatFee: '座位費', addon: '加購', interact: '專屬互動', wallet: '道具・線上' };
  const lineRow = l => seatShopDetail({id: l.detailId}) ? seatShopStatementRow(sh, ss, l) : `<div class="row" style="align-items:flex-start"><span class="grow stack" style="gap:1px;min-width:0"><b class="sub">${esc(l.label)}${l.qty > 1 ? ` ×${l.qty}` : ''}</b><span class="cap soft">${esc([KIND[l.kind] || '', l.at ? timeText(Date.parse(l.at) || 0) : ''].filter(Boolean).join('・'))}</span></span><b class="num">${money(l.amount)}</b></div>`;
  const frame = (lines, total) => card(stitle('消費明細') + (lines.length ? lines.map(lineRow).join(HR) : empty('inbox', '還沒有消費')) + HR + `<div class="row"><b class="grow">本次消費合計</b><b class="num" style="font-size:19px;color:var(--pink-deep)">${money(total)}</b></div>` + `<div class="cap soft">已用儲值餘額支付的項目不重收。本桌道具與專屬互動一起結帳。</div>`);
  if (!LIVE) {
    const lines = [{ kind: 'seatFee', label: '座位費', qty: 1, amount: seatFee(ss), at: new Date(ss.startedAt).toISOString() }, ...ss.addOns.map(a => ({ kind: 'addon', label: `${a.maidName}・${a.name}`, qty: a.quantity, amount: a.unitPrice * a.quantity, at: new Date(a.addedAt).toISOString() }))];
    return frame(lines, lines.reduce((s, l) => s + l.amount, 0));
  }
  if (sh.stmtError) return card(stitle('消費明細') + `<div class="sub bold" style="color:var(--danger)">明細讀取失敗：${esc(sh.stmtError)}</div>` + btn('再試一次', 'seatStmtRetry', null, { kind: 'secondary', ic: 'history' }));
  if (!sh.stmt) {
    if (!sh.stmtLoading) {
      sh.stmtLoading = true;
      // 審查桌只讀隔離快照的同一桌次。缺少明細時保留原有重試，不回退營運端點。
      const statement = LIVE.token?.startsWith('rs1_')
        ? liveFetch('/snapshot').then(d => {
            const st = d?.reviewStatement;
            if (st?.ok !== true || st.seat !== 'A1' || st.seatRecordId !== ss.id || st.memberCode !== null)
              throw new Error('座位紀錄已變更，請重新整理。');
            return st;
          })
        : liveFetch(`/link/shop/seat-statement?seatRecordId=${encodeURIComponent(ss.id)}`);
      statement.then(d => { sh.stmt = d; sh.stmtLoading = false; render(); })
        .catch(e => { sh.stmtError = liveMessage(e); sh.stmtLoading = false; render(); });
    }
    return card(stitle('消費明細') + `<div class="sub soft">明細讀取中…</div>`);
  }
  return frame(sh.stmt.lines || [], sh.stmt.total || 0);
}

// ---------- 座位客人資訊（2026-12-09 晚間 Yume 定案） ----------
// 暱稱＋「店裡主要推誰」＋歷次來店消費（後端 /link/shop/guest-profile）：主要推由後端照歷史消費歸屬推算
// （同業績統計口徑），只顯示名字，不顯示金額／門檻／分數；無紀錄回 null → 顯示「尚無明顯主要推」。
function seatGuestHTML(sh, ss) {
  const lineRow = l => `<div class="row" style="align-items:flex-start"><span class="grow stack" style="gap:1px;min-width:0"><b class="sub">${esc(l.label)}${l.qty > 1 ? ` ×${l.qty}` : ''}</b></span><b class="num">${money(l.amount)}</b></div>`;
  if (!LIVE) return card(stitle('客人資訊') + `<div class="sub soft">要接後端才看得到客人資訊。</div>`);
  if (sh.guestError) return card(stitle('客人資訊') + `<div class="sub bold" style="color:var(--danger)">客人資訊讀取失敗：${esc(sh.guestError)}</div>` + btn('再試一次', 'seatGuestRetry', null, { kind: 'secondary', ic: 'history' }));
  if (!sh.guest) {
    if (!sh.guestLoading) {
      sh.guestLoading = true;
      liveFetch(`/link/shop/guest-profile?seatRecordId=${encodeURIComponent(ss.id)}`)
        .then(d => { sh.guest = d; sh.guestLoading = false; render(); })
        .catch(e => { sh.guestError = liveMessage(e); sh.guestLoading = false; render(); });
    }
    return card(stitle('客人資訊') + `<div class="sub soft">客人資訊讀取中…</div>`);
  }
  const p = sh.guest;
  let body = card(stitle('客人資訊') + contactInfo('暱稱', p.name || '現場來賓', p.memberCode, p.contactReported) + info('主要推', p.mainPush ? esc(p.mainPush.maidName) : '尚無明顯主要推'));
  const visits = Array.isArray(p.visits) ? p.visits : [];
  if (visits.length) body += card(stitle('歷次來店', visits.length) + visits.map(v => `<div class="stack" style="gap:2px"><div class="row"><b class="grow sub">${esc(v.day || '')}・${esc(v.seat || '')}（${esc(v.status || '')}）</b><b class="num">${money(v.total || 0)}</b></div>${(v.lines || []).map(lineRow).join('')}</div>`).join(HR));
  return body;
}

// ---------- 加購確認 ----------
function sheetAddonConfirm(sh) {
  const ss = seatSession(sh.seatID), item = seatBoard().items.find(i => i.id === sh.itemID);
  if (!ss || !item) return sheetFrame({ title: '確認加購', left: tb('返回', 'addonBack'), cls: 'short', body: empty('circle-x', '找不到這個品項或座位') });
  const maid = seatBoard().maids.find(m => m.id === item.maidID), qty = sh.qty || 1;
  const body = card(`<b style="font-size:19px">${esc(maid?.name || '')}・${esc(item.name)}</b>${info('座位', sh.seatID)}${info('單價', money(item.price))}`
    + `<div class="row"><b class="grow">數量</b><button class="stepbtn minus"${act('addonQty', -1)} aria-label="減少">${icon('minus', 18, 3)}</button><b class="num q" style="min-width:36px;text-align:center">${qty}</b><button class="stepbtn plus"${act('addonQty', 1)} aria-label="增加">${icon('plus', 18, 3)}</button></div>`
    + info('金額', `${money(item.price)} × ${qty} ＝ ${money(item.price * qty)}`))
    + btn(`確認加購 ${money(item.price * qty)}`, 'seatAddConfirm', null, { ic: 'check', cls: 'addon-confirm' })
    + btn('取消', 'addonBack', null, { kind: 'secondary', ic: 'chevron-left' });
  return sheetFrame({ title: '確認加購', left: tb('返回', 'addonBack'), cls: 'short', body });
}

// ---------- 來賓資訊（點暱稱；與「我的來賓」明細同源，不顯示好感分數） ----------
function guestInfoOf(memberID) {
  if (LIVE) { const g = liveG(memberID); return g ? { name: g.name, level: g.level ?? 0, spend: g.spend ?? 0, lastVisit: g.lastVisit, chekiCount: g.chekiCount, specialCount: g.specialCount } : null; }
  const m = myMaid(); if (!m) return null;
  if (!MS().guests.some(x => x.memberID === memberID)) return null;
  const st = bondState(m.id, memberID), tc = guestTierCounts(m.id, memberID);
  const last = MS().visits.filter(v => v.maidID === m.id && v.memberID === memberID).map(v => v.day).sort().pop() || null;
  return { name: guestName(memberID), level: st.reached ? bondLevels().indexOf(st.reached) + 1 : 0, spend: st.spend, lastVisit: last, chekiCount: tc.cheki, specialCount: tc.special };
}
function sheetGuestInfo(sh) {
  const g = guestInfoOf(sh.id);
  const svcAt = sh.svc ? Date.parse(sh.svc.at) : NaN;
  const svc = sh.svc ? info('這筆互動', `${esc(sh.svc.shown || sh.svc.label)}${sh.svc.qty > 1 ? ` ×${sh.svc.qty}` : ''}${sh.svc.ord ? `・${esc(sh.svc.ord)}` : ''}`)
    + (sh.svc.seat ? info('座位', esc(sh.svc.seat)) : '') + (isFinite(svcAt) ? info('時間', timeText(svcAt)) : '') : '';
  const body = g ? card(`<b style="font-size:20px">${esc(g.name)}${contactBadge(sh.id)}</b>`
    + svc
    + ((g.chekiCount || g.specialCount) ? `<div class="cap" style="color:var(--pink-deep)"><b>${[g.chekiCount ? `拍立得 ${g.chekiCount} 張` : '', g.specialCount ? `特殊互動 ${g.specialCount} 次` : ''].filter(Boolean).join('・')}</b></div>` : '')
    + info('會員編號', memberNoText(sh.id)) + info('好感等級', `第 ${g.level} 級`) + info('累積消費', money(g.spend))
    + (g.lastVisit ? info('最後來店', dayText(String(g.lastVisit).slice(0, 10))) : ''))
    : card(svc + info('會員編號', memberNoText(sh.id)) + `<div class="sub soft">這位來賓還沒有跟你的互動紀錄。</div>`);
  return sheetFrame({ title: '來賓資訊', left: tb('完成', 'closeSheet'), body, cls: 'short' });
}

// ---------- 改密碼（首登強制＋自願更改共用） ----------
function pwFormState() { return U.pwForm || (U.pwForm = { current: '', next: '', confirm: '', error: null, busy: false }); }
var LOGIN_PW_MEMO = null, FIRST_PW = null; // 只放記憶體：剛登入用的暫時密碼，首登改密碼時不用再打一次；改完、登出、重開就沒了
// 這台快速登入清單裡存著的同帳號密碼（App 重開後記憶體沒了時的後備；清單本來就存在這台上，沒有多存任何東西）
const quickPwOfMe = () => { try { const me = [U.user?.id, U.user?.email].filter(Boolean).map(x => String(x).toLowerCase()); return liveQuickList().find(x => me.includes(String(x.account).trim().toLowerCase()))?.password || null; } catch { return null; } };
const firstPw = () => (LIVE?.mustChange && !U.pwForm?.needCurrent) ? (FIRST_PW || quickPwOfMe()) : null;
const firstPwKnown = () => !!firstPw();
function pwFieldsHTML() {
  const F = pwFormState(), type = F.show ? 'text' : 'password';
  return (firstPwKnown() ? '' : `<div class="field"><label for="f-pwForm-current">${LIVE?.mustChange ? '暫時密碼（店裡發給你的那一組）' : '目前密碼'}</label>${inp('pwForm.current', { type, ph: LIVE?.mustChange ? '暫時密碼' : '目前的密碼' })}</div>`)
    + `<div class="field"><label for="f-pwForm-next">新密碼（至少 8 碼）</label>${inp('pwForm.next', { type, ph: '新密碼' })}</div>`
    + `<div class="field"><label for="f-pwForm-confirm">再輸入一次新密碼</label>${inp('pwForm.confirm', { type, ph: '確認新密碼' })}</div>`
    + `<button class="switch" role="switch" id="pw-show" aria-checked="${!!F.show}"${act('pwShowToggle')}><b class="sub">顯示密碼</b><span class="knob"></span></button>`;
}
function viewForcePassword() {
  const F = pwFormState();
  const personal = isMaidUser();
  const exit = btn('登出', 'forceSignOut', null, { kind: 'secondary', ic: 'log-out', style: '--b:var(--danger)', dis: !personal && F.busy });
  return `<div style="min-height:100dvh;display:flex;align-items:center;justify-content:center;padding:20px"><div style="width:100%;max-width:420px">`
    + (personal ? `<div style="position:sticky;top:var(--sat,env(safe-area-inset-top,0px));z-index:20;background:var(--cream);padding:8px 0">${exit}</div>` : '')
    + card(`<b style="font-size:20px">先設定你的新密碼</b><div class="sub soft">這是你的第一次登入。用暫時密碼登入後，要先換成你自己的密碼，才能開始使用其他功能。</div>`
      + pwFieldsHTML()
      + (F.error ? `<div class="sub bold" style="color:var(--danger)">${esc(F.error)}</div>` : '')
      + btn(F.busy ? '儲存中…' : '設定新密碼', 'pwSubmit', null, { ic: 'lock', dis: F.busy })
      + (personal ? '' : exit))
    + `</div></div>`;
}
function sheetPassword(sh) {
  const F = pwFormState();
  const body = card(pwFieldsHTML()
    + (F.error ? `<div class="sub bold" style="color:var(--danger)">${esc(F.error)}</div>` : '')
    + btn(F.busy ? '儲存中…' : '儲存新密碼', 'pwSubmit', null, { ic: 'lock', dis: F.busy }));
  return sheetFrame({ title: '更改密碼', left: tb('取消', 'closeSheet'), body, cls: 'short' });
}

// ---------- Coser 請款 ----------
const CLAIMS = { mine: null, mineError: null, review: null, reviewError: null, loading: false, reviewLoading: false };
function claimsEntryVisible() {
  if (!LIVE || !U.user) return false;
  if (role() === 'company') return true;
  if (role() === 'coser' && !isMaidUser()) return CLAIMS.mine?.canClaim === true;
  return false;
}
async function loadClaimsMine() {
  if (!LIVE?.token || CLAIMS.loading) return;
  const login = U.user;
  CLAIMS.loading = true;
  try { CLAIMS.mine = await liveFetch('/claims/mine'); CLAIMS.mineError = null; }
  catch (e) { if (login === U.user) CLAIMS.mineError = liveMessage(e); }
  finally { if (login === U.user) { CLAIMS.loading = false; render(); } }
}
async function loadClaimsReview() {
  if (!LIVE?.token || CLAIMS.reviewLoading) return;
  const login = U.user;
  CLAIMS.reviewLoading = true;
  try { const d = await liveFetch('/claims/review'); CLAIMS.review = d.claims || []; CLAIMS.reviewError = null; }
  catch (e) { if (login === U.user) CLAIMS.reviewError = liveMessage(e); }
  finally { if (login === U.user) { CLAIMS.reviewLoading = false; render(); } }
}
function claimStatusPill(status) {
  const style = { '待審核': 'background:var(--orange-pale, #FBEED3);color:var(--orange-deep, #9A5B00)', '已通過': 'background:var(--green-pale, #E2F2DF);color:var(--green-deep, #2F6B2F)', '已銷帳': 'background:var(--gray-pale);color:var(--ink-soft)', '退回': 'background:#FBE3E3;color:var(--danger)' }[status] || '';
  return `<span class="pill" style="${style}">${esc(status)}</span>`;
}
function claimCard(c, review) {
  const items = (c.items || []).map(i => `<div class="row"><span class="grow">${esc(i.name)}</span><b class="num">${money(i.amount)}</b></div>`).join(HR);
  let h = `<div class="row"><b class="grow">${review ? esc(c.cosName || '') + '・' : ''}${esc(timeText(Date.parse(c.createdAt) || nowMs()))}</b>${claimStatusPill(c.status)}</div>` + items + HR
    + `<div class="row"><b class="grow">合計</b><b class="num" style="color:var(--pink-deep)">${money(c.total)}</b></div>`
    + (c.note ? `<div class="cap soft">備註：${esc(c.note)}</div>` : '')
    + (c.receipts?.length ? `<div class="claim-receipts">${c.receipts.map(u => { const href = safeMediaUrl(u); return href ? `<a href="${esc(href)}" target="_blank" rel="noopener"><img src="${esc(href)}" alt="單據"></a>` : ''; }).join('')}</div>` : '')
    + (c.status === '退回' && c.rejectReason ? `<div class="sub bold" style="color:var(--danger)">退回理由：${esc(c.rejectReason)}</div>` : '');
  if (review) {
    if (c.status === '待審核') h += `<div class="row g8">${btn('通過', 'claimApprove', c.id, { ic: 'check' })}${btn('退回', 'claimRejectOpen', c.id, { kind: 'secondary', ic: 'circle-x' })}</div>`;
    else if (c.status === '已通過') h += btn('銷帳', 'claimSettle', c.id, { ic: 'check' });
  }
  return card(h);
}
function viewCoserClaims() {
  if (!LIVE) return { title: '請款', cls: 'narrowcol', html: card(empty('lock', '本機展示模式沒有請款功能')) };
  if (!CLAIMS.mine && !CLAIMS.mineError) { loadClaimsMine(); return { title: '請款', cls: 'narrowcol', html: card(`<div class="sub soft">讀取中…</div>`) }; }
  if (CLAIMS.mineError) return { title: '請款', cls: 'narrowcol', html: card(`<div class="sub bold" style="color:var(--danger)">讀取失敗：${esc(CLAIMS.mineError)}</div>` + btn('再試一次', 'claimsRetry', null, { kind: 'secondary', ic: 'history' })) };
  const mine = CLAIMS.mine;
  let html = card(`<b>請款</b><div class="cap soft">方案：${esc(mine.plan || '')}</div>`
    + (mine.canClaim ? btn('新增請款', 'claimNew', null, { ic: 'plus' }) : `<div class="sub soft">只有 40% 方案的 Coser 可以請款。</div>`));
  html += mine.claims?.length ? mine.claims.map(c => claimCard(c, false)).join('') : card(empty('inbox', '還沒有請款紀錄'));
  return { title: '請款', cls: 'narrowcol', html };
}
function viewClaimsReview() {
  if (!LIVE) return { title: '請款審核', cls: 'narrowcol', html: card(empty('lock', '本機展示模式沒有請款功能')) };
  if (!CLAIMS.review && !CLAIMS.reviewError) { loadClaimsReview(); return { title: '請款審核', cls: 'narrowcol', html: card(`<div class="sub soft">讀取中…</div>`) }; }
  if (CLAIMS.reviewError) return { title: '請款審核', cls: 'narrowcol', html: card(`<div class="sub bold" style="color:var(--danger)">讀取失敗：${esc(CLAIMS.reviewError)}</div>` + btn('再試一次', 'claimsRetry', null, { kind: 'secondary', ic: 'history' })) };
  const html = CLAIMS.review.length ? CLAIMS.review.map(c => claimCard(c, true)).join('') : card(empty('inbox', '目前沒有請款單'));
  return { title: '請款審核', cls: 'narrowcol', html };
}
function sheetClaimForm(sh) {
  const rows = sh.items.map((it, i) => `<div class="row g8"><span class="grow">${inp(`sheet.items.${i}.name`, { ph: '項目名稱（例：服裝）' })}</span><span style="width:120px;flex:none">${inp(`sheet.items.${i}.amount`, { ph: '金額', num: true })}</span>${sh.items.length > 1 ? `<button class="stepbtn minus"${act('claimItemDel', i)} aria-label="刪除這一筆">${icon('minus', 16, 3)}</button>` : ''}</div>`).join('');
  const body = card(`<b>請款項目</b>` + rows
    + (sh.items.length < 30 ? btn('加一筆項目', 'claimItemAdd', null, { kind: 'secondary', ic: 'plus' }) : '')
    + `<div class="field"><label for="f-sheet-note">備註</label>${inp('sheet.note', { ph: '備註（可不填）', area: true })}</div>`
    + `<div class="cap soft">單據照片（可不附，最多 10 張）</div>`
    + `<div class="row g8 wrap"><label class="cbtn ghost filebtn">${icon('image', 16)}<span>上傳單據照片</span><input type="file" accept="image/*" multiple data-photos="claimReceipt" hidden></label>`
    + sh.receipts.map((u, i) => { const src = safeMediaUrl(u); return src ? `<span class="claim-thumb"><img src="${esc(src)}" alt="單據"><button class="claim-del"${act('claimReceiptDel', i)} aria-label="移除單據">${icon('x', 12, 3)}</button></span>` : ''; }).join('') + `</div>`
    + (sh.error ? `<div class="sub bold" style="color:var(--danger)">${esc(sh.error)}</div>` : '')
    + btn(sh.busy ? '送出中…' : '送出請款', 'claimSubmit', null, { ic: 'check', dis: sh.busy }));
  return sheetFrame({ title: '新增請款', left: tb('取消', 'closeSheet'), body });
}
function sheetClaimReject(sh) {
  const body = card(`<div class="field"><label for="f-sheet-reason">退回理由（必填）</label>${inp('sheet.reason', { ph: '為什麼退回', area: true })}</div>`
    + (sh.error ? `<div class="sub bold" style="color:var(--danger)">${esc(sh.error)}</div>` : '')
    + btn('送出退回', 'claimRejectSubmit', null, { ic: 'circle-x' }));
  return sheetFrame({ title: '退回請款', left: tb('取消', 'closeSheet'), body, cls: 'short' });
}
async function claimReviewPost(id, body, okMsg) {
  try { await liveFetch(`/claims/${encodeURIComponent(id)}/review`, body); CLAIMS.review = null; loadClaimsReview(); show('success', okMsg); }
  catch (e) { show('failure', liveMessage(e)); }
}

// ---------- 新增動作 ----------
Object.assign(A, {
  cancelAddonAsk(id) { if (!U.sheet) askSeatAddonCancel(null, id); },
  shopTodosRetry() { loadShopTodos(); },
  shopTodoDone(kind, id, doneKey) { if (kind === 'addon') shopTodoPost('/link/shop/addon-done', { detailId: id, doneKey }); else shopTodoPost(kind === 'basic' ? '/link/shop/basic-done' : '/link/shop/interact-done', { orderId: id }); },
  // 2026-12-11 修復（終審 F-N2）：取消後不能復原，先跳確認，確定才取消（原本點一下就生效）
  shopTodoCancelBasic(id) { askServiceCancel('basic', id); },
  shopTodoUnfinishedDone(kind, id, doneKey) { if (kind === 'basic') shopTodoPost('/link/shop/basic-done', { orderId: id }); else if (kind === 'interact') shopTodoPost('/link/shop/interact-done', { orderId: id }); else shopTodoPost('/link/shop/addon-done', { detailId: id, doneKey }); },
  shopTodoRedeem(itemId, maidId) {
    const sh = U.sheet;
    if (sh?.type !== 'todoRedeemPick' || sh.itemId !== itemId || sh.loading || sh.error || sh.requiresQr || !sh.itemName) return;
    if (!onDutyMaidsForRedeem().some(m => m.id === maidId)) return show('failure', '請重新選擇當班女僕。');
    U.redeem ||= { code: '', busy: false, list: null };
    if (!redeemReady(U.redeem)) return;
    U.sheet = null;
    return doRedeemItem(itemId, maidId);
  },
  shopTodoRedeemPick: openTodoRedemption,
  // iPad 快捷打卡（2026-12-10，審查 M-02）：開生日輸入視窗；送出後後端回一整份新的待辦面板（她的狀態跟著換）
  openBdayCheck(maidID, mode) {
    const g = birthdayRow(maidID, mode); if (!g) return;
    SHOP_CHECKIN.done = null;
    const shiftId = mode === 'out' ? g.shiftID : undefined;
    U.sheet = { type: 'bdayCheck', mode, maidID, name: g.name, ownerID: U.user.id, shiftId,
      shiftLabel: shiftId ? `${g.period} · ${g.day}` : '', birthday: '', error: null, busy: false };
  },
  async bdayCheckSubmit() {
    const sh = U.sheet; if (!sh || sh.type !== 'bdayCheck' || sh.busy) return;
    const digits = String(sh.birthday || '').replace(/\D/g, ''); if (digits.length < 4) return;
    if (!LIVE?.token) { sh.error = '要接後端才能打卡。'; return; }
    if (SHOP_TODOS.busy) { sh.error = '正在處理上一筆，請稍等一下'; return; }
    const login = U.user, token = LIVE.token, out = sh.mode === 'out';
    const g = birthdayRow(sh.maidID, sh.mode);
    if (!g || login.id !== sh.ownerID || (out && g.shiftID !== sh.shiftId)) {
      sh.error = '班次已變更，請重新整理後再試。'; return;
    }
    sh.busy = true; sh.error = null; SHOP_TODOS.busy = true; render();
    try {
      const data = await liveFetch(out ? '/link/shop/birthday-checkout' : '/link/shop/birthday-checkin', {
        maidId: sh.maidID, birthday: digits, ...(out && sh.shiftId ? { shiftId: sh.shiftId } : {})
      });
      if (login !== U.user || token !== LIVE.token) return;
      ++todoRevision; // 忽略早於這次打卡、稍後才回來的舊待辦名單
      SHOP_TODOS.loading = false;
      SHOP_TODOS.data = data;
      SHOP_TODOS.error = null; SHOP_TODOS.updatedAt = nowMs();
      SHOP_CHECKIN.done = sh.mode === 'out' ? `${sh.name} 已下班，辛苦了` : `${sh.name} 已報到`;
      if (U.sheet === sh) U.sheet = null;
      show('success', SHOP_CHECKIN.done);
      liveRefresh(false); // 班表頁的狀態跟著換成後端最新的
    } catch (e) {
      if (login !== U.user || token !== LIVE.token) return;
      sh.error = liveMessage(e);
      if (e.code === 'shift_changed') refreshShopTodos();
    }
    finally { sh.busy = false; if (login === U.user) SHOP_TODOS.busy = false; render(); }
  },
  seatStmtRetry() { const sh = U.sheet; if (sh) { sh.stmt = null; sh.stmtError = null; sh.stmtLoading = false; } },
  seatGuestRetry() { const sh = U.sheet; if (sh) { sh.guest = null; sh.guestError = null; sh.guestLoading = false; render(); } },
  seatAddPick(itemID) { const sh = U.sheet; if (!sh || sh.type !== 'seat') return; U.sheet = { type: 'addonConfirm', seatID: sh.id, recordID: sh.recordID, itemID, qty: 1, openMaids: sh.openMaids }; },
  addonQty(d) { const sh = U.sheet; if (sh?.type === 'addonConfirm') sh.qty = Math.min(99, Math.max(1, (sh.qty || 1) + (parseInt(d, 10) || 0))); },
  addonBack() { const sh = U.sheet; U.sheet = sh?.seatID ? { type: 'seat', id: sh.seatID, recordID: sh.recordID, step: 'addOn', openMaids: sh.openMaids } : null; },
  async seatAddConfirm() {
    const sh = U.sheet; if (sh?.type !== 'addonConfirm' || sh.persisting) return;
    const ss = seatSession(sh.seatID), item = seatBoard().items.find(i => i.id === sh.itemID), qty = sh.qty;
    const maid = item && seatBoard().maids.find(m => m.id === item.maidID);
    if (!ss || sh.recordID !== ss.id || !maid || !Number.isSafeInteger(qty) || qty < 1 || qty > 99) {
      show('failure', '座位或品項有變動，請重新核對加購。'); return;
    }
    if (LIVE && (!LIVE.token || LIVE.mustChange || !shopLiveRole(U.user) || !onDutyMaidsForRedeem().some(m => m.id === maid.id))) {
      show('failure', '請確認登入狀態和女僕出勤後再加購。'); return;
    }
    const before = LIVE ? shopCapture() : null;
    const prior = ss.addOns.map(a => ({ ...a }));
    try {
      seatAddOn(sh.seatID, sh.itemID, U.user, qty);
      if (LIVE) {
        const ops = shopSyncDiff(before, true);
        if (!ops?.some(op => op.db === 'seatAddOns' && !op.trash && op.relations?.['座位紀錄']?.includes(ss.id))) {
          fail('加購明細沒有存好，請重新核對。');
        }
        if (!liveStage(ops)) fail('加購未儲存，請檢查裝置儲存空間後重試。');
        if (ledgerPersonal(U.user)) {
          const owner = U.user;
          sh.persisting = true;
          const stored = await maidLedgerSaved();
          sh.persisting = false;
          if (owner !== U.user || U.sheet !== sh) return;
          if (!stored) fail(maidLedgerWarning);
        }
      } else {
        localStorage.setItem(DATA_KEY, dataSnapshot());
      }
    } catch (e) {
      ss.addOns = prior;
      show('failure', e instanceof AppError ? e.message : '加購未儲存，請檢查裝置儲存空間後重試。');
      return;
    }
    U.sheet = { type: 'seat', id: sh.seatID, recordID: sh.recordID, step: 'addOn', openMaids: sh.openMaids };
    const unit = item.name.includes('拍立得') ? '張' : '份';
    ask('已加購', `${sh.seatID}・${maid.name}・${item.name} × ${qty} ${unit}・${money(item.price * qty)}（${LIVE ? '已存本機，待同步' : '已存本機測試資料'}）`, [], '好');
    window.dispatchEvent(new Event('ledger.addon.persisted'));
    if (LIVE) liveFlush();
    if (ledgerPersonal(U.user)) render();
  },
  openGuestInfo(memberID, svcId) {
    // 從待辦點品項名稱開啟時（svcId 有值），把這筆互動一起帶進小卡；從訊息／書信點暱稱開啟時維持原樣
    const svc = svcId ? (LIVE ? (LMx()?.todos?.services || []) : (myMaid() ? localMaidTodos(myMaid().id).services : [])).find(s => s.id === svcId) : null;
    U.sheet = { type: 'guestInfo', id: memberID, ...(svc ? { svc: { label: svc.label, shown: svcShownLabel(svc), ord: svcOrdinalText(svc), qty: svc.qty, seat: svc.seat || null, at: svc.at } } : {}) };
  },
  forceSignOut() {
    if (!LIVE?.mustChange || !U.user || (!isMaidUser() && U.pwForm?.busy)) return;
    liveSignOut();
    U.pwForm = null; U.user = null; U.sheet = null; U.confirm = null; U.toast = null;
    U.stack = []; U.homeCoserID = null; resetCart(); scrollTop();
  },
  openPasswordSheet() { U.pwForm = { current: '', next: '', confirm: '', error: null, busy: false }; U.sheet = { type: 'password' }; },
  pwShowToggle() { const F = pwFormState(); F.show = !F.show; },
  async pwSubmit() {
    const F = pwFormState(); if (F.busy) return;
    const cur = firstPw() || F.current || '', nxt = F.next || '', cfm = F.confirm || '';
    const fail = m => { F.error = m; render(); };
    if (!cur) return fail('請輸入目前密碼');
    if (nxt.length < 8) return fail('新密碼至少要 8 碼');
    if (nxt === cur) return fail('新密碼不能跟目前密碼一樣');
    if (nxt !== cfm) return fail('兩次輸入的新密碼不一致');
    F.busy = true; F.error = null; render();
    const login = U.user, token = LIVE.token;
    try {
      const r = await liveFetch('/auth/password', { current: cur, new: nxt });
      if (U.user !== login || LIVE.token !== token) return;
      LIVE.token = r.token; LIVE.mustChange = false; FIRST_PW = null;
      // 這台的快速登入清單裡如果存著這個帳號，密碼跟著換新（不然下次點快速登入會用舊密碼、登不進去）
      try { const me = [login?.id, login?.email].filter(Boolean).map(x => String(x).toLowerCase()); const hit = liveQuickList().find(x => me.includes(String(x.account).trim().toLowerCase())); if (hit) saveLiveQuick(hit.account, nxt); } catch {}
      saveLedgerSession();
      U.pwForm = null; U.sheet = null;
      show('success', '密碼已更新');
      liveFlush(); liveRefresh(false);
      if (!isReviewStaff() && !isMaidUser()) {
        await loadPushPrefs(true);
        if (U.user === login && LIVE.token === r.token && PUSH_PREFS.loaded && PUSH_PREFS.pushEnabled) pushActivate();
      }
    } catch (e) {
      if (U.user !== login || LIVE.token !== token) return;
      if (e.status === 401 && e.code !== 'invalid_credentials') liveExpired();
      else if (e.code === 'invalid_credentials' && LIVE?.mustChange && !F.needCurrent && !F.current) { FIRST_PW = null; F.needCurrent = true; F.error = '暫時密碼對不上，請輸入一次店裡發給你的暫時密碼。'; }
      else F.error = liveMessage(e);
    }
    finally { if (U.pwForm === F) U.pwForm.busy = false; render(); }
  },
  claimsRetry() { if (role() === 'company') { CLAIMS.reviewError = null; loadClaimsReview(); } else { CLAIMS.mineError = null; loadClaimsMine(); } },
  claimNew() { U.sheet = { type: 'claimForm', items: [{ name: '', amount: '' }], note: '', receipts: [], error: null, busy: false }; },
  claimItemAdd() { const sh = U.sheet; if (sh?.type === 'claimForm' && sh.items.length < 30) sh.items.push({ name: '', amount: '' }); },
  claimItemDel(i) { const sh = U.sheet; if (sh?.type === 'claimForm' && sh.items.length > 1) sh.items.splice(+i, 1); },
  claimReceiptDel(i) { const sh = U.sheet; if (sh?.type === 'claimForm') sh.receipts.splice(+i, 1); },
  async claimSubmit() {
    const sh = U.sheet; if (!sh || sh.type !== 'claimForm' || sh.busy) return;
    const items = sh.items.map(x => ({ name: (x.name || '').trim(), amount: Math.floor(Number(x.amount) || 0) })).filter(x => x.name || x.amount > 0);
    if (!items.length || items.some(x => !x.name || !(x.amount > 0))) { sh.error = '每個項目都要有名稱和金額（至少一筆）。'; render(); return; }
    sh.busy = true; sh.error = null; render();
    try {
      await liveFetch('/claims', { items, note: (sh.note || '').trim(), receiptUrls: sh.receipts });
      U.sheet = null; CLAIMS.mine = null; loadClaimsMine();
      show('success', '請款已送出');
    } catch (e) { sh.error = liveMessage(e); }
    finally { if (U.sheet === sh) sh.busy = false; render(); }
  },
  claimApprove(id) { claimReviewPost(id, { action: 'approve' }, '已通過'); },
  claimSettle(id) { claimReviewPost(id, { action: 'settle' }, '已銷帳'); },
  claimRejectOpen(id) { U.sheet = { type: 'claimReject', id, reason: '', error: null }; },
  claimRejectSubmit() {
    const sh = U.sheet; if (!sh || sh.type !== 'claimReject') return;
    const reason = (sh.reason || '').trim();
    if (!reason) { sh.error = '退回要填理由'; render(); return; }
    U.sheet = null;
    claimReviewPost(sh.id, { action: 'reject', reason }, '已退回');
  },
});
liveWrapActions(); // 2026-12-10 修復：上面這一批動作是在第一次包裝之後才加進 A 的（含加購確認 seatAddConfirm），補包一次，寫入才會送到後端

// 店家「專屬拍立得鎖」沿用原生版的查看、確認、輸入與送出前重讀。密碼只在這次操作使用。
const ShopInteraction = (() => {
  const path = '/link/shop/interact-lock';
  const allowed = () => !!LIVE?.token && !LIVE.mustChange && !LIVE.token.startsWith('rs1_') &&
    isScheduleManager(U.user) && !isReviewStaff();
  const open = () => U.sheet?.type === 'shopInteraction';
  let owner = null, state = null, current = null, error = '', last = 0;
  const reset = () => {
    owner = state = current = null; error = ''; last = 0;
    if (open()) U.sheet = null;
  };
  const active = task => task === current && owner === U.user && allowed();
  const status = () => state?.locked ? '已鎖住' : '開放中';
  const validate = result => {
    if (result?.ok !== true || typeof result.locked !== 'boolean') throw new Error('無法確認專屬拍立得鎖的狀態。');
    return result;
  };
  const message = e => e.status ? liveMessage(e) : '無法確認鎖的狀態，請重新讀取。';
  async function read() {
    if (current || !allowed() || owner !== U.user) return;
    const task = current = {};
    error = '';
    try {
      const data = validate(await liveFetch(path));
      if (active(task)) state = data;
    } catch (e) {
      if (active(task)) { state = null; error = message(e); }
    } finally {
      if (active(task)) {
        current = null; last = Date.now();
        if (open() || (seatMapOpen() && !U.sheet && !U.confirm)) render();
      }
    }
  }
  function guard() {
    if ((owner && (owner !== U.user || !allowed())) || (open() && !owner)) reset();
  }
  function entry() {
    if (!allowed()) return '';
    if (owner !== U.user) { reset(); owner = U.user; }
    if (!document.hidden && !open() && !current && Date.now() - last > 20000) read();
    return `<button id="shop-interaction" class="cbtn ghost"${act('shopInteractionOpen')}>專屬拍立得鎖・${state ? status() : error ? '重試' : '讀取中'}</button>`;
  }
  function sheet() {
    const sh = U.sheet;
    const busy = !!current;
    const target = sh.target;
    let body = '<div class="cap soft">這把鎖影響全店專屬互動的新購。鎖住後不會取消或退款，既有訂單照常處理。解鎖後仍依商品與功能設定開放。</div>';
    if (error) body += `<div role="alert" class="sub bold" style="color:var(--danger)">${esc(error)}</div>`;
    if (target != null) {
      body += `<div class="field"><label for="shop-interaction-pin">輸入密碼，${target ? '鎖住專屬拍立得' : '解除鎖定'}</label><input class="input" id="shop-interaction-pin" type="password" inputmode="numeric" maxlength="32" autocomplete="off"${busy ? ' disabled' : ''}></div>`;
      body += btn(busy ? '處理中…' : target ? '鎖住' : '解除鎖定', 'shopInteractionSubmit', null, { dis: busy });
    } else if (state) {
      const by = state.updatedBy && state.updatedAt ? `<div class="cap soft">最後操作　${esc(state.updatedBy)}・${esc(new Date(state.updatedAt).toLocaleString('zh-TW'))}</div>` : '';
      body += card(`<b>${status()}・全店專屬互動</b>${by}`);
      if (state.configured === false) body += '<div class="sub bold">密碼還沒設定，請找管理員。</div>';
      body += btn(state.locked ? '解除鎖定' : '鎖住專屬拍立得', 'shopInteractionAsk', null, { dis: busy || state.configured === false });
    } else body += btn(busy ? '讀取中…' : '重新讀取', 'shopInteractionRetry', null, { dis: busy });
    return sheetFrame({ title: '專屬拍立得鎖', left: tb('關閉', 'closeSheet'), body });
  }
  Object.assign(A, {
    shopInteractionOpen() {
      if (!allowed() || owner !== U.user) return;
      U.sheet = { type: 'shopInteraction' };
      read();
    },
    shopInteractionRetry() { if (open()) read(); },
    shopInteractionAsk() {
      if (!allowed() || !open() || owner !== U.user || current || !state || state.configured === false) return;
      const sh = U.sheet, target = !state.locked;
      ask(target ? '要暫停全店專屬互動的新購嗎？' : '要解除專屬拍立得鎖嗎？',
        target ? '鎖住後暫停全店專屬互動的新購。既有訂單照常處理。' : '解除後，專屬互動仍依商品與功能設定開放。',
        [{ label: '下一步輸入密碼', danger: target, run: () => { if (U.sheet === sh && owner === U.user) sh.target = target; } }], '取消');
    },
    async shopInteractionSubmit() {
      if (!allowed() || !open() || owner !== U.user || current || !state || U.sheet.target == null) return;
      const field = document.getElementById('shop-interaction-pin'), sh = U.sheet, locked = sh.target;
      const pin = field?.value.trim();
      if (!pin) { error = '請輸入密碼。'; return; }
      field.value = '';
      const task = current = {}; error = '';
      try {
        const fresh = validate(await liveFetch(path));
        if (!active(task)) return;
        state = fresh;
        if (U.sheet !== sh || document.hidden) return;
        if (fresh.locked === locked || fresh.configured === false) {
          error = '狀態已變動，請重新確認。'; sh.target = null; return;
        }
        const saved = validate(await liveFetch(path, { locked, pin }));
        if (!active(task)) return;
        state = saved; sh.target = null;
        if (state.locked !== locked) { error = '狀態已變動，請重新確認。'; return; }
        if (U.sheet === sh) U.sheet = null;
        show('success', locked ? '已鎖住專屬拍立得' : '已解除鎖定');
      } catch (e) {
        if (active(task)) { state = null; sh.target = null; error = message(e); show('failure', error); }
      } finally {
        if (active(task)) { current = null; last = Date.now(); render(); }
      }
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && open()) { U.confirm = U.sheet = null; render(); }
    if (!document.hidden && allowed() && seatMapOpen()) read();
  });
  setInterval(() => {
    if (!document.hidden && allowed() && seatMapOpen() && !U.sheet && !U.confirm && Date.now() - last >= 19000) read();
  }, 20000);
  return { guard, entry, sheet, reset };
})();

// 學院音樂（2026-12-14 Yume 定案）：不自建播放器、不抓曲目清單；
// 面板內直接內嵌 https://sci-maid.moe/music（該頁已允許被 sci-maid.moe 內嵌）。
// 入口資格比照原制：僅店鋪管理帳號（shop / yume.shop）、已登入、非首登改密碼、非審查帳號。
const AcademyMusic = (() => {
  const frameUrl = 'https://sci-maid.moe/music';
  const eligible = () => !!LIVE?.token && !LIVE.mustChange && !LIVE.token.startsWith('rs1_')
    && U.user?.role === 'shopManager' && ['shop', 'yume.shop'].includes(U.user.id);
  let owner = null;
  const visible = () => U.sheet?.type === 'academyMusic';
  function reset() {
    owner = null;
    if (visible()) U.sheet = null;
  }
  function guard() {
    if (!visible()) owner = null;
    if ((owner && (owner !== U.user || !eligible())) || (!owner && visible())) reset();
    return !!owner;
  }
  Object.assign(A, {
    musicOpen() {
      guard();
      if (!eligible()) return;
      owner = U.user;
      U.sheet = { type: 'academyMusic' };
    }
  });
  function entry() {
    if (!eligible()) return '';
    return card(`<button class="row" id="more-music" style="width:100%;min-height:52px"${act('musicOpen')}>
      <span style="color:var(--pink)" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M8 18V5l13-3v13M8 9l13-3"/><ellipse cx="5" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="15" rx="3" ry="2.5"/></svg></span>
      <span class="grow" style="text-align:left;overflow-wrap:anywhere"><b>學院音樂</b></span>${icon('chevron-right', 18, 3)}</button>`, 'p8');
  }
  function sheet() {
    if (!guard()) return '';
    const body = `<p class="cap soft">點選播放才會開始。若無法載入，請關閉回到記帳。</p><iframe id="music-frame" src="${frameUrl}" title="學院音樂" style="display:block;width:100%;height:min(62vh,560px);min-height:360px;border:0;border-radius:12px" allow="autoplay; encrypted-media" loading="lazy" referrerpolicy="same-origin"></iframe><div class="cap soft" style="margin-top:8px">音樂在內嵌頁面裡播放；關閉面板會停止播放。</div>`;
    return sheetFrame({ title: '學院音樂', left: tb('關閉', 'closeSheet'), body });
  }
  return { entry, sheet, reset, guard };
})();


// 記帳端 OTA。只在新的原生包正式開通時改這一個開關，勿由網址或 localStorage 開啟。
const LEDGER_OTA_ENABLED = false;
const LEDGER_OTA_FEED = 'https://sci-maid.moe/ota/ledger/updates.json';

async function ledgerOtaReady() {
  try {
    const cap = window.Capacitor;
    if (!['android', 'ios'].includes(cap?.getPlatform?.()) || !APP.firstElementChild) return;
    const updater = cap.Plugins?.CapacitorUpdater;
    if (typeof updater?.notifyAppReady !== 'function') return;

    // 原生本機確認與連線開關分離。只在 POS 初始化及首次 render 成功後送出，不等業務 API。
    // 不從 async 函式回傳 updater 本身，避免 Capacitor Proxy 被當成 thenable。
    const gen = window.__CAPGO_READY_GEN;
    await updater.notifyAppReady(Number.isInteger(gen) ? { loadGeneration: gen } : {});
    if (!LEDGER_OTA_ENABLED || !LEDGER_OTA_FEED) return;
    const feed = new URL(LEDGER_OTA_FEED);
    if (feed.protocol !== 'https:' || feed.username || feed.password || feed.search || feed.hash ||
        feed.pathname !== '/ota/ledger/updates.json') return;
    installLedgerOtaGate(updater, feed);
  } catch { /* 舊殼、缺外掛或設定錯誤均不阻擋收銀。 */ }
}

function installLedgerOtaGate(updater, feed) {
  const CALL_MS = 15_000, STALL_MS = (120 + 30) * 1000, DEDUPE_MS = 30_000;
  const failedKey = 'yv-ledger-ota-failed';
  let failedVersion = lsGet(failedKey);
  let lastCheck = -Infinity, checking = false, currentRun = null;
  let lastInput = -Infinity, paused = false;
  const touch = () => { lastInput = Date.now(); };
  for (const event of ['pointerdown', 'pointerup', 'keydown', 'input']) APP.addEventListener(event, touch, true);

  // 換桌等直接 POST 在拖曳結束後仍可能進行中。只允許空閒的頂層畫面。
  function idle(allowRefresh = false) {
    return !paused && !document.hidden && !composing && !seatDrag && !ledgerPendingWrites &&
      !U.sheet && !U.confirm && !U.toast && !U.stack.length && !U.cart.length &&
      !U.cartMember && !U.cartMemberPick && !U.cartDebtor && !U.maidStoryDraft &&
      !U.login.busy && !U.login.forgot && !U.login.password && !U.redeem?.busy && !U.redeem?.scanning && !U.redeem?.redeemingID &&
      !LIVE?.sending && (allowRefresh || !LIVE?.refreshing) && !LIVE?.outbox.length && !LIVE?.mustChange &&
      !LIVE?.maidBusy && !MAID_PENDING_DONE.size && !SHOP_TODOS.busy &&
      (!U.user || ['home', 'more', 'seats', 'mHome'].includes(U.section)) &&
      !document.activeElement?.matches('input, textarea, select, [contenteditable]') &&
      Date.now() - lastInput >= 5000;
  }

  function deadline(promise) {
    let timer;
    const expiry = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('timeout')), CALL_MS); });
    return Promise.race([promise, expiry]).finally(() => clearTimeout(timer));
  }

  // 外殼可用 1.2，發佈一律使用三段數字。拒絕同版、降版和無法比較的版號。
  function newer(version, base) {
    const valid = v => typeof v === 'string' && /^(0|[1-9]\d{0,8})(\.(0|[1-9]\d{0,8})){1,2}$/.test(v);
    if (!valid(version) || version.split('.').length !== 3 || !valid(base)) return false;
    const a = version.split('.').map(Number), b = base.split('.').map(Number);
    const i = a.findIndex((n, i) => n !== (b[i] ?? 0));
    return i !== -1 && a[i] > (b[i] ?? 0);
  }

  async function check() {
    if (checking || currentRun || paused || document.hidden || navigator.onLine === false ||
        Date.now() - lastCheck < DEDUPE_MS) return;
    checking = true;
    lastCheck = Date.now();
    try {
      const failed = (await deadline(updater.getFailedUpdate()))?.bundle?.version;
      if (failed) { failedVersion = failed; lsSet(failedKey, failed); }
      // 原生預設三個 URL 全空。只在開關打開後指定本次使用的 feed，不跨啟動保存。
      if (paused || document.hidden) return;
      await deadline(updater.setUpdateUrl({ url: feed.href }));
      if (paused || document.hidden) return;
      const [latest, cur] = await Promise.all([deadline(updater.getLatest()), deadline(updater.current())]);
      const base = cur?.bundle?.version === 'builtin' ? cur.native : cur?.bundle?.version;
      if (!latest || latest.kind || latest.error || latest.manifest || latest.sessionKey ||
          !newer(latest.version, base) || latest.version === failedVersion ||
          typeof latest.checksum !== 'string' || !/^[a-f0-9]{64}$/.test(latest.checksum) ||
          latest.url !== new URL('ledger-' + latest.version + '.zip', feed).href) return;
      // 開機時的業務同步可能比 feed 慢。僅等這次背景讀取，店員一操作就放棄這次提示。
      const inputAtCheck = lastInput;
      for (let i = 0; i < 20 && LIVE?.refreshing; i++) {
        if (!idle(true) || inputAtCheck !== lastInput) return;
        await new Promise(resolve => setTimeout(resolve, 500));
      }
      if (idle() && inputAtCheck === lastInput) offer(latest);
    } catch { /* 離線、無更新、逾時或格式有誤時維持現版。 */ }
    finally { checking = false; }
  }

  function offer(latest) {
    const dialog = document.createElement('dialog');
    if (typeof dialog.showModal !== 'function') return;
    dialog.id = 'ledger-ota';
    dialog.setAttribute('aria-labelledby', 'ledger-ota-title');
    dialog.innerHTML = `
      <div class="stack" style="gap:16px">
        <div class="cap bold" style="color:var(--pink-deep)">夢次元記帳 · v${latest.version}</div>
        <h2 id="ledger-ota-title">有新版本可以更新</h2>
        <div class="soft" role="status">更新完成會重新載入畫面。現在方便更新嗎？</div>
        <progress aria-label="下載進度" max="100" value="0" hidden></progress>
        <button type="button" class="btn secondary" autofocus>稍後</button>
        <button type="button" class="btn primary">現在更新</button>
      </div>`;
    const title = dialog.querySelector('h2'), message = dialog.querySelector('[role=status]');
    const progress = dialog.querySelector('progress');
    const [later, install] = dialog.querySelectorAll('button');
    if (typeof latest.comment === 'string' && latest.comment.trim()) {
      message.textContent = latest.comment.slice(0, 240) + '　' + message.textContent;
    }
    // 獨立於 POS 的 morphdom 根節點。原生 dialog 使底下的櫃檯控制項暫時不能操作。
    document.body.append(dialog);
    try { dialog.showModal(); } catch { dialog.remove(); return; }
    const run = currentRun = { applying: false, cancel: null, close };
    function close() {
      if (currentRun !== run || run.applying) return;
      currentRun = null;
      run.cancel?.();
      dialog.close();
      dialog.remove();
    }
    dialog.oncancel = e => { e.preventDefault(); close(); };
    later.onclick = close;
    install.onclick = async () => {
      if (currentRun !== run || install.disabled) return;
      if (!idle()) return close();
      install.disabled = true;
      install.style.display = 'none';
      title.textContent = '正在下載更新';
      message.textContent = '等待下載進度…';
      progress.hidden = false;
      progress.value = 0;
      later.textContent = '稍後再更新';
      let listener, timer, armStall, active = true;
      const remove = handle => {
        try { Promise.resolve(handle?.remove()).catch(() => {}); } catch { /* 原生橋已關閉 */ }
      };
      try {
        const subscription = Promise.resolve(updater.addListener('download', event => {
          if (!active || currentRun !== run || run.applying || event?.bundle?.version !== latest.version ||
              !Number.isFinite(event.percent)) return;
          const value = Math.min(100, Math.floor(event.percent));
          if (value <= progress.value) return;
          progress.value = value;
          message.textContent = '已下載 ' + value + '%';
          armStall?.();
        }));
        // 若註冊逾時，稍晚才傳回的監聽器也要清掉。
        subscription.then(handle => { if (!active) remove(handle); }, () => {});
        listener = await deadline(subscription);
        if (currentRun !== run || !idle()) return close();
        const { url, version, checksum } = latest;
        const bundle = await new Promise((resolve, reject) => {
          run.cancel = () => reject(new Error('deferred'));
          armStall = () => {
            clearTimeout(timer);
            timer = setTimeout(() => reject(new Error('stalled')), STALL_MS);
          };
          armStall();
          Promise.resolve(updater.download({ url, version, checksum })).then(resolve, reject);
        });
        clearTimeout(timer);
        if (currentRun !== run || !idle()) return close();
        if (typeof bundle?.id !== 'string' || !bundle.id || bundle.id === 'builtin' || bundle.version !== version || bundle.checksum !== checksum)
          throw new Error('bundle mismatch');
        progress.value = 100;
        run.applying = true;
        later.style.display = 'none';
        title.textContent = '正在套用更新';
        message.textContent = '下載完成，畫面即將重新載入。';
        // 8.54.3 Android / iOS 的 set() 內建 reload 和 ready 逾時回退。勿用 next() 在背景換版。
        await deadline(updater.set({ id: bundle.id }));
        run.applying = false;
        close();
      } catch {
        if (currentRun !== run) return;
        const applying = run.applying;
        run.applying = false;
        if (!idle()) return close();
        title.textContent = '更新未完成';
        message.textContent = applying ? '無法確認是否已切換版本，請重新開啟記帳端確認。' : '這次未套用更新。可以重試，或繼續使用目前版本。';
        progress.hidden = true;
        later.style.display = '';
        later.textContent = '關閉';
        if (!applying) {
          install.disabled = false;
          install.style.display = '';
          install.textContent = '重試';
          later.textContent = '繼續使用目前版本';
        }
      } finally {
        active = false;
        clearTimeout(timer);
        run.cancel = null;
        remove(listener);
      }
    };
  }

  // 同一次前景轉換可能收到多個事件，check 共用去重窗。背景即撤回未送出的套用授權。
  function state(active) {
    paused = !active;
    if (paused) currentRun?.close();
    else void check();
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) currentRun?.close();
    else void check();
  });
  window.addEventListener('pagehide', () => currentRun?.close());
  const app = window.Capacitor.Plugins.App;
  function listen(name, callback) {
    try { Promise.resolve(app?.addListener(name, callback)).catch(() => {}); }
    catch { /* 缺原生事件時仍有 visibilitychange。 */ }
  }
  listen('appStateChange', e => state(e.isActive));
  listen('pause', () => state(false));
  listen('resume', () => state(true));
  void check();
}

// 所有按鈕，包括快捷鍵、表單送出和後段才註冊的動作，統一在呼叫前再檢查。
// 未來新加的店務動作不會自動對個人帳號開放。
const personalActions = new Set([
  'tab','jump','pushSection','back','toggleSide','closeSheet','askSignOut','confirmCancel','confirmPick','toastClose',
  'toggleSeatRedeems','refreshSeatRedeems','liveRefreshNow','maidResumeQueue','maidReviewRejected','openTodoNotice','toggleLedgerSound','maidTodoVibrateToggle','openPasswordSheet','pwSubmit','pwShowToggle',
  'openGuestInfo','pushMaidGuest','openGuestGroups','pickGroupColor','createGuestGroup','editGuestGroup',
  'cancelGroupEdit','saveGuestGroup','delGuestGroup','maidGuestPin','maidGuestGroup','maidGuestZone',
  'pushMaidToggles','pushMaidInteract','pushMaidComm','pushMaidStory','maidCommRetry','maidCommMonth',
  'maidSchedTab','maidSchedMonth','openScheduleHistory','scheduleRange','shiftConfirmAsk','shiftConfirmNow',
  'openAvail','availToggle','availPick','availClear','availSubmit','maidMsgTab','maidRateOpen','maidMsgTabJump',
  'maidRateLater','maidRate','maidFirstRate','openRankTable','maidRateNext','maidReport','maidToggle','maidMenuToggle','openMaidLetter',
  'maidLetterDone','openMaidMsg','maidMsgReply','maidMsgMute','maidMsgAttachClear','maidMsgRecStart','maidMsgRecStop',
  'maidImageOpen','openChekiDeliver','chekiAttachClear','chekiDeliverAsk','maidStoryPost','maidStoryDelete','maidRefresh',
  'maidBasicDone','maidInteractDone','maidAddonDone','maidUnfinishedDone','printDone','storagePrintRetry'
]);
const personalShopActions = new Set((
  'tapMaidSeat seatClearExpired maidSeatDoOpen seatPlanPick seatOpenBind seatBackToPanel seatBindMemberPick seatMemberScan seatDoBind ' +
  'seatShopBack seatShopReload seatShopPick seatShopMaid seatShopSubmit seatShopCancel seatAddonCancel seatStep seatPlan520Bind seatExtend ' +
  'seatMaidFolder seatAskCheckout seatPaidReload seatStmtRetry seatGuestRetry seatAddPick seatAddConfirm addonQty addonBack ' +
  'seatDoCheckout seatPayBack seatPayMethod seatCashPick seatMemberPick seatCarrierScan seatReopenBill ' +
  'dayShift dayToday pickDay openCalendar calPick calMonth openShopCash shopCashRegistrar saveShopCash ' +
  'openItemRedeemScan redeemScan redeemSubmit redeemItem redeemListReload scanPendingItem maidBasicCancel cancelAddonAsk'
).split(' '));
const loginActions = new Set(['doLogin','liveQuickLogin','forgetLiveQuick','forgotOpen','forgotClose','forgotSend','forgotReset']);
function ledgerActionAllowed(name, p) {
  if (!LIVE) return true;
  if (restoringLedger) return name === 'cancelLedgerRestore';
  if (!U.user) return loginActions.has(name) || name === 'toastClose';
  if (!LIVE.token || !ledgerAllowed(U.user) || !queueMatches(U.user) || ledgerTabChanged()) return false;
  if (LIVE.mustChange) return ['pwSubmit','pwShowToggle','forceSignOut','toastClose'].includes(name);
  if (loginActions.has(name) || name === 'demoLogin' || name === 'quickLogin') return false;
  if (!isMaidUser()) return U.user.role === 'shopManager';
  if (personalShopActions.has(name)) return !!myMaid() && !LIVE.token.startsWith('rs1_');
  if (!personalActions.has(name)) return false;
  if (['tab','jump','pushSection'].includes(name)) return MAID_LAYOUT.includes(p);
  if (name === 'storagePrintRetry') return storageFlow?.kind === 'print' && printAllowed(storageFlow.row);
  if (name === 'confirmPick') return !!U.confirm && ledgerConfirmOwner.get(U.confirm) === U.user;
  return true;
}
if (LIVE) for (const [name, fn] of Object.entries(A)) {
  A[name] = function (...args) {
    if (!ledgerActionAllowed(name, args[0])) return;
    if (!maidDutyAction(name, args[0])) return fn.apply(this, args);
    if (!maidDutyGuard()) return;
    const prev = dutyPrompt;
    dutyPrompt = true;
    try { return fn.apply(this, args); }
    finally { dutyPrompt = prev; }
  };
}

if (HOST_MODE) bootHost();
else {
if (LIVE) liveBoot();
else { resetData(U.dataset); loadSavedData(); }
if (IN_FRAME) {
  // 在裝置外框裡：先跟外框要上一個裝置的狀態，拿到就接著用；0.4 秒沒回應就從頭開始
  let started = false;
  const start = () => { if (!started) { started = true; render(); } };
  window.addEventListener('message', e => {
    if (e.source !== window.parent || !e.data || e.data.type !== 'yv-restore') return;
    if (e.data.state && !LIVE) restoreState(e.data.state); // 接資料庫時不沿用外框的測試資料
    started = false; start();
  });
  window.parent.postMessage({ type: 'yv-hello' }, '*');
  setTimeout(start, 400);
} else {
  render();
  if (IN_APP) requestAnimationFrame(() => requestAnimationFrame(() => { void ledgerOtaReady(); }));
}

// 意見回饋：有共用資料庫時才出現
(async () => {
  try {
    const db = await window.claude?.use?.('db');
    if (!db) return;
    FB.db = db;
    db.collection('feedback').orderBy('at', 'desc').limit(50).onSnapshot(snap => { FB.items = snap.docs.map(d => ({ id: d.id, ...d.data() })); render(); }, () => {});
    render();
  } catch (e) { /* 沒有回饋功能也可以正常使用 */ }
})();
}


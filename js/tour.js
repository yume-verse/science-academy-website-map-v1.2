/* 私立希恩絲學院｜學院導覽（快速版，約 75 秒）
   按下「學院導覽」→ 畫面先暗 → 校徽 → 鳥瞰校本部 → 一棟一棟、一間一間介紹 → 停在「校本部一覽」。
   ‧介面和原本的 js/tour.js 相同：window.SATour = { start(api), stop(done), setLang(), active }。
   ‧文字取自 data/site.js、data/rooms.js；參觀順序＝site.js 的 tour.stops；「這裡可以看」＝rooms.js 每間房的 tourSpots。
   ‧日夜：開始導覽時照網站的 SiteAssets.isNight() 決定，地圖和每間房都換成 -night 的圖，播放中不會換來換去。
   ‧音效：用網站的 data/sfx.js。規矩和網站一樣，♪ 關著就沒有音效；暫停、跳過、離開時立刻停。 */
(function () {
  'use strict';

  /* ── 導覽本身的介面文字 ── */
  const UI = {
    zh: { kicker: '私立希恩絲學院', kickerEn: 'SCIENCE ACADEMY', title: '校本部導覽', sub: '歡迎參觀希恩絲學院', overview: '校本部・{b} 棟建築', rooms: '{n} 個房間',
      inside: '這裡可以看', skip: '跳過', pause: '暫停', play: '繼續播放', stop: '第 {i} 站：{name}',
      endK: 'CAMPUS GUIDE', endH: '校本部一覽', endP: '點房間，直接走進台中女僕咖啡廳。', again: '再看一次', starter: '新手攻略漫畫', back: '回到校本部',
      loading: '導覽準備中…', dialog: '學院導覽', tapHint: '點一下畫面可以暫停' },
    en: { kicker: 'SCIENCE ACADEMY', kickerEn: '', title: 'Main Campus Tour', sub: 'Welcome to Science Academy', overview: 'Main campus · {b} buildings', rooms: '{n} rooms', room1: '1 room',
      inside: 'Inside', skip: 'Skip', pause: 'Pause', play: 'Resume', stop: 'Stop {i}: {name}',
      endK: 'CAMPUS GUIDE', endH: 'The campus at a glance', endP: 'Tap a room to step right in.', again: 'Watch again', starter: 'First-visit comic (in Chinese)', back: 'Back to Main Campus',
      loading: 'Preparing the tour…', dialog: 'Guided Tour', tapHint: 'Tap the screen to pause' },
    ja: { kicker: '私立希恩絲学院', kickerEn: 'SCIENCE ACADEMY', title: '校本部ツアー', sub: '希恩絲学院へようこそ', overview: '校本部・{b}つの建物', rooms: '{n}部屋',
      inside: 'ここで見られるもの', skip: 'スキップ', pause: '一時停止', play: '再生', stop: '{i}か所目：{name}',
      endK: 'CAMPUS GUIDE', endH: '校本部いちらん', endP: '部屋をタップすると、そのまま中に入れます。', again: 'もう一度見る', starter: 'はじめての漫画ガイド（中国語）', back: '校本部に戻る',
      loading: 'ツアーを準備中…', dialog: '学院ツアー', tapHint: '画面をタップすると一時停止' }
  };

  /* ── 時間（秒）：每個房間 2.6 秒，總長約 47 秒 ── */
  const TM = { black: .3, title: 3.9, mapIn: 2.0, pins: 1.4, hold: 1.3, fly: 1.85, arrive: .7, dive: .85, room: 4.8, swap: .75, out: .9, end: 2.2 };
  let DIM = .62;     // 其他建築暗下來的深度（晚上地圖本來就暗，少壓一點）

  let api = null, gsap = null, C = null, R = null, RM = false, lang = 'zh';
  let el = {}, tl = null, stops = [], LY = null;
  let cv = null, ctx = null, dpr = 1, mapImg = null, blurMap = null, MW = 1, MH = 1;
  let cam = null;                          // 目前的鏡頭區段
  let camSegs = [];                        // 所有鏡頭區段（依時間排好）：畫面一律照時間軸目前的時間來畫
  const mapA = { v: 0 }, endBlend = { v: 0 };
  let LITE = false, autoPaused = false, run = 0, loadB = [], log = { map: '等候', from: '', fail: 0, lost: 0, blank: 0, back: 0 };
  let hover = -1, userPaused = false, waiting = null, ended = false;
  let navT = [], segT = [];
  let ready = { map: false, hi: false, crest: false, b: [] }, polys = [];
  let off = [];                            // 要拆掉的事件
  let rafResize = 0;
  let NIGHT = false;

  /* ── 小工具 ── */
  const T = v => v == null ? '' : typeof v === 'string' ? v : (v[lang] || v.zh || '');
  const U = (k, vars) => {
    let s = (UI[lang] && UI[lang][k]) || UI.zh[k] || '';
    if (vars) for (const x in vars) s = s.split('{' + x + '}').join(vars[x]);
    return s;
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const two = n => (n < 9 ? '0' : '') + (n + 1);
  const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); off.push(() => t.removeEventListener(ev, fn, o)); };
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ── 資料：建築、房間、文字 ── */
  function bTxt(b, key) {
    if (lang !== 'zh') {
      const t = C.i18n && C.i18n[lang] && C.i18n[lang].buildings && C.i18n[lang].buildings[b.id];
      if (t && t[key]) return t[key];
    }
    return b[key] || '';
  }
  function collect() {
    const ids = (C.tour && C.tour.stops) || C.buildings.map(b => b.id);
    const RB = (R && R.buildings) || {}, RR = (R && R.rooms) || {};
    return ids.map(id => C.buildings.find(b => b.id === id)).filter(Boolean).map((b, i) => {
      const xs = b.poly.map(p => p[0]), ys = b.poly.map(p => p[1]);
      const box = { x0: Math.min(...xs) / 100, x1: Math.max(...xs) / 100, y0: Math.min(...ys) / 100, y1: Math.max(...ys) / 100 };
      const rooms = (RB[b.id] || [b.id]).map(rid => {
        const r = RR[rid] || {};
        const sc = (r.scene && r.scene.src) ? r.scene : (b.scene || {});
        const base = r.base || [sc.width || 1672, sc.height || 941];
        return { id: rid, r, b, src: sc.src, base, ch: (r.chars || [])[0] || null };
      });
      return { i, b, box, rooms };
    });
  }
  const rName = m => m.r.name ? T(m.r.name) : bTxt(m.b, 'name');
  const rRole = m => m.r.role ? T(m.r.role) : bTxt(m.b, 'role');
  const rInfo = m => T((m.r.info || [])[0]);
  function rChips(m) {   // 「這裡可以看」：房間裡可以點的東西，取內容的名稱（例如「投單箱」→「女僕投單」）
    const spots = m.r.spots || [];
    const list = m.r.tourSpots ? m.r.tourSpots.map(id => spots.find(s => s.id === id)).filter(Boolean)
      : spots.filter(s => s.panel && !/^(fire|scales)$/.test(s.panel.type || '') && (s.panel.title ? T(s.panel.title) !== T(s.label) : /[：:]/.test(T(s.label))));
    return list.slice(0, 4).map(s => {
      const lab = T(s.label), mm = lab.match(/[：:]\s*(.+)$/);
      const t = mm ? mm[1] : (s.panel && s.panel.title ? T(s.panel.title) : lab);
      return lang === 'en' ? t.charAt(0).toUpperCase() + t.slice(1) : t;
    });
  }
  const roomCount = n => lang === 'en' && n === 1 ? U('room1') : U('rooms', { n });
  const totalRooms = () => stops.reduce((a, s) => a + s.rooms.length, 0);

  /* ── 版面：橫式（房間滿版、文字卡疊在畫面下方）／直式（畫面在上、文字卡在下） ── */
  const mapAR = () => (C && C.map && C.map.width ? C.map.height / C.map.width : 9 / 16);
  function lay() {
    const w = innerWidth, h = innerHeight, p = w / h < 1.05;
    const mh = p ? Math.round(Math.min(h * (h < 700 ? .44 : .54), w * 1.15)) : h;
    const panel = p ? 0 : Math.round(Math.min(440, Math.max(330, w * .34)));
    const endMap = p ? Math.round(Math.min(h * .36, w * mapAR() + 16)) : h;
    return { w, h, p, mh, panel, endMap };
  }
  const TOPPAD = 52;   // 直式畫面上方留給「跳過」按鈕
  function focus(e) {   // 鏡頭對準的區域；e＝收尾時切到「一覽」版面的程度
    const a = LY.p ? { x: 0, y: TOPPAD, w: LY.w, h: LY.mh - TOPPAD } : { x: 0, y: 0, w: LY.w, h: LY.h - 56 };
    const b = LY.p ? { x: 0, y: 0, w: LY.w, h: LY.endMap } : { x: 0, y: 0, w: LY.w - LY.panel, h: LY.h };
    return { x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), w: lerp(a.w, b.w, e), h: lerp(a.h, b.h, e) };
  }

  /* ── 鏡頭 ── */
  function view(v, F) {   // 把「看哪裡」換成 {x, y, w}：中心點（地圖的比例）與畫面看得到的地圖寬度比例
    if (v.t === 'ov' || v.t === 'pull' || v.t === 'end') {
      const o = LY.p ? { x: .5, y: .5, w: 1 } : ovView(F);    // 直式：整張地圖剛好放進寬度
      if (v.t === 'pull') { o.y = .44; o.w *= .58; }          // 從噴水池附近拉遠
      return o;
    }
    const bx = stops[v.i].box, pad = LY.p ? 1.24 : 1.5;
    const k = Math.min(F.w / ((bx.x1 - bx.x0) * MW * pad), F.h / ((bx.y1 - bx.y0) * MH * pad));
    let w = F.w / (k * MW), x = (bx.x0 + bx.x1) / 2, y = (bx.y0 + bx.y1) / 2;
    if (v.t === 'd') { w *= .5; y = bx.y0 + (bx.y1 - bx.y0) * .66; }   // 走進去：再推近，對準入口那一帶
    return { x, y, w };
  }
  function ovView(F) {
    const ys = stops.map(s => (s.box.y0 + s.box.y1) / 2), xs = stops.map(s => (s.box.x0 + s.box.x1) / 2);
    const y0 = Math.min(...ys), y1 = Math.max(...ys), x0 = Math.min(...xs), x1 = Math.max(...xs);
    const TOP = 64, BOT = 18, SIDE = 40;                       // 名牌在建築上方，要留的空間
    let k = Math.max(F.w / MW, F.h / MH);                      // 鋪滿
    k = Math.min(k, (F.h - TOP - BOT) / ((y1 - y0) * MH), (F.w - 2 * SIDE) / ((x1 - x0) * MW));
    k = Math.max(k, Math.min(F.w / MW, F.h / MH));             // 最多拉遠到看得到整張地圖
    if (MH * k <= F.h + .5) return { x: .5, y: .5, w: F.w / (k * MW) };
    const hv = F.h / (2 * MH * k), lo = y1 + BOT / (MH * k) - hv, hi = y0 - TOP / (MH * k) + hv;
    return { x: .5, y: lo <= hi ? clamp(.47, lo, hi) : (lo + hi) / 2, w: F.w / (k * MW) };
  }
  function fit(v) { return v; }
  function area(e) {     // 地圖要盡量鋪滿的範圍（收尾時扣掉「一覽」占的地方）
    return LY.p ? { x: 0, y: 0, w: LY.w, h: lerp(LY.h, LY.endMap, e) } : { x: 0, y: 0, w: LY.w - LY.panel * e, h: LY.h };
  }
  function camNow(F) {
    if (!cam) return fit(view({ t: 'ov' }, F), F);
    const A = view(cam.A, F), B = view(cam.B, F), e = cam.ease(cam.p);
    let lw = lerp(Math.log(A.w), Math.log(B.w), e);
    if (cam.bump) {                                            // 飛行途中拉高一點，再降下來
      lw += cam.bump * 4 * cam.p * (1 - cam.p);
      lw = Math.min(lw, Math.log(Math.max(A.w, B.w, view({ t: 'ov' }, F).w)));
    }
    return fit({ x: lerp(A.x, B.x, e), y: lerp(A.y, B.y, e), w: Math.exp(lw) }, F);
  }
  function axis(o, m, a0, a1, f0, f1) {   // 一個方向上的位置：先讓 F 不露邊，再盡量鋪滿 A；地圖比範圍小就留在範圍裡
    const r1 = m >= a1 - a0 ? [a1 - m, a0] : [a0, a1 - m];
    const r2 = m >= f1 - f0 ? [f1 - m, f0] : [f0, f1 - m];
    const lo = Math.max(r1[0], r2[0]), hi = Math.min(r1[1], r2[1]);
    return lo <= hi ? clamp(o, lo, hi) : clamp(o, r2[0], r2[1]);
  }
  function xform(v, F, A) {   // 鏡頭對準 F 的中心
    const k = F.w / (v.w * MW), mw = MW * k, mh = MH * k;
    return { k, ox: axis(F.x + F.w / 2 - v.x * mw, mw, A.x, A.x + A.w, F.x, F.x + F.w), oy: axis(F.y + F.h / 2 - v.y * mh, mh, A.y, A.y + A.h, F.y, F.y + F.h) };
  }
  function dimNow() {
    if (hover >= 0 && ended) return { a: .46, hole: hover, glow: .9 };
    if (!cam) return { a: 0, hole: -1, glow: 0 };
    const p = cam.p;
    if (cam.hA === cam.hB) { const a = lerp(cam.dA, cam.dB, p); return { a, hole: cam.hB, glow: cam.hB < 0 ? 0 : .9 * a / DIM }; }
    if (p < .5) return { a: lerp(cam.dA, .16, p * 2), hole: cam.hA, glow: cam.hA < 0 ? 0 : .9 * (1 - p * 2) };
    return { a: lerp(.16, cam.dB, (p - .5) * 2), hole: cam.hB, glow: cam.hB < 0 ? 0 : .9 * (p - .5) * 2 };
  }
  function polyPath(i) {
    ctx.moveTo(polys[i][0][0], polys[i][0][1]);
    for (let k = 1; k < polys[i].length; k++) ctx.lineTo(polys[i][k][0], polys[i][k][1]);
    ctx.closePath();
  }
  function curCam() {   // 時間軸目前的時間落在哪一段鏡頭（中間停頓時，用最後開始的那一段，它已經走完）
    if (!tl) return null;
    const t = tl.time() + 1e-6;
    let c = null;
    for (const x of camSegs) { if (x.at <= t) c = x; else break; }
    if (!c) return null;
    c.seg.p = c.px.p;
    return c.seg;
  }
  // 換一張新的畫布：手機切到別的 App 再回來，舊畫布的內容可能已經被清掉
  function newCanvas() {
    const old = el.cv, c = document.createElement('canvas'); c.className = 'qt-cv';
    old.replaceWith(c); old.width = old.height = 0;
    cv = el.cv = c; ctx = c.getContext('2d');
    c.addEventListener('contextlost', () => { log.lost++; });
    c.addEventListener('contextrestored', () => { if (SATour.active) draw(); });
  }
  const hasInk = (g, w, h) => { try { return [[.5, .5], [.3, .4], [.7, .6]].some(p => g.getImageData(w * p[0] | 0, h * p[1] | 0, 1, 1).data[3] > 0); } catch (e) { return true; } };
  function checkCanvas() {   // 地圖該出現時看一下畫布有沒有真的畫上去；沒有就換一張新的
    if (!SATour.active || !mapImg || !ctx || mapA.v < .9 || document.hidden) return;
    draw(); if (hasInk(ctx, cv.width, cv.height)) return;
    log.blank++; if (log.blank < 3) { newCanvas(); resize(); }
  }
  function draw() {
    if (!LY) return;
    cam = curCam();
    if (ctx) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); }
    const F = focus(endBlend.v), A = area(endBlend.v), X = xform(camNow(F), F, A);
    placePins(X);
    el.map.style.transform = 'translate3d(' + X.ox.toFixed(2) + 'px,' + X.oy.toFixed(2) + 'px,0) scale(' + (MW * X.k / 640).toFixed(5) + ')';
    el.map.style.opacity = mapA.v.toFixed(3);
    if (!ctx || !mapImg || mapA.v <= .002) return;
    ctx.globalAlpha = mapA.v;
    if (blurMap && (X.ox > .5 || X.oy > .5 || X.ox + MW * X.k < LY.w - .5 || X.oy + MH * X.k < LY.h - .5)) {
      // 地圖鋪不滿的地方：墊一張很模糊、壓暗的地圖
      const kb = Math.max(LY.w / blurMap.width, LY.h / blurMap.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.drawImage(blurMap, (LY.w - blurMap.width * kb) / 2, (LY.h - blurMap.height * kb) / 2, blurMap.width * kb, blurMap.height * kb);
      ctx.fillStyle = 'rgba(5,7,18,.66)'; ctx.fillRect(0, 0, LY.w, LY.h);
    }
    ctx.setTransform(X.k * dpr, 0, 0, X.k * dpr, X.ox * dpr, X.oy * dpr);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(mapImg, 0, 0, MW, MH);
    const d = dimNow();
    if (d.a > .003) {                       // 其他建築暗下來，只留目前這一棟
      ctx.beginPath();
      ctx.rect(-MW, -MH, MW * 3, MH * 3);
      if (d.hole >= 0) polyPath(d.hole);
      ctx.fillStyle = 'rgba(5,7,18,' + d.a.toFixed(3) + ')';
      ctx.fill('evenodd');
      if (d.hole >= 0 && d.glow > .01) {    // 這一棟描一圈金邊
        ctx.beginPath(); polyPath(d.hole);
        ctx.lineWidth = 2.6 / X.k; ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(244,214,140,' + d.glow.toFixed(3) + ')';
        ctx.shadowColor = 'rgba(244,214,140,.85)'; ctx.shadowBlur = 16 * dpr;
        ctx.stroke(); ctx.shadowBlur = 0;
      }
    }
    ctx.globalAlpha = 1;
  }
  const pinM = [];   // 每個名牌收起／展開時的寬高（換語言、字型載入、改視窗大小後重新量）
  function measurePins() {
    (el.pins || []).forEach((p, i) => {
      const keep = p.style.getPropertyValue('--big'), b = p.firstElementChild;
      p.style.setProperty('--big', '0'); const w0 = b.offsetWidth, h0 = b.offsetHeight;
      p.style.setProperty('--big', '1'); const w1 = b.offsetWidth, h1 = b.offsetHeight;
      if (keep) p.style.setProperty('--big', keep); else p.style.removeProperty('--big');
      pinM[i] = { w0, h0, w1, h1 };
    });
  }
  function placePins(X) {
    const P = [];
    stops.forEach((s, i) => {
      const p = el.pins[i]; if (!p) return;
      const x = X.ox + (s.box.x0 + s.box.x1) / 2 * MW * X.k, y = X.oy + (s.box.y0 + s.box.y1) / 2 * MH * X.k;
      p.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      const big = parseFloat(p.style.getPropertyValue('--big')) || 0, sc = 1 + big * .34, m = pinM[i] || { w0: 0, h0: 0, w1: 0, h1: 0 };
      P.push({ p, x, y, c: x, half: lerp(m.w0, m.w1, big) * sc / 2, h: lerp(m.h0, m.h1, big) * sc, on: p.style.visibility !== 'hidden' && +(p.style.opacity || 0) > .01 });
    });
    const fitIn = q => {   // 名牌不超出畫面左右，箭頭仍在名牌底下
      if (!q.half) return;
      q.c = clamp(q.c, 8 + q.half, LY.w - 8 - q.half);
      q.c = clamp(q.c, q.x - (q.half - 16), q.x + (q.half - 16));
    };
    P.forEach(fitIn);
    const on = P.filter(q => q.on && q.half);
    for (let it = 0; it < 6; it++) {     // 差不多高的兩個名牌疊到時，往左右推開
      let moved = false;
      on.sort((a, b) => a.c - b.c);
      for (let a = 0; a < on.length; a++) for (let b = a + 1; b < on.length; b++) {
        const A = on[a], B = on[b];
        if (Math.abs(A.y - B.y) >= (A.h + B.h) / 2) continue;
        const ov = A.c + A.half + 4 - (B.c - B.half);
        if (ov > .5) { A.c -= ov / 2; B.c += ov / 2; fitIn(A); fitIn(B); moved = true; }
      }
      if (!moved) break;
    }
    P.forEach(q => q.p.style.setProperty('--sh', (q.c - q.x).toFixed(1) + 'px'));
  }

  /* ── 房間畫面：鋪滿（橫式）或鋪滿上半部（直式），慢慢推近或橫移 ── */
  const rp = [];   // 每個房間的推鏡進度 p 與滑動 sx
  function layoutRoom(n) {
    const it = el.rooms[n]; if (!it || !LY) return;
    const m = it.m, BW = m.base[0], BH = m.base[1], st = rp[n];
    const Rw = LY.w, Rh = LY.p ? LY.mh : LY.h;
    const s0 = Math.max(Rw / BW, Rh / BH);
    const dir = m.ch ? (m.ch.from === 'l' ? 1 : -1) : 1;
    let s, fx, fy;
    if (LY.p) {                              // 直式：從小希那一側慢慢橫移到房間中間
      s = s0 * (1.02 + (RM ? 0 : .03 * st.p));
      const fx0 = m.ch ? m.ch.x : BW * .38, fx1 = BW / 2;
      fx = lerp(fx0, fx1, RM ? .5 : st.p); fy = BH * .56;
    } else {                                 // 橫式：慢慢推近
      s = s0 * (1.035 + (RM ? .035 : .075 * st.p));
      fx = BW * (.5 + .04 * dir * (RM ? .5 : st.p)); fy = BH * .52;
    }
    let tx = Rw / 2 - fx * s, ty = Rh / 2 - fy * s;
    tx = clamp(tx, Rw - BW * s, 0); ty = clamp(ty, Rh - BH * s, 0);
    tx += st.sx * Rw;
    it.frame.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0) scale(' + s.toFixed(4) + ')';
  }
  const layoutRooms = () => { for (let n = 0; n < el.rooms.length; n++) layoutRoom(n); };

  /* ── 樣式 ── */
  const CSS = `
.qt{position:fixed;inset:0;z-index:60;overflow:hidden;color:#F3E6D3;font-family:var(--sans,"Noto Sans TC","Noto Sans CJK TC","Zen Maru Gothic",system-ui,sans-serif);
  -webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;outline:none;touch-action:none;--mh:100vh;--panel:400px;--endmap:40vh;
  --qs:var(--serif,"Noto Serif TC","Noto Serif CJK TC","Shippori Mincho",serif);--qe:var(--en,"Cinzel","Times New Roman",serif)}
.qt *{box-sizing:border-box}
.qt button{font:inherit;color:inherit;cursor:pointer}
.qt-bg{position:absolute;inset:0;background:#000;visibility:hidden;opacity:0}
.qt-map{position:absolute;left:0;top:0;width:640px;height:427px;max-width:none;transform-origin:0 0;opacity:0;pointer-events:none}
.qt-cv{position:absolute;left:0;top:0}
.qt-rooms{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.qt-room{position:absolute;inset:0;overflow:hidden;visibility:hidden;opacity:0;background:#05070f}
.qt-clip{position:absolute;left:0;top:0;width:100%;height:var(--mh);overflow:hidden}
.qt-under{display:none}
.qt.is-p .qt-under{display:block;position:absolute;inset:-6px;background:#0b0f24 50% 50%/cover no-repeat}
.qt.is-p .qt-under::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,6,16,.92) 0,rgba(4,6,16,.92) var(--mh),rgba(4,6,16,.62) calc(var(--mh) + 150px),rgba(4,6,16,.74) 100%)}
.qt-frame{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform}
.qt-frame>.bgi{position:absolute;inset:0;width:100%;height:100%;display:block}
.qt-chr{position:absolute;visibility:hidden;opacity:0}
.qt-chr img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 12px 16px rgba(20,14,40,.3))}
.qt-scrim{position:absolute;inset:0;pointer-events:none}
.qt-scrim.l{background:radial-gradient(ellipse 72% 86% at 0% 100%,rgba(3,5,14,.74),rgba(3,5,14,.4) 48%,rgba(3,5,14,0) 76%),linear-gradient(to top,rgba(3,5,14,.82) 0,rgba(3,5,14,.36) 24%,rgba(3,5,14,0) 46%)}
.qt-scrim.r{background:radial-gradient(ellipse 72% 86% at 100% 100%,rgba(3,5,14,.74),rgba(3,5,14,.4) 48%,rgba(3,5,14,0) 76%),linear-gradient(to top,rgba(3,5,14,.82) 0,rgba(3,5,14,.36) 24%,rgba(3,5,14,0) 46%)}
.qt.is-p .qt-scrim{background:linear-gradient(to top,rgba(4,6,16,.92) 0,rgba(4,6,16,.5) 12%,rgba(4,6,16,0) 36%)}
.qt-flash{position:absolute;left:0;top:0;width:100%;height:var(--mh);pointer-events:none;visibility:hidden;opacity:0;
  background:radial-gradient(circle at 50% 58%,#fff 0,#fff 26%,rgba(255,255,255,0) 72%)}
.qt.is-n .qt-flash{background:radial-gradient(circle at 50% 58%,#ffeec6 0,#ffe3a6 24%,rgba(255,214,140,0) 72%)}
body[data-state=tour] #bgmBtn{top:calc(12px + env(safe-area-inset-top));left:calc(14px + env(safe-area-inset-left));right:auto;bottom:auto;width:38px;height:38px;font-size:17px}
body.qt-end[data-state=tour] #bgmBtn{top:calc(var(--qtend) + 14px);left:auto;right:16px}
.qt-pins{position:absolute;inset:0;pointer-events:none}
.qt-pin{position:absolute;left:0;top:0;visibility:hidden;opacity:0;--big:0}
.qt-pin .pb{position:absolute;left:0;bottom:6px;width:max-content;display:flex;align-items:center;gap:7px;padding:4px 12px 4px 5px;white-space:nowrap;
  border:2px solid #22295a;border-radius:10px;background:#FBF6EE;color:#22295a;box-shadow:0 3px 0 #22295a;
  transform:translateX(calc(-50% + var(--sh,0px))) scale(calc(1 + var(--big) * .34));transform-origin:50% 100%}
.qt-pin .pb::after{content:"";position:absolute;left:calc(50% - var(--sh,0px) / (1 + var(--big) * .34));bottom:-8px;width:10px;height:10px;margin-left:-5px;background:#FBF6EE;
  border-right:2px solid #22295a;border-bottom:2px solid #22295a;transform:rotate(45deg)}
.qt-pin .no{flex:none;width:21px;height:21px;border-radius:50%;border:1.5px solid #22295a;background:#D2A64A;color:#22295a;
  font:700 11px/18px var(--qe);text-align:center}
.qt-pin .t{display:grid;gap:0}
.qt-pin .nm{font:700 14.5px/1.25 var(--qs);letter-spacing:.06em}
.qt-pin .ss{font:500 11px/1.3 var(--qe);letter-spacing:.06em;color:#6a6280;max-height:calc(var(--big) * 1.4em);max-width:calc(var(--big) * 24em);opacity:var(--big);overflow:hidden}
.qt.is-p .qt-pin .pb{gap:5px;padding:3px 9px 3px 4px}
.qt.is-p .qt-pin .no{width:19px;height:19px;font-size:10px;line-height:16px}
.qt.is-p .qt-pin .nm{font-size:13px;letter-spacing:.03em}
.qt-pin.hot .pb{background:#34417A;color:#fff}.qt-pin.hot .pb::after{background:#34417A}.qt-pin.hot .ss{color:#e9ddc0}
.qt-title{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;text-align:center;gap:12px;padding:24px;pointer-events:none}
.qt-crest{width:clamp(150px,30vmin,260px);aspect-ratio:760/735;margin-bottom:4px;visibility:hidden;opacity:0;filter:drop-shadow(0 0 26px rgba(210,166,74,.34))}
.qt-crest img{display:block;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .45s ease-out}
.qt-crest img.ok{opacity:1}
.qt.is-p .qt-crest{width:clamp(140px,46vw,230px)}
.qt-kick{margin:6px 0 4px;display:grid;justify-items:center;gap:4px;visibility:hidden;opacity:0}
.qt-kick .k1{font:600 clamp(14px,2.3vmin,18px)/1.35 var(--qs);letter-spacing:.42em;text-indent:.42em;color:#D9B868}
.qt-kick .k2{font:600 clamp(10.5px,1.6vmin,13px)/1.3 var(--qe);letter-spacing:.34em;text-indent:.34em;color:#C4A465}
.qt-kick .k2:empty{display:none}
.qt-kick.lat .k1{font-family:var(--qe);letter-spacing:.3em;text-indent:.3em}
.qt-h1{margin:0;font:700 clamp(30px,6.2vmin,58px)/1.25 var(--qs);letter-spacing:.16em;text-indent:.16em;color:#FBF6EE;visibility:hidden;opacity:0}
.qt-rule{width:min(260px,56vw);height:1px;background:linear-gradient(90deg,rgba(210,166,74,0),#D2A64A 22%,#F9E6B8 50%,#D2A64A 78%,rgba(210,166,74,0));transform:scaleX(0)}
.qt-sub{margin:0;font:500 clamp(13px,2vmin,16px)/1.5 var(--sans,inherit);letter-spacing:.24em;text-indent:.24em;color:#E9D3A0;visibility:hidden;opacity:0}
.qt-cap{position:absolute;left:0;right:0;bottom:84px;text-align:center;pointer-events:none;visibility:hidden;opacity:0}
.qt-cap span{display:inline-block;padding:7px 20px;border-radius:99px;background:rgba(5,7,18,.66);border:1px solid rgba(210,166,74,.6);
  font:600 clamp(14px,1.6vw,17px)/1.4 var(--qs);letter-spacing:.2em;color:#F9E6B8;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
.qt.is-p .qt-cap{top:var(--capy,calc(var(--mh) + 18px));bottom:auto}
.qt-cards{position:absolute;inset:0;pointer-events:none}
.qt-card{position:absolute;left:clamp(22px,4.6vw,72px);bottom:calc(76px + env(safe-area-inset-bottom));width:min(560px,42vw);visibility:hidden;opacity:0;
  padding:18px 22px 20px;border:1px solid rgba(217,184,104,.42);border-radius:16px;background:linear-gradient(160deg,rgba(12,16,38,.78),rgba(6,9,22,.66));
  box-shadow:0 18px 44px rgba(0,0,0,.34);-webkit-backdrop-filter:blur(8px) saturate(1.1);backdrop-filter:blur(8px) saturate(1.1)}
.qt-card.r{left:auto;right:clamp(22px,4.6vw,72px)}
.qt-card .k{display:flex;flex-wrap:wrap;align-items:center;gap:.35em .8em;margin:0 0 8px;font:600 12.5px/1.4 var(--qe);letter-spacing:.2em;color:#D9B868}
.qt-card .k .no{display:inline-grid;place-items:center;min-width:28px;height:22px;padding:0 6px;border:1px solid rgba(217,184,104,.8);border-radius:6px;letter-spacing:.06em}
.qt-card .k .bn{font-family:var(--qs);letter-spacing:.16em;color:#F3E6D3}
.qt-card .k .ct{color:rgba(243,230,211,.72);letter-spacing:.12em}
.qt-card h2{margin:0;font:700 clamp(32px,4.2vw,54px)/1.18 var(--qs);letter-spacing:.1em;color:#FFFBF3;text-shadow:0 2px 22px rgba(0,0,0,.5)}
.qt-card .role{display:inline-block;margin:12px 0 0;padding:3px 13px;border:1px solid rgba(217,184,104,.9);border-radius:99px;background:rgba(10,13,30,.4);
  font:500 13.5px/1.5 var(--sans,inherit);letter-spacing:.08em;color:#F4DB9E}
.qt-card .info{margin:12px 0 0;max-width:33em;font:400 clamp(14.5px,1.3vw,17px)/1.8 var(--sans,inherit);color:rgba(251,246,238,.94);text-shadow:0 1px 12px rgba(0,0,0,.6)}
.qt-card .chips{display:flex;flex-wrap:wrap;align-items:center;gap:7px 8px;margin:14px 0 0;padding:0;list-style:none}
.qt-card .chips .h{font:500 12px/1.4 var(--sans,inherit);letter-spacing:.14em;color:#D9B868;margin-right:2px}
.qt-card .chips li:not(.h){padding:3px 11px;border:1px solid rgba(243,230,211,.42);border-radius:7px;background:rgba(8,11,26,.5);font:500 13px/1.5 var(--sans,inherit);color:#F6EBD8}
.qt.is-p .qt-card{left:14px;right:14px;width:auto;top:calc(var(--mh) + 14px);bottom:auto;padding:14px 16px 16px;border-radius:14px}
.qt.is-p .qt-card h2{font-size:clamp(26px,8vw,34px)}
.qt.is-p .qt-card .info{font-size:15px;line-height:1.75}
.qt-ctl{position:absolute;left:clamp(16px,3vw,44px);right:clamp(16px,3vw,44px);bottom:calc(16px + env(safe-area-inset-bottom));display:flex;align-items:center;gap:14px;visibility:hidden;opacity:0}
.qt-pp{flex:none;display:grid;place-items:center;width:40px;height:40px;padding:0;border:1.5px solid rgba(243,230,211,.6);border-radius:50%;background:rgba(5,7,18,.5)}
.qt-pp svg{width:16px;height:16px}
.qt-seg{flex:1;display:flex;gap:6px;min-width:0}
.qt-seg button{position:relative;flex:1;height:28px;padding:0;border:0;background:none;min-width:0}
.qt-seg button::before{content:"";position:absolute;left:0;right:0;top:50%;height:3px;margin-top:-1.5px;border-radius:2px;background:rgba(243,230,211,.26)}
.qt-seg button i{position:absolute;left:0;top:50%;height:3px;margin-top:-1.5px;border-radius:2px;background:linear-gradient(90deg,#D2A64A,#F4D98F);width:0}
.qt-now{flex:none;min-width:5.5em;font:600 13px/1.3 var(--qs);letter-spacing:.1em;color:rgba(243,230,211,.86);text-align:right;white-space:nowrap}
.qt-skip{position:absolute;top:calc(14px + env(safe-area-inset-top));right:clamp(14px,2.6vw,38px);padding:7px 18px;border:1px solid rgba(243,230,211,.55);border-radius:99px;
  background:rgba(5,7,18,.42);font:500 13.5px/1.4 var(--sans,inherit);letter-spacing:.12em;visibility:hidden;opacity:0}
.qt-skip:hover,.qt-pp:hover{background:rgba(52,65,122,.75)}
.qt :focus-visible{outline:3px solid #F4B3C8;outline-offset:3px}
.qt-load{position:absolute;left:0;right:0;bottom:calc(74px + env(safe-area-inset-bottom));text-align:center;font:500 13px/1.4 var(--sans,inherit);letter-spacing:.14em;color:rgba(243,230,211,.8);visibility:hidden;opacity:0}
.qt-pz{position:absolute;left:50%;top:calc(var(--mh) / 2);width:68px;height:68px;margin:-34px 0 0 -34px;display:grid;place-items:center;border-radius:50%;
  background:rgba(5,7,18,.55);border:1.5px solid rgba(243,230,211,.5);pointer-events:none;visibility:hidden;opacity:0}
.qt-pz svg{width:24px;height:24px}
.qt-veil{position:absolute;inset:0;background:#000;pointer-events:none;visibility:hidden;opacity:0}
.qt-live{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}
.qt-dir{position:absolute;top:0;right:0;bottom:0;width:var(--panel);display:flex;flex-direction:column;visibility:hidden;opacity:0;
  background:linear-gradient(180deg,#FBF6EE,#F3E6D3);color:#2B3158;box-shadow:-18px 0 48px rgba(0,0,0,.38);border-left:2px solid #22295a;-webkit-user-select:text;user-select:text;outline:none}
.qt.is-p .qt-dir{top:var(--endmap);left:0;width:auto;border-left:0;border-top:2px solid #22295a;border-radius:18px 18px 0 0;box-shadow:0 -14px 40px rgba(0,0,0,.4)}
.qt-dir header{padding:18px 24px 6px}
.qt.is-p .qt-dir header{padding:14px 20px 4px}
.qt.is-p .qt-dir h2{margin:0;font-size:21px}
.qt.is-p .qt-dir .dk{display:none}
.qt.is-p .qt-dir ol{padding:0 12px 10px}
.qt.is-p .qt-dir .bh{margin:6px 8px 1px}
.qt.is-p .qt-dir .rr{grid-template-columns:56px 1fr auto;gap:10px;padding:3px 8px}
.qt.is-p .qt-dir .rr .th{width:56px;height:32px}
.qt.is-p .qt-dir .rr b{font-size:14px;line-height:1.25}
.qt.is-p .qt-dir .rr small{font-size:11.5px;line-height:1.35}
.qt.is-p .qt-dir .dp{font-size:12.5px}
.qt.is-p .qt-dir footer{padding:8px 14px calc(10px + env(safe-area-inset-bottom))}
.qt-dir .dk{margin:0;font:600 11.5px/1.4 var(--qe);letter-spacing:.26em;color:#A1803F}
.qt-dir h2{margin:2px 0 0;font:700 23px/1.3 var(--qs);letter-spacing:.1em;color:#22295a}
.qt-dir .dp{margin:1px 0 0;font:400 13.5px/1.55 var(--sans,inherit);color:#5b5f7e}
.qt-dir ol{flex:1;min-height:0;margin:0;padding:2px 16px 12px;list-style:none;overflow:auto;overscroll-behavior:contain;touch-action:pan-y}
.qt-dir .bh{display:flex;align-items:baseline;gap:8px;margin:8px 8px 2px;font:700 15.5px/1.3 var(--qs);letter-spacing:.08em;color:#22295a}
.qt-dir .bh .no,.qt-dir .rr .no{font:700 12px/1 var(--qe);color:#A1803F;letter-spacing:.04em}
.qt-dir .bh .en{font:600 10.5px/1 var(--qe);letter-spacing:.16em;color:#9c8c6e}
.qt-dir ul{margin:0;padding:0;list-style:none}
.qt-dir .rr{display:grid;grid-template-columns:64px 1fr auto;align-items:center;gap:12px;width:100%;margin:1px 0;padding:5px 8px;border:2px solid transparent;border-radius:12px;background:none;text-align:left}
.qt-dir .rr:hover,.qt-dir .rr:focus-visible{background:#fff;border-color:#22295a;box-shadow:0 3px 0 #22295a}
.qt-dir .rr .th{width:64px;height:36px;border-radius:7px;border:1.5px solid #22295a;background:#d9cdb8 center/cover no-repeat}
.qt-dir .rr b{display:block;font:700 14.5px/1.3 var(--qs);letter-spacing:.06em;color:#22295a}
.qt-dir .rr small{display:block;margin-top:1px;font:400 12px/1.4 var(--sans,inherit);color:#62667f}
.qt-dir .rr .ar{font:400 20px/1 var(--qs);color:#A1803F}
.qt-dir footer{display:flex;gap:10px;padding:12px 20px calc(14px + env(safe-area-inset-bottom));border-top:1px solid rgba(34,41,90,.16)}
.qt-btn{flex:1;min-height:44px;padding:.5em 1em;border:2px solid #22295a;border-radius:10px;background:#FBF6EE;color:#22295a!important;
  font:700 14.5px/1.3 var(--sans,inherit)!important;letter-spacing:.06em;box-shadow:0 4px 0 #22295a;transition:transform .15s,box-shadow .15s}
.qt-dir footer{flex-wrap:wrap}.qt-starter{flex:1 0 100%;display:grid;place-items:center;text-align:center;text-decoration:none}
@media(max-height:480px){.qt-dir footer{gap:8px;padding-top:8px}.qt-dir footer .qt-btn{min-height:40px;padding:.3em .6em}}
.qt-btn.pri{background:#34417A;color:#fff!important}
.qt-btn:active{transform:translateY(3px);box-shadow:0 1px 0 #22295a}
@media (max-height:520px) and (min-aspect-ratio:21/20){
  .qt-card{bottom:62px}
  .qt-card h2{font-size:28px}.qt-card .info{font-size:13.5px;line-height:1.6;margin-top:8px}.qt-card .role{margin-top:8px;font-size:12.5px}
  .qt-card .chips{margin-top:8px}.qt-card .chips li:not(.h){font-size:12px;padding:2px 9px}
  .qt-ctl{bottom:10px}.qt-cap{bottom:64px}
}
@media (max-height:400px) and (min-aspect-ratio:21/20){
  .qt-card{padding:14px 18px 16px}.qt-card h2{font-size:25px}.qt-card .role{display:none}.qt-card .k{margin-bottom:5px}
}
@media (max-height:700px) and (max-aspect-ratio:21/20){
  .qt.is-p .qt-card h2{font-size:26px}.qt.is-p .qt-card .info{font-size:13.5px;line-height:1.65;margin-top:8px}
  .qt.is-p .qt-card .role{margin-top:8px;font-size:12.5px}.qt.is-p .qt-card .chips{margin-top:9px;gap:6px}
  .qt.is-p .qt-card .chips li:not(.h){font-size:12px;padding:2px 9px}.qt.is-p .qt-card .k{margin-bottom:5px}
}
@media (max-height:600px) and (max-aspect-ratio:21/20){.qt.is-p .qt-card{top:calc(var(--mh) + 6px);padding:10px 14px}.qt.is-p .qt-card h2{font-size:23px}.qt.is-p .qt-card .role{display:none}.qt.is-p .qt-card .info{line-height:1.55}.qt.is-p .qt-card .chips{max-height:58px;overflow:hidden}}
@media (prefers-reduced-motion:reduce){.qt *,.qt *::before,.qt *::after{transition:none!important;animation:none!important}}
`;
  const ICON = {
    pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.4" height="12" rx="1" fill="currentColor"/><rect x="9.6" y="2" width="3.4" height="12" rx="1" fill="currentColor"/></svg>',
    play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.2v11.6c0 .6.6.9 1.1.6l9-5.8c.5-.3.5-.9 0-1.2l-9-5.8C4.6 1.3 4 1.6 4 2.2z" fill="currentColor"/></svg>'
  };

  /* ── 音效（data/sfx.js；♪ 關著就不出聲，和網站其他地方一樣） ── */
  let AC = null, bufs = {}, voices = [], bag = {};
  function audioOn() {     // iPhone 要在點擊當下開聲音，網站在按下「學院導覽」時已先開好一份 SATourAudio
    try {
      AC = AC || window.SATourAudio || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state !== 'running' && AC.resume) { const p = AC.resume(); if (p && p.catch) p.catch(() => {}); }
    } catch (e) { AC = null; }
    if (AC) ['entry', 'tap', 'door', 'folio', 'wheel', 'book', 'soft', 'switchOn', 'switchOff'].forEach(n => { for (let i = 0; i < 4; i++) decode(n + '-' + i); });
  }
  function decode(k) {
    if (bufs[k]) return;
    const src = (window.SA_SFX || {})[k]; if (!src) return;
    try {
      const s = atob(src.slice(src.indexOf(',') + 1)), u = new Uint8Array(s.length);
      for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
      bufs[k] = true;
      AC.decodeAudioData(u.buffer, b => { bufs[k] = b; }, () => { delete bufs[k]; });
    } catch (e) { delete bufs[k]; }
  }
  const soundOn = () => { const b = document.getElementById('bgm'); return !!(b && !b.paused); };
  function sfx(n, vol) {
    if (!AC || AC.state !== 'running' || document.hidden || !soundOn()) return;
    if (!bag[n] || !bag[n].length) bag[n] = [0, 1, 2, 3].sort(() => Math.random() - .5);
    const b = bufs[n + '-' + bag[n].pop()]; if (!b || b === true) return;
    const s = AC.createBufferSource(), g = AC.createGain();
    s.buffer = b; g.gain.value = vol; s.connect(g); g.connect(AC.destination);
    const v = { s, g }; voices.push(v); s.onended = () => { voices = voices.filter(x => x !== v); };
    while (voices.length > 3) hush(voices.shift());
    s.start();
  }
  function hush(v) { try { v.g.gain.setTargetAtTime(0, AC.currentTime, .015); v.s.stop(AC.currentTime + .08); } catch (e) {} }
  const quiet = () => { voices.forEach(hush); voices = []; };

  /* ── 畫面元素 ── */
  function buildDom() {
    if (!document.getElementById('qt-css')) {
      const s = document.createElement('style'); s.id = 'qt-css'; s.textContent = CSS; document.head.appendChild(s);
    }
    const root = document.createElement('div');
    root.className = NIGHT ? 'qt is-n' : 'qt'; root.tabIndex = -1;
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true');
    let rooms = '', cards = '', k = 0;
    stops.forEach((s, i) => s.rooms.forEach((m, j) => {
      const side = m.ch && m.ch.from === 'l' ? 'r' : 'l';   // 小希站左邊，文字卡就放右邊
      const ch = m.ch ? `<div class="qt-chr" style="left:${((m.ch.x - m.ch.h * (m.ch.ar || .5) / 2) / m.base[0] * 100).toFixed(3)}%;top:${((m.ch.y - m.ch.h) / m.base[1] * 100).toFixed(3)}%;width:${(m.ch.h * (m.ch.ar || .5) / m.base[0] * 100).toFixed(3)}%;height:${(m.ch.h / m.base[1] * 100).toFixed(3)}%"><img alt="" draggable="false"></div>` : '';
      rooms += `<div class="qt-room" data-n="${k}"><div class="qt-under"></div><div class="qt-clip"><div class="qt-frame" style="width:${m.base[0]}px;height:${m.base[1]}px"><img class="bgi" alt="" draggable="false">${ch}</div><div class="qt-scrim ${side}"></div></div></div>`;
      cards += `<section class="qt-card ${side}" data-n="${k}"><p class="k ln"></p><h2 class="ln"></h2><p class="ln"><span class="role"></span></p><p class="info ln"></p><ul class="chips ln"></ul></section>`;
      k++;
    }));
    const pins = stops.map((s, i) => `<div class="qt-pin" data-i="${i}"><div class="pb"><span class="no">${i + 1}</span><span class="t"><span class="nm"></span><span class="ss"></span></span></div></div>`).join('');
    const segs = stops.map((s, i) => `<button type="button" data-i="${i}"><i></i></button>`).join('');
    root.innerHTML = `<div class="qt-bg"></div><img class="qt-map" alt="" src="${NIGHT ? TINY_N : TINY_D}"><canvas class="qt-cv"></canvas><div class="qt-rooms">${rooms}</div><div class="qt-flash"></div>
      <div class="qt-pins">${pins}</div>
      <div class="qt-title"><div class="qt-crest"><img alt="" draggable="false"></div><p class="qt-kick"><span class="k1"></span><span class="k2"></span></p><h1 class="qt-h1"></h1><div class="qt-rule"></div><p class="qt-sub"></p></div>
      <div class="qt-cap"><span></span></div><div class="qt-cards">${cards}</div>
      <button type="button" class="qt-skip"></button>
      <div class="qt-ctl"><button type="button" class="qt-pp"></button><div class="qt-seg">${segs}</div><span class="qt-now"></span></div>
      <p class="qt-load"></p><div class="qt-pz"></div>
      <aside class="qt-dir" tabindex="-1"><header><p class="dk"></p><h2 id="qtDirH"></h2><p class="dp"></p></header><ol></ol>
        <footer><button type="button" class="qt-btn pri" data-act="again"></button><button type="button" class="qt-btn" data-act="back"></button><a class="qt-btn qt-starter" href="/starter"></a></footer></aside>
      <div class="qt-veil"></div><div class="qt-live" aria-live="polite"></div>`;
    document.body.appendChild(root);
    const $ = q => root.querySelector(q), $$ = q => Array.from(root.querySelectorAll(q));
    el = {
      root, bg: $('.qt-bg'), map: $('.qt-map'), cv: $('.qt-cv'), flash: $('.qt-flash'), title: $('.qt-title'), crest: $('.qt-crest'), kick: $('.qt-kick'), h1: $('.qt-h1'),
      rule: $('.qt-rule'), sub: $('.qt-sub'), cap: $('.qt-cap'), capT: $('.qt-cap span'), skip: $('.qt-skip'), ctl: $('.qt-ctl'), pp: $('.qt-pp'),
      segs: $$('.qt-seg button'), now: $('.qt-now'), load: $('.qt-load'), pz: $('.qt-pz'), dir: $('.qt-dir'), dirList: $('.qt-dir ol'),
      veil: $('.qt-veil'), live: $('.qt-live'), pins: $$('.qt-pin'), cards: $$('.qt-card'),
      rooms: $$('.qt-room').map((r, n) => ({ el: r, frame: r.querySelector('.qt-frame'), bgi: r.querySelector('.bgi'), chr: r.querySelector('.qt-chr'), under: r.querySelector('.qt-under'), m: null }))
    };
    let n = 0;
    stops.forEach(s => s.rooms.forEach(m => { el.rooms[n].m = m; rp[n] = { p: 0, sx: 0 }; n++; }));
    newCanvas();
  }

  function dirHtml() {
    return stops.map((s, i) => {
      const row = (m, withNo) => `<li><button type="button" class="rr" data-room="${esc(m.id)}" data-i="${i}"><span class="th" data-room-th="${esc(m.id)}"></span>
          <span><b>${withNo ? `<span class="no">${two(i)}</span>　` : ''}${esc(rName(m))}</b><small>${esc(rRole(m))}</small></span><span class="ar" aria-hidden="true">›</span></button></li>`;
      if (s.rooms.length === 1) return `<li data-i="${i}"><ul>${row(s.rooms[0], true)}</ul></li>`;
      return `<li data-i="${i}"><p class="bh"><span class="no">${two(i)}</span><span>${esc(bTxt(s.b, 'name'))}</span>${lang === 'en' ? '' : `<span class="en">${esc(s.b.en || '')}</span>`}</p><ul>${s.rooms.map(m => row(m, false)).join('')}</ul></li>`;
    }).join('');
  }

  function fillText() {
    requestAnimationFrame(() => { measurePins(); draw(); });
    el.root.setAttribute('aria-label', U('dialog'));
    el.root.setAttribute('lang', lang === 'zh' ? 'zh-Hant' : lang);
    el.kick.querySelector('.k1').textContent = U('kicker');
    el.kick.querySelector('.k2').textContent = UI[lang] && 'kickerEn' in UI[lang] ? UI[lang].kickerEn : UI.zh.kickerEn;
    el.kick.classList.toggle('lat', lang === 'en');
    el.h1.textContent = U('title');
    el.sub.textContent = U('sub', { b: stops.length, r: totalRooms() });
    el.capT.textContent = U('overview', { b: stops.length });
    el.skip.textContent = U('skip') + ' ›';
    el.load.textContent = U('loading');
    stops.forEach((s, i) => {
      const p = el.pins[i];
      p.querySelector('.nm').textContent = bTxt(s.b, 'name');
      p.querySelector('.ss').textContent = s.rooms.length > 1 ? roomCount(s.rooms.length) : bTxt(s.b, 'role');
      el.segs[i].setAttribute('aria-label', U('stop', { i: i + 1, name: bTxt(s.b, 'name') }));
    });
    let n = 0;
    stops.forEach((s, i) => s.rooms.forEach((m, j) => {
      const c = el.cards[n++], ln = c.querySelectorAll('.ln');
      const multi = s.rooms.length > 1;
      ln[0].innerHTML = `<span class="no">${two(i)}</span>` + (multi ? `<span class="bn">${esc(bTxt(s.b, 'name'))}</span>` : '')
        + (lang === 'en' && multi ? '' : `<span>${esc(s.b.en || '')}</span>`) + (multi ? `<span class="ct">${j + 1} / ${s.rooms.length}</span>` : '');
      ln[1].textContent = rName(m);
      ln[2].firstElementChild.textContent = rRole(m);
      ln[3].textContent = rInfo(m);
      const chips = rChips(m);
      ln[4].innerHTML = chips.length ? `<li class="h">${esc(U('inside'))}</li>` + chips.map(t => `<li>${esc(t)}</li>`).join('') : '';
    }));
    el.dir.querySelector('.dk').textContent = U('endK');
    el.dir.querySelector('h2').textContent = U('endH');
    el.dir.querySelector('.dp').textContent = U('endP');
    el.dirList.innerHTML = dirHtml();
    el.dir.setAttribute('aria-labelledby', 'qtDirH');
    el.dir.querySelector('[data-act="again"]').textContent = U('again');
    el.dir.querySelector('[data-act="back"]').textContent = U('back');
    el.dir.querySelector('.qt-starter').textContent = U('starter');
    fillThumbs();
    syncCtl();
  }
  const thumbs = {};
  function fillThumbs() {
    el.dirList.querySelectorAll('[data-room-th]').forEach(t => { const u = thumbs[t.dataset.roomTh]; if (u) t.style.backgroundImage = 'url("' + u + '")'; });
  }

  /* ── 載入圖片（官網會從資料包取出；示範頁直接讀檔） ── */
  const pic = p => { const S = window.SiteAssets; return NIGHT && S && S.nightPath ? S.nightPath(p) : p; };
  const TINY_D = 'data:image/webp;base64,UklGRrACAABXRUJQVlA4IKQCAADQCgCdASowACAAAoBCJbACdMoR6fIDq0iBQmduTz2em5b0HWIPAHwyQAcAdoGyCtBlgaQJlr9pfYH6VByF833AYB5KbBnpJ/sGVroaRgjdutgs898D6NbHdyQIe+TVAAD+88ACE+y+ivYLspM17YGgY4GSXXu9YNt4OiS7zRt3FtPguTjqPrb7d5f9hVrirl5POMN38fyJLGwculSQ8PlbbGY7hcDRILJ7wyIeDCo64Im9yNlhpJ9W084rfpOemhFkySnGegyDTEFp6g/jEC+XJGNG+s0x39YU5KjawI1UsE6RF043I/4QDV635XKZPD8s7A3tglicj/YQJHWYMSFa1CCCFTUcYs7/P1LtuEivRPSeWry7/0pDHvNrszckhieXMR6Iaq9t4+CILpNcy135e+GOdInuu3ZXEo9Sc6gO0nevpKcX52y5Mrhya/nlMw8Uofy8QmXABmkVPgV0HhLMQiPqEERD2P8N5uiuNpApFKzrbfGz+DlNsXLMDLKD1wizlx3ySexD3btH8jOZRCCPjHKzv7hIprfY3We/LD6pERKthe+Usn3rrG3YpCTxMaOLLszlT3iB1p+MsLDbnAFhR/iDNJhWDYOreCqVSITP3Ex5QKL1XiqR4F0RI5CiFo5U8qewEgmApaphyJDvc2KicaXxK/MF4FRmrIC4jhjVGdJy43HbFrzVwGQiDnSRg4NNghmherdqsUvcIikOVj1sqbJ9OWbjY8gzRZDne/7XQiz9VDRlzWxT+9rgEfXOlF6SloXB/1FiJ0m0+tTZjuUBKF5fo13fH2362tzAf/Cc4e06cBMOFu9TQVj+xrxYmLFUhL1YyBMHQ2QXgfpV0D992We+sC+wadEDhu7YYK4HYtGr+PxstFICOs5B8jDmeGV4AAAA';   // 很小的模糊地圖，真的地圖到之前先墊著
  const TINY_N = 'data:image/webp;base64,UklGRk4CAABXRUJQVlA4IEICAABwCwCdASowACAAPp06mEmloyKhOrzIALATiWYAnTMEwafdPAbcbn5nGCsBchoHVQJ/ProjF1QPcUrn/TKIlSr2gtagD0kg+ODOV2P85CpbmZvx0M9d3zu40VCTugUm0DVCVDpgAP70KSPRnh1elGSkGD9uVNp58z4/bXlaWU/VPiPVR1herxM/Iw0piHJ6TCJT08mcJlQT+8A/j3ArQQbdhEUnz0KCKcb3C5AaBzl3umtjqLuydoybm5mX/9T+f6KLSfDd1Lhm0Q8OOx1Ldcml0wpb7l6nM857xnZPJkgFXySTXVIn4KzzOpOfhtvCayeGGt9F1htuOEmOGQT0TQSiO8fGyvLC6h7ZtDRKNBvbtNpuAjGbJ6WJV03TwgfCJw/Sg2mgRJ43AGsRF6V9xc/WjLsoFBEhNNPJpXdkmyDPP0Rga6+xjnRI7ODEJcVc4IJjsFWQF8ltU5EzWho9mB9R3A6sFNzc5NEoyxiPN4KhGzOQfb66wAuDES+ZghMWKA2wE+cJKIjGtR6tE+QVKkoljhBjHd4xF2iOJmxsqy2tABgA/z/FZZpbALCIYqO721tYzlLHIURnSCdkQBS7Fcny/cyucHH8RgZMzzI5zwcFNaV0WR6Eq4eFohJyVgOP2uowfA7lZ7iF3zcqrGuXrSGGCHyNn77DTsbj4136YQ+I6P3zJcrJ7VcWb9UXFkYxXEtvg8NxXj2PtnWxdMLKmdD2OLAn95yUrz/T4X3Y81/BoKLJhWuFOSDklBBsd/e4+oAAAA==';
  const small = p => 'assets/img/tour/' + p.split('/').pop().replace('-1280', '');                  // 手機用的小張圖
  function loadImg(url0, pri, ms) {
    let tm; const late = new Promise((ok, no) => { tm = setTimeout(() => no(new Error('太久沒有載入：' + url0.slice(0, 60))), ms || 20000); });
    const job = Promise.resolve(api.asset ? api.asset(url0) : url0).then(url => new Promise((ok, no) => {
      const im = new Image(); im.decoding = 'async'; if (pri) im.fetchPriority = pri;
      im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => im.naturalWidth ? ok(im) : no(new Error('圖片是空的')));
      im.onerror = () => no(new Error('圖片沒有載入成功：' + url0));
      im.src = url;
    }));
    return Promise.race([job, late]).finally(() => clearTimeout(tm));
  }
  // 依序試每個來源，前一個不行就換下一個
  function firstOf(list, pri, ok) {
    return list.reduce((p, u) => p.catch(() => loadImg(u, pri).then(im => { if (ok && !ok(im)) throw new Error('畫不出來'); if (ok) log.from = /tour\//.test(u) ? '小張' : '原圖'; return im; }).catch(e => { log.fail++; throw e; })), Promise.reject(new Error('')));
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function preload() {
    const me = ++run, here = () => SATour.active && run === me;
    const big = !LITE && Math.max(innerWidth, innerHeight) * Math.min(devicePixelRatio || 1, 2) >= 1500;
    const crestDone = () => { ready.crest = true; release('crest'); };
    const crestJob = loadImg('assets/img/crest-shield.webp', 'high').catch(() => loadImg(api.crest || 'assets/img/crest-emblem.webp', 'high'))
      .then(im => { const i = el.crest && el.crest.firstElementChild; if (i) { i.src = im.src; i.classList.add('ok'); } }).catch(() => {}).then(crestDone);
    const setMap = im => { mapImg = im; MW = im.naturalWidth; MH = im.naturalHeight; buildPolys(); };
    const tiny = im => {   // 先縮成很小的一張：放大後就是模糊的底圖，也順便確認這張圖真的畫得出來
      const c = document.createElement('canvas'); c.width = 72; c.height = Math.round(72 * im.naturalHeight / im.naturalWidth);
      const g = c.getContext('2d'); if (!g) return true; g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, c.width, c.height);
      if (!hasInk(g, c.width, c.height)) return false; blurMap = c; return true;
    };
    const head = Promise.race([crestJob, wait(350)]);   // 讓校徽先下載
    const mapS = 'assets/img/tour/map' + (NIGHT ? '-night' : '') + '.webp', mapL = pic(C.map.src);
    const gotMap = im => {
      if (!here()) return;
      setMap(im); el.map.decoding = 'sync'; el.map.src = im.src; log.map = im.naturalWidth + 'px';
      ready.map = true; draw(); release('map');
      if (big && C.map.srcLarge && C.map.srcLarge !== C.map.src) {   // 大螢幕：清楚的大張到了再換上
        loadImg(pic(C.map.srcLarge), '', 60000).then(hi => { if (here() && ctx) { setMap(hi); draw(); } }).catch(() => {}).then(() => { ready.hi = true; });
      } else ready.hi = true;
    };
    const tryMap = n => firstOf(LITE ? [mapS, mapL, mapS + '?r=' + n] : [mapL, mapS], 'high', tiny).then(gotMap, () => {
      if (!here()) return;
      log.map = '載入失敗 ' + n;
      if (n >= 3 && !ready.map) { ready.map = ready.hi = true; release('map'); }   // 真的拿不到：先用模糊的地圖往下播，不停在黑畫面
      if (n < 12) wait(n < 3 ? 1500 : 6000).then(() => { if (here()) return tryMap(n + 1); });
    });
    const mapJob = head.then(() => tryMap(1));
    // 房間：一棟一棟依序載入，不一次全部塞進記憶體；快播到的那一棟先載
    const job = []; let n0 = 0;
    const src = p => { p = pic(p); return LITE ? [small(p), p, small(p) + '?r=1'] : [p, small(p)]; };
    loadB = stops.map((s, i) => {
      const first = n0; n0 += s.rooms.length;
      return () => job[i] || (job[i] = Promise.all(s.rooms.map((m, j) => {
        const it = el.rooms[first + j];
        const a = firstOf(src(m.src)).then(im => { if (!here()) return; it.bgi.decoding = 'sync'; it.bgi.src = im.src; thumbs[m.id] = im.src; fillThumbs(); setUnder(it, im); });
        const b = m.ch ? firstOf(src(m.ch.src)).then(im => { if (here()) { const c = it.chr.querySelector('img'); c.decoding = 'sync'; c.src = im.src; } }) : 0;
        return Promise.all([a, b]);
      })).catch(() => {}).then(() => { if (here()) { ready.b[i] = true; release(i); } }));
    });
    stops.reduce((p, s, i) => p.then(() => { if (here()) return loadB[i](); }), Promise.race([mapJob, wait(8000)]));
  }
  function setUnder(it, im) {   // 縮成很小的一張，放大鋪滿就是模糊的底
    try {
      const c = document.createElement('canvas'); c.width = 48; c.height = 27;
      const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, c.width, c.height);
      it.under.style.backgroundImage = 'url("' + c.toDataURL('image/jpeg', .82) + '")';
    } catch (e) { /* 讀不到像素時就只用深色底 */ }
  }
  // 金框的輪廓：這兩棟在 site.js 的點擊範圍帶有細長的邊，畫成金框會多出線條，所以這裡用整理過的（只給導覽畫框用）
  const OUTLINE = {
    club: [[29.35,55.69],[28.82,56.27],[28.82,57.15],[29.15,57.38],[29.35,58.87],[28.94,61.69],[29.35,62.2],[28.94,63.42],[28.82,67.34],[28.61,67.75],[27.99,67.26],[27.29,67.85],[25.61,68.4],[24.67,69.02],[24.31,69.03],[21.75,70.52],[21,70.63],[19.85,71.14],[19.28,71.72],[18.81,72.94],[18.1,73.3],[17.78,73.11],[17.16,73.17],[16.41,72.81],[15.92,72.29],[14.75,71.49],[12.31,70.51],[12.45,70.35],[12.62,70.19],[12.55,68.62],[12.33,67.93],[12.4,67.33],[12.6,66.9],[12.62,66.38],[12.22,65.42],[12.21,65.07],[12.59,64.51],[12.56,63.9],[12.79,63.3],[12.68,62.64],[12.97,61.79],[12.97,61],[12.74,60.03],[12.85,59.11],[12.74,58.92],[12.46,58.97],[12.33,58.69],[12.53,58.27],[12.59,57.77],[12.4,57.44],[12.12,57.33],[11.91,56.86],[12.38,56.43],[13.38,53.99],[14.89,51.45],[15.4,51.37],[16.1,51.65],[16.08,50.39],[16.57,49.69],[16.6,49.17],[16.77,48.83],[17.15,48.77],[17.43,49.8],[17.75,50.32],[18.02,52.68],[18.97,52.08],[20.48,51.47],[21.79,51.18],[23.91,50.05],[24.72,49.96],[26.25,49.17],[27.23,50.61],[28.53,53.2],[29.52,55.55],[29.45,55.85]],
    lounge: [[88.71,47.4],[88.71,51.46],[89.44,51.69],[89.82,53.2],[89.96,54.48],[90.56,56.36],[91,57.39],[91.52,57.52],[91.35,64.98],[91.53,65.8],[91.3,68.3],[91.63,68.75],[91.88,69.54],[91.39,72.04],[90.66,73.41],[89.7,74.56],[86.58,76.25],[85.7,75.28],[84.67,73.71],[84.69,73.29],[85.0,72.83],[85.78,72.51],[85.51,72.04],[85.31,71.45],[85.59,70.81],[86.13,70.6],[80.15,70.61],[78.17,69.39],[77.62,69.6],[77.51,69.8],[77.6,70.02],[78.08,70.3],[78.46,70.85],[79.74,71.47],[80.84,73.14],[81.28,73.06],[81.29,72.71],[81.06,72.12],[81.32,71.55],[81.94,71.06],[82.49,71.26],[82.7,71.98],[82.7,73.48],[82.58,73.76],[82.25,73.87],[82.18,74.1],[82.63,74.61],[82.7,76.36],[82.54,76.71],[81.8,77.21],[80.44,77.23],[79,76.96],[77.25,76.33],[74.94,74.9],[72.95,72.74],[72.48,71.73],[72.13,70.14],[71.98,68.76],[71.77,68.24],[71.88,67.05],[71.82,62.29],[71.99,60.83],[71.3,58.92],[71.29,56.09],[71.18,55.61],[71.36,53.71],[71.66,52.59],[71.88,52.52],[71.77,52.95],[71.97,52.99],[71.89,53.99],[72.07,54.16],[72.15,54.05],[72.82,52.85],[72.84,52.15],[73.32,51.95],[73.57,51.38],[73.87,50.3],[73.8,49.3],[74.04,48.81],[74.27,48.76],[74.37,49.07],[74.94,49.16],[77.11,49.14],[77.18,48.48],[77.06,47.28],[77.47,46.56],[78.28,46.67],[78.9,47.11],[79.02,47.4],[79.11,48.53],[79.51,49.02],[82.39,49.12],[82.62,49.34],[83.82,49.07],[86.91,49.24],[87,48.24],[86.83,47.6],[86.89,46.59],[88.14,46.66],[88.67,47.01]]
  };
  function buildPolys() { polys = stops.map(s => (OUTLINE[s.b.id] || s.b.poly).map(p => [p[0] / 100 * MW, p[1] / 100 * MH])); }
  const isReady = key => key === 'map' ? ready.map : key === 'crest' ? ready.crest : !!ready.b[key];
  function gate(key) {   // 播到這裡，圖片還沒好就先停一下
    if (isReady(key)) return;
    waiting = key; tl.pause();
    if (typeof key === 'number' && loadB[key]) loadB[key]();
    gsap.to(el.load, { autoAlpha: 1, duration: .3, delay: key === 'crest' ? .6 : .25 });
    if (key === 'crest') setTimeout(() => { ready.crest = true; release('crest'); }, 1200);   // 校徽最多等 1.2 秒
  }
  function release(key) {
    if (waiting !== key) return;
    waiting = null; gsap.killTweensOf(el.load); gsap.to(el.load, { autoAlpha: 0, duration: .2 });
    if (!userPaused && tl) tl.play();
  }

  /* ── 時間軸 ── */
  function build() {
    const t0 = gsap.timeline({ paused: true, onUpdate: syncCtl, onComplete: onEnd });
    const ft = (target, from, to, at) => t0.fromTo(target, from, Object.assign({ immediateRender: false }, to), at);
    const M = RM ? 0 : 1;                  // 減少動態時，位移和縮放都歸零
    const ease = n => gsap.parseEase(n);
    function camSeg(at, dur, A, B, o) {
      const seg = Object.assign({ dA: 0, dB: 0, hA: -1, hB: -1, bump: 0 }, o || {}, { A, B, p: 0, ease: ease((o && o.ease) || 'power2.inOut') });
      const rm = (o && o.rm) || 'jump';   // 減少動態時：jump＝暗下來的時候直接換位置、stay＝不動、end＝一開始就在終點
      if (RM) seg.ease = rm === 'stay' ? () => 0 : rm === 'end' ? () => 1 : (x => x < .5 ? 0 : 1);
      if (o && o.bump && !RM) {              // 飛得越遠，途中拉得越高
        const ca = A.t === 'ov' || A.t === 'pull' || A.t === 'end' ? [.5, .47] : [(stops[A.i].box.x0 + stops[A.i].box.x1) / 2, (stops[A.i].box.y0 + stops[A.i].box.y1) / 2];
        const cb = B.t === 'ov' || B.t === 'pull' || B.t === 'end' ? [.5, .47] : [(stops[B.i].box.x0 + stops[B.i].box.x1) / 2, (stops[B.i].box.y0 + stops[B.i].box.y1) / 2];
        seg.bump = Math.min(.62, Math.hypot(cb[0] - ca[0], (cb[1] - ca[1]) / 1.5) * 1.15);
      }
      const px = { p: 0 };
      t0.fromTo(px, { p: 0 }, { p: 1, duration: dur, ease: 'none', immediateRender: false, onUpdate: draw }, at);
      camSegs.push({ at, px, seg });
      if (RM && rm === 'jump') {             // 減少動態：不飛，地圖暗下來的時候換位置，再亮起來
        const d = Math.min(.35, dur / 2 - .05);
        ft(mapA, { v: 1 }, { v: .12, duration: d, ease: 'power1.in', onUpdate: draw }, at);
        ft(mapA, { v: .12 }, { v: 1, duration: d, ease: 'power1.out', onUpdate: draw }, at + dur - d);
      }
      return seg;
    }
    const nr = [];   // 每一棟的房間在全部房間裡的編號
    let n = 0; stops.forEach(s => { nr.push(n); n += s.rooms.length; });

    const cue = (n, vol, at) => t0.call(sfx, [n, vol], at);

    // 0. 畫面先暗下來
    ft(el.bg, { autoAlpha: 0 }, { autoAlpha: 1, duration: TM.black, ease: 'power1.inOut' }, 0);
    // 1. 片頭：校徽、學院名、「校本部導覽」
    let t = TM.black;
    t0.call(gate, ['crest'], t - .01);    // 校徽圖還沒到就在黑畫面等一下（最多 1.2 秒），不會等字都出來了校徽才跳出來
    ft(el.crest, { autoAlpha: 0, scale: 1 - .1 * M }, { autoAlpha: 1, scale: 1, duration: .5, ease: 'power2.out' }, t);
    cue('entry', .55, t + .06);
    ft(el.kick, { autoAlpha: 0, y: 8 * M }, { autoAlpha: 1, y: 0, duration: .5, ease: 'power2.out' }, t + .25);
    ft(el.h1, { autoAlpha: 0, y: 14 * M }, { autoAlpha: 1, y: 0, duration: .6, ease: 'power3.out' }, t + .35);
    ft(el.rule, { scaleX: 0 }, { scaleX: 1, duration: .65, ease: 'power2.inOut' }, t + .5);
    ft(el.sub, { autoAlpha: 0, y: 8 * M }, { autoAlpha: 1, y: 0, duration: .5, ease: 'power2.out' }, t + .65);
    ft([el.ctl, el.skip], { autoAlpha: 0 }, { autoAlpha: 1, duration: .4 }, t + .3);
    const tOut = t + TM.title - .5;
    ft(el.title, { autoAlpha: 1, y: 0, scale: 1 }, { autoAlpha: 0, y: -10 * M, scale: 1 + .02 * M, duration: .5, ease: 'power2.in' }, tOut);
    // 2. 鳥瞰：地圖亮起來，從噴水池拉遠到整個校本部，六棟的名牌一個一個出現
    t = tOut + .3;
    t0.call(gate, ['map'], t - .02);
    t0.call(checkCanvas, null, t + TM.mapIn + .1);
    ft(mapA, { v: 0 }, { v: 1, duration: TM.mapIn, ease: 'power1.out', onUpdate: draw }, t);
    cue('wheel', .4, t + .1);
    stops.forEach((s, i) => { if (i % 2 === 0) cue('tap', .26, t + .8 + i * .09); });
    camSeg(t, TM.mapIn + .4, { t: 'pull' }, { t: 'ov' }, { ease: 'power2.out', rm: 'end' });
    stops.forEach((s, i) => ft(el.pins[i], { autoAlpha: 0, scale: 1 - .4 * M, '--big': 0 }, { autoAlpha: 1, scale: 1, '--big': 0, duration: .42, ease: RM ? 'none' : 'back.out(2.2)' }, t + .75 + i * .09));
    ft(el.cap, { autoAlpha: 0, y: 10 * M }, { autoAlpha: 1, y: 0, duration: .45, ease: 'power2.out' }, t + 1.0);
    t += TM.mapIn + TM.pins + TM.hold;
    ft(el.cap, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: 6 * M, duration: .3 }, t - .25);

    // 3. 一棟一棟：飛過去 → 名牌放大 → 推近、閃一下白光 → 房間一間一間
    let prevView = { t: 'ov' }, prevHole = -1;
    navT = []; segT = [];
    stops.forEach((s, i) => {
      const tFly = t;
      segT.push(tFly); navT.push(tFly + (i ? .45 : 0));
      camSeg(tFly, TM.fly, prevView, { t: 'b', i }, { ease: 'power2.inOut', bump: true, dA: prevHole < 0 ? 0 : DIM, dB: DIM, hA: prevHole, hB: i });
      if (i === 0) stops.forEach((x, k) => { if (k) ft(el.pins[k], { autoAlpha: 1 }, { autoAlpha: 0, duration: .3 }, tFly); });
      if (i === 0) ft(el.pins[0], { '--big': 0 }, { '--big': 1, duration: .5, ease: 'power2.out' }, tFly + .4);
      else ft(el.pins[i], { autoAlpha: 0, scale: 1 - .25 * M, '--big': 1 }, { autoAlpha: 1, scale: 1, '--big': 1, duration: .42, ease: RM ? 'none' : 'back.out(1.8)' }, tFly + .45);
      if (i) cue('tap', .4, tFly + .5);
      t = tFly + TM.fly + TM.arrive;
      t0.call(gate, [i], t - .02);
      const tDive = t;
      camSeg(tDive, TM.dive, { t: 'b', i }, { t: 'd', i }, { ease: 'power2.in', dA: DIM, dB: DIM, hA: i, hB: i, rm: 'stay' });
      ft(el.pins[i], { autoAlpha: 1 }, { autoAlpha: 0, duration: .25 }, tDive + .05);
      if (!RM) {
        ft(el.flash, { autoAlpha: 0 }, { autoAlpha: NIGHT ? .62 : .82, duration: .24, ease: 'power1.in' }, tDive + TM.dive - .26);
        ft(el.flash, { autoAlpha: NIGHT ? .62 : .82 }, { autoAlpha: 0, duration: .42, ease: 'power1.out' }, tDive + TM.dive - .02);
      }
      cue('door', .6, tDive + TM.dive - .42);
      let tr = tDive + TM.dive - .2;      // 第一個房間在白光裡出現
      s.rooms.forEach((m, j) => {
        const k = nr[i] + j, it = el.rooms[k], card = el.cards[k], st = rp[k];
        const dir = m.ch && m.ch.from === 'l' ? -1 : 1;
        if (j === 0) {
          ft(it.el, { autoAlpha: 0 }, { autoAlpha: 1, duration: .35, ease: 'power1.out' }, tr);
          ft(st, { sx: 0 }, { sx: 0, duration: .01, onUpdate: () => layoutRoom(k) }, tr);
        } else {                           // 同一棟的下一間：從右邊滑進來
          const pk = k - 1, pit = el.rooms[pk];
          cue('folio', .45, tr);
          ft(it.el, { autoAlpha: 0 }, { autoAlpha: 1, duration: TM.swap * .7, ease: 'power1.out' }, tr);
          ft(st, { sx: .22 * M }, { sx: 0, duration: TM.swap, ease: 'power3.out', onUpdate: () => layoutRoom(k) }, tr);
          ft(rp[pk], { sx: 0 }, { sx: -.14 * M, duration: TM.swap, ease: 'power2.in', onUpdate: () => layoutRoom(pk) }, tr);
          ft(pit.el, { autoAlpha: 1 }, { autoAlpha: 0, duration: TM.swap, ease: 'power1.in' }, tr + .05);
          ft(el.cards[pk], { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -8 * M, duration: .25, ease: 'power1.in' }, tr - .05);
        }
        const dur = TM.room + (j ? TM.swap : 0) + .7;
        ft(st, { p: 0 }, { p: 1, duration: dur, ease: 'sine.inOut', onUpdate: () => layoutRoom(k) }, tr);
        if (it.chr) ft(it.chr, { autoAlpha: 0, xPercent: dir * 16 * M }, { autoAlpha: 1, xPercent: 0, duration: .5, ease: 'power2.out' }, tr + .25);
        ft(card, { autoAlpha: 0, y: 18 * M }, { autoAlpha: 1, y: 0, duration: .4, ease: 'power2.out' }, tr + .12);
        ft(card.querySelectorAll('.ln'), { autoAlpha: 0, y: 10 * M }, { autoAlpha: 1, y: 0, duration: .4, ease: 'power2.out', stagger: .07 }, tr + .22);
        t0.call(announce, [k], tr + .2);
        tr += (j ? TM.swap : 0) + TM.room;
      });
      // 離開這一棟：卡片收起，房間淡出，露出地圖，接著飛往下一棟
      const lastK = nr[i] + s.rooms.length - 1;
      ft(el.cards[lastK], { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -8 * M, duration: .28, ease: 'power1.in' }, tr - .05);
      ft(el.rooms[lastK].el, { autoAlpha: 1 }, { autoAlpha: 0, duration: TM.out, ease: 'power1.inOut' }, tr);
      t = tr + .15;
      prevView = RM ? { t: 'b', i } : { t: 'd', i }; prevHole = i;
    });

    // 4. 收尾：拉遠回到整個校本部，跳出「校本部一覽」
    const tEnd = t;
    segT.push(tEnd);
    ft([el.ctl, el.skip], { autoAlpha: 1 }, { autoAlpha: 0, duration: .3 }, tEnd);
    camSeg(tEnd, TM.end, prevView, { t: 'end' }, { ease: 'power2.inOut', bump: true, dA: DIM, dB: 0, hA: prevHole, hB: prevHole });
    cue('wheel', .4, tEnd + .1); cue('book', .45, tEnd + .6);
    ft(endBlend, { v: 0 }, { v: 1, duration: TM.end, ease: 'power2.inOut', onUpdate: () => { draw(); } }, tEnd);
    stops.forEach((s, i) => ft(el.pins[i], { autoAlpha: 0, scale: 1 - .3 * M, '--big': 0 }, { autoAlpha: 1, scale: 1, '--big': 0, duration: .36, ease: RM ? 'none' : 'back.out(2)' }, tEnd + .8 + i * .06));
    ft(el.dir, { autoAlpha: 0, x: LY.p ? 0 : 34 * M, y: LY.p ? 34 * M : 0 }, { autoAlpha: 1, x: 0, y: 0, duration: .6, ease: 'power3.out' }, tEnd + .45);
    t0.set({}, {}, tEnd + TM.end + .25);
    return t0;
  }

  /* ── 播放控制 ── */
  function syncCtl() {
    if (!tl || !el.segs) return;
    const t = tl.time();
    let cur = -1;
    el.segs.forEach((b, i) => {
      const a = segT[i], z = segT[i + 1];
      const f = clamp((t - a) / (z - a), 0, 1);
      b.firstElementChild.style.width = (f * 100).toFixed(2) + '%';
      if (t >= a && t < z) cur = i;
      b.toggleAttribute('aria-current', t >= a && t < z);
    });
    el.now.textContent = cur >= 0 ? two(cur) + '　' + bTxt(stops[cur].b, 'name') : '';
    const paused = tl.paused();
    el.pp.innerHTML = paused ? ICON.play : ICON.pause;
    el.pp.setAttribute('aria-label', paused ? U('play') : U('pause'));
  }
  function announce(k) {
    let n = 0;
    stops.forEach(s => s.rooms.forEach(m => { if (n++ === k) el.live.textContent = rName(m) + '：' + rRole(m) + '。' + rInfo(m); }));
  }
  function togglePause(showIcon) {
    if (!tl || ended) return;
    audioOn(); quiet(); sfx(tl.paused() ? 'switchOn' : 'switchOff', .6);
    if (tl.paused()) { userPaused = false; if (waiting == null) tl.play(); }
    else { userPaused = true; tl.pause(); }
    syncCtl();
    if (showIcon) {
      el.pz.innerHTML = tl.paused() ? ICON.pause : ICON.play;
      gsap.killTweensOf(el.pz);
      gsap.fromTo(el.pz, { autoAlpha: 1, scale: 1 }, { autoAlpha: 0, scale: RM ? 1 : 1.25, duration: .6, ease: 'power1.out' });
    }
  }
  function jump(t, play, still) {   // 跳到某個時間：黑一下再接上，畫面不會亂跳
    if (!tl) return;
    audioOn(); quiet(); if (!still) sfx('soft', .6);
    gsap.killTweensOf(el.veil);
    const go = () => {
      ended = false; hover = -1; atEnd(false);
      tl.pause(); tl.seek(t, true);
      layoutRooms(); draw();
      if (t >= tl.duration() - .001) onEnd();
      else if (play) { userPaused = false; if (waiting == null) tl.play(); }
      syncCtl();
      gsap.to(el.veil, { autoAlpha: 0, duration: RM ? .15 : .34, ease: 'power1.out' });
    };
    gsap.fromTo(el.veil, { autoAlpha: gsap.getProperty(el.veil, 'opacity') }, { autoAlpha: 1, duration: RM ? .1 : .2, ease: 'power1.in', onComplete: go });
  }
  const next = () => { const t = tl.time(), n = navT.find(x => x > t + .3); jump(n == null ? tl.duration() : n, true); };
  const prev = () => { const t = tl.time(); let k = navT.length - 1; while (k >= 0 && navT[k] > t - 1.3) k--; jump(k >= 0 ? navT[k] : navT[0], true); };
  const skip = () => jump(tl.duration(), false);
  function atEnd(v) {
    document.body.classList.toggle('qt-end', v);
    if (v) document.body.style.setProperty('--qtend', LY.endMap + 'px');
  }
  function onEnd() {
    ended = true; atEnd(LY.p);
    syncCtl();
    try { el.dir.focus({ preventScroll: true }); } catch (e) {}
  }
  function back() { if (api.go) api.go('map'); else if (api.done) api.done(); }

  function bind() {
    on(el.skip, 'click', e => { e.stopPropagation(); skip(); });
    on(el.pp, 'click', e => { e.stopPropagation(); togglePause(false); });
    el.segs.forEach((b, i) => on(b, 'click', e => { e.stopPropagation(); jump(navT[i], true); }));
    on(el.dir, 'click', e => {
      const a = e.target.closest('[data-act]'), r = e.target.closest('[data-room]');
      if (a && a.dataset.act === 'again') jump(TM.black, true, true);   // 這顆按鈕網站自己會出聲
      else if (a && a.dataset.act === 'back') back();
      else if (r && api.go) api.go(r.dataset.room);
    });
    const hot = i => { if (!ended) return; hover = i; el.pins.forEach((p, k) => p.classList.toggle('hot', k === i)); draw(); };
    on(el.dir, 'pointerover', e => { const r = e.target.closest('[data-i]'); if (r) hot(+r.dataset.i); });
    on(el.dir, 'pointerleave', () => hot(-1));
    on(el.dir, 'focusin', e => { const r = e.target.closest('[data-i]'); hot(r ? +r.dataset.i : -1); });
    on(el.dir, 'focusout', () => hot(-1));
    // 點畫面＝暫停／繼續；左右滑＝上一站／下一站
    let down = null;
    on(el.root, 'pointerdown', e => { if (e.target.closest('button,.qt-dir')) return; down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
    on(el.root, 'pointerup', e => {
      if (!down || ended) { down = null; return; }
      const dx = e.clientX - down.x, dy = e.clientY - down.y, dt = performance.now() - down.t; down = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) { dx < 0 ? next() : prev(); return; }
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && dt < 450) togglePause(true);
    });
    on(window, 'keydown', e => {
      if (!SATour.active) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); back(); return; }
      if (ended || e.target.closest && e.target.closest('.qt-dir')) return;
      if (e.key === ' ' || e.key === 'k' || e.key === 'K') { e.preventDefault(); togglePause(true); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    }, true);
    on(window, 'resize', () => { cancelAnimationFrame(rafResize); rafResize = requestAnimationFrame(resize); });
    on(window, 'pageshow', wakeUp); on(document, 'visibilitychange', () => { if (!document.hidden) wakeUp(); if (document.hidden) quiet();
      if (document.hidden && tl && !tl.paused() && !ended) { autoPaused = !userPaused; userPaused = true; tl.pause(); syncCtl(); } });
  }
  function wakeUp() {
    if (!SATour.active || !el.root || document.hidden) return;
    log.back++; newCanvas(); resize(); audioOn();
    if (autoPaused) { autoPaused = false; userPaused = false; if (waiting == null && !ended) tl.play(); syncCtl(); }
    setTimeout(checkCanvas, 400);
  }
  function resize() {
    LY = lay();
    dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(LY.w * dpr); cv.height = Math.round(LY.h * dpr);
    cv.style.width = LY.w + 'px'; cv.style.height = LY.h + 'px';
    el.root.classList.toggle('is-p', LY.p);
    el.root.style.setProperty('--mh', LY.mh + 'px');
    el.root.style.setProperty('--panel', LY.panel + 'px');
    el.root.style.setProperty('--endmap', LY.endMap + 'px');
    el.root.style.setProperty('--capy', Math.round((TOPPAD + LY.mh) / 2 + LY.w * mapAR() / 2 + 14) + 'px');
    if (ended) atEnd(LY.p);
    measurePins(); layoutRooms(); draw();
  }

  /* ── 對外的介面（和官網原本的 js/tour.js 一樣） ── */
  function start(a) {
    if (SATour.active) return;
    api = a || {}; gsap = api.gsap || window.gsap;
    C = api.C || window.SITE_CONFIG; R = window.SITE_ROOMS || { rooms: {}, buildings: {} };
    RM = api.RM != null ? !!api.RM : matchMedia('(prefers-reduced-motion: reduce)').matches;
    lang = (api.lang && api.lang()) || 'zh';
    NIGHT = !!(window.SiteAssets && window.SiteAssets.isNight && window.SiteAssets.isNight()); DIM = NIGHT ? .5 : .62;
    LITE = Math.min(innerWidth, innerHeight) <= 820 || matchMedia('(pointer: coarse)').matches; autoPaused = false; mapImg = null; blurMap = null; MW = 2048; MH = 1365;
    log = { map: '載入中', from: '', fail: 0, lost: 0, blank: 0, back: 0 };
    audioOn();
    stops = collect(); buildPolys(); ready = { map: false, hi: false, crest: false, b: [] }; cam = null; camSegs = []; mapA.v = 0; endBlend.v = 0; hover = -1; ended = false; userPaused = false; waiting = null;
    buildDom(); resize(); fillText(); preload();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (SATour.active) { measurePins(); draw(); } });
    tl = build();
    SATour.active = true;
    bind();
    try { el.root.focus({ preventScroll: true }); } catch (e) {}
    if (!api.noAutoplay) tl.play(0);
  }
  function stop(done) {
    if (!SATour.active) { if (done) done(); return; }
    SATour.active = false;
    if (tl) tl.pause();
    quiet(); atEnd(false);
    gsap.to(el.root, { autoAlpha: 0, duration: RM ? .15 : .45, ease: 'power1.inOut', onComplete() {
      off.forEach(f => f()); off = [];
      if (tl) tl.kill(); tl = null;
      if (el.root) el.root.remove();
      el = {}; ctx = null; cv = null; mapImg = null; blurMap = null; cam = null;
      if (done) done();
    } });
  }
  function setLang() {
    if (!SATour.active) return;
    lang = (api.lang && api.lang()) || lang;
    fillText();
  }
  const SATour = window.SATour = { active: false, start, stop, setLang,
    // 檢查與錄影用：時間軸、各站時間、資料是否載好
    _debug: { TM, log: () => Object.assign({ lite: LITE, ctx: !!ctx, ink: ctx && mapImg ? hasInk(ctx, cv.width, cv.height) : null, cv: cv ? cv.width + 'x' + cv.height : '', rooms: ready.b.filter(Boolean).length, wait: waiting }, log), tl: () => tl, nav: () => navT.slice(), segs: () => segT.slice(), ready: () => ready.map && ready.hi && ready.crest && stops.every((s, i) => ready.b[i]), draw, layoutRooms, refresh: () => { layoutRooms(); draw(); syncCtl(); }, chips: m => rChips(m), stops: () => stops, night: () => NIGHT, voices: () => voices.length } };
})();

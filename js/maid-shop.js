// 社團教室。只把伺服器給的畫面呈現出來，購買與付款狀態都由 LINE 商店決定。
(() => {
  'use strict';
  const API = 'https://yumeverse-api.yume-verse-studio.workers.dev/web-shop';
  const LINE = 'https://line.me/R/oaMessage/%40sci-maid/?';
  const ART = 'sci-maid-assets.yume-verse-studio.workers.dev';
  const IMAGES = [ART, 'science-academy-line-images.vercel.app'];
  const MS = 'sa.shop.';
  const tr = (zh, en, ja) => window.SA.T({zh, en, ja});
  const money = amount => 'NT$' + Number(amount).toLocaleString('en-US');
  const base64url = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const random = () => base64url(crypto.getRandomValues(new Uint8Array(32)));
  const get = (key, local = false) => {
    try { return JSON.parse((local ? localStorage : sessionStorage).getItem(MS + key)); }
    catch { return null; }
  };
  function put(key, value, local = false) {
    try {
      const store = local ? localStorage : sessionStorage;
      if (value == null) store.removeItem(MS + key);
      else store.setItem(MS + key, JSON.stringify(value));
    } catch { throw {error: 'storage'}; }
  }
  // 開店前的試買：帶 ?shoptest=1 進來的瀏覽器才顯示登入，能不能買由伺服器的會員名單決定。
  try { if (/[?&]shoptest=1(?:&|$)/.test(location.search)) put('test', Date.now() + 3 * 86400000, true); } catch {}
  const testing = () => get('test', true) > Date.now();
  const safeURL = (raw, hosts) => {
    try {
      const url = new URL(raw);
      if (url.protocol === 'https:' && !url.username && !url.password &&
          (!hosts || hosts.includes(url.host))) return url.href;
    } catch {}
    return '';
  };
  const el = (tag, cls = '', text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  const group = (cls, ...children) => {
    const box = el('div', cls);
    box.append(...children.filter(Boolean));
    return box;
  };
  const heading = s => el('h3', '', s);
  const note = s => el('p', '', s);
  const button = (label, click, cls = 'btn') => {
    const b = el('button', cls, label);
    b.type = 'button';
    b.onclick = click;
    return b;
  };
  // 用真正的連結開 LINE／LINE Pay，手機才會直接叫出 App，也不會被當成彈出視窗擋掉。
  const link = (label, url, cls = 'ms-link') => {
    const a = el('a', cls, label + ' ↗');
    Object.assign(a, {href: url, target: '_blank', rel: 'noopener noreferrer'});
    return a;
  };
  const clock = seconds => [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':');

  window.MaidShop = dialog => {
    const body = el('div', 'ms-body'), foot = el('div', 'ms-foot'), live = el('div', 'ms-live');
    const progress = el('ol', 'ms-steps');
    const announcement = el('span','ms-sr');
    announcement.setAttribute('aria-live', 'polite');
    [tr('會員','Member','会員'), tr('商品','Shop','商品'), tr('女僕','Maid','メイド'),
      tr('確認','Review','確認'), tr('付款','Pay','支払い')].forEach(s => progress.append(el('li', '', s)));
    progress.setAttribute('aria-label', tr('購買步驟','Checkout steps','購入手順'));
    body.tabIndex = -1;
    live.setAttribute('role', 'status');
    live.setAttribute('aria-live', 'polite');
    dialog.querySelector('p[role=status]').replaceWith(progress, body, live, foot, announcement);
    const lifetime = new AbortController();
    let auth = get('auth', true) || get('auth'), checks = get('checks') || {}, pages, page = 0;
    let busy = false, ticker, poll, resume, revision = 0;
    let preItem = null, preQty = 0;
    const review = tr('確認訂單','Review order','注文を確認');
    const backLabel = tr('上一步','Back','戻る');
    const touch = matchMedia('(pointer: coarse)').matches, device = touch ? '這支手機' : '這台電腦';
    const shelfLabel = tr('回貨架','Back to shop','商品に戻る');
    const retryLabel = tr('重試','Try again','再試行');
    const expiredLabel = tr('這張訂單已經過期了，別再用它付款喔。如果已付款，請把付款紀錄傳給小希，先別再付一次。',
      'This order has expired. If you already paid, send your receipt to Xiaoxi. Do not pay again.',
      'この注文は期限切れです。お支払い済みの場合は小希に支払い記録を送ってください。再決済はしないでください。');
    const messages = {
      shop_paused: tr('小舖正在整理貨架，請稍後再試。','The shop is taking a short break. Please try again soon.','ただいま準備中です。しばらくしてからお試しください。'),
      session_ended: tr('登入已經結束，請再用 LINE 登入一次。','You have been signed out. Please sign in with LINE again.','ログアウトされました。もう一度LINEでログインしてください。'),
      line_cancelled: tr('已取消 LINE 登入。','LINE sign-in was cancelled.','LINEログインをキャンセルしました。'),
      line_not_bound: tr('這個 LINE 的會員資料需要核對，請找小希幫忙。','We need to check this LINE account’s membership. Please ask Xiaoxi for help.','このLINEアカウントの会員情報を確認する必要があります。小希にお声がけください。'),
      line_auth_failed: tr('LINE 登入沒有完成，請再試一次。','LINE sign-in was interrupted. Please try again.','LINEログインが完了しませんでした。もう一度お試しください。'),
      line_state_invalid: tr('這次登入已過期，請再試一次。','This sign-in expired. Please try again.','ログインの有効期限が切れました。もう一度お試しください。'),
      rate_limited: tr('操作太頻繁了，休息一會兒再試試。','Too many attempts. Please wait and try again.','少し時間をおいてからお試しください。'),
      storage: tr('請允許瀏覽器儲存小舖的登入資料，再試一次。','Please allow browser storage and try again.','ブラウザのストレージを有効にして再度お試しください。'),
      offline: tr('連線中斷了，請檢查網路後重試。','Connection lost. Check your network and try again.','接続が切れました。通信環境を確認して再度お試しください。')
    };
    function clearTimers() {
      clearInterval(ticker);
      clearTimeout(poll);
      resume = null;
    }
    dialog.addEventListener('close', () => { clearTimers(); lifetime.abort(); }, {once: true});
    document.addEventListener('visibilitychange', () => {
      clearTimeout(poll);
      if (!document.hidden && dialog.open && !busy) resume?.();
    }, {signal: lifetime.signal});
    // 不把小舖內的操作送到地圖的按鈕、表單或音效處理器。
    dialog.addEventListener('click', e => e.stopPropagation());
    dialog.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      const list = [...dialog.querySelectorAll('a[href], button:enabled, input, summary, [tabindex="0"]')]
        .filter(o => o.getClientRects().length && !o.closest('[inert]'));
      if (!list.length) return;
      const first = list[0], last = list[list.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === body)) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    });
    function screen(step, content, primary, secondary) {
      revision++;
      clearTimers();
      [...progress.children].forEach((o, i) => {
        if (i === step) o.setAttribute('aria-current', 'step'); else o.removeAttribute('aria-current');
        o.classList.toggle('ms-done', i < step);
      });
      body.replaceChildren(content);
      body.scrollTop = 0;
      foot.replaceChildren(...[secondary, primary].filter(Boolean));
      live.replaceChildren();
      body.setAttribute('aria-label', body.querySelector('h3')?.textContent || progress.children[step].textContent);
      body.focus({preventScroll: true});
    }
    function warn(text, retry) {
      if (retry && (!body.firstChild || retry === start)) {
        screen(0, group('ms-center', heading(tr('暫時無法開啟小舖','Unable to open the shop','お店を開けません')), note(text)), next(retryLabel, retry));
        announcement.textContent = text;
        return;
      }
      live.replaceChildren(el('span', '', text));
      if (retry) live.append(button(retryLabel, () => run(retry), 'ms-link'));
    }
    const back = (fn, text = backLabel) => button(text, () => run(fn), 'btn ghost');
    const next = (text, fn) => button(text, () => run(fn));
    // 登入留在這台裝置（localStorage），關掉瀏覽器也在，直到登出。等著在 LINE 辦會員的只留在這個分頁。
    function save(session) {
      const old = auth?.session;
      auth = session;
      if (session?.stage === 'ready') {
        try { put('auth', session, true); put('auth', null); return; } catch {}
      } else if (get('auth', true)?.session === old) put('auth', null, true);
      put('auth', session);
    }
    async function api(path, data, token = auth?.session) {
      const headers = {};
      if (path === '/shelf') headers['Accept-Language'] = window.SA.LANG;
      if (token) headers.Authorization = 'WebShop ' + token;
      if (data) headers['Content-Type'] = 'application/json';
      const controller = new AbortController();
      const cancel = () => controller.abort();
      lifetime.signal.addEventListener('abort', cancel, {once: true});
      const timeout = setTimeout(cancel, 25000);
      try {
        const r = await fetch(API + path, {method: data ? 'POST' : 'GET', headers, cache: 'no-store',
          credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error', signal: controller.signal,
          body: data ? JSON.stringify(data) : undefined});
        const result = await r.json().catch(() => ({}));
        if (!dialog.open) throw {error: 'closed'};
        if (!r.ok) throw {status: r.status, error: result.error, message: result.message};
        return result;
      } catch (e) { throw e.status || e.error ? e : {error: 'offline'}; }
      finally { clearTimeout(timeout); lifetime.signal.removeEventListener('abort', cancel); }
    }
    async function run(fn, background = false) {
      if (!dialog.open || busy) return;
      busy = true;
      dialog.setAttribute('aria-busy','true');
      live.replaceChildren();
      const trigger = background ? null : document.activeElement;
      if (trigger?.tagName === 'BUTTON' && trigger.closest('.ms-body,.ms-foot')) trigger.disabled = true;
      try { await fn(); }
      catch (e) {
        if (!dialog.open) return;
        if (e.status === 401 || e.error === 'session_ended') {
          const waited = auth?.stage === 'wait';
          save(null); login(); warn(waited ? messages.line_state_invalid : messages.session_ended);
        } else {
          const key = e.status === 429 ? 'rate_limited' : e.status === 503 ? 'shop_paused' : e.error;
          const fallback = tr('這次沒有完成，請再試一次。','Something went wrong. Please try again.','完了できませんでした。もう一度お試しください。');
          warn(messages[key] || (e.status < 500 && e.message) || fallback, e.retry || fn);
        }
      } finally {
        if (trigger?.isConnected && trigger.tagName === 'BUTTON') trigger.disabled = false;
        dialog.removeAttribute('aria-busy');
        busy = false;
      }
    }

    // 商店專用一次性授權，按鈕共用 js/line-login.js。跨分頁只留驗證用亂數，用過或過期就移除。
    const lineLogin = how => window.LineLogin({...how, otherCls: 'ms-link',
      request: async challenge => (await api('/auth/line/start', {challenge}, null)).url,
      app: {
        key: MS + 'app',
        start: challenge => api('/auth/app/start', {challenge}, null),
        claim: data => api('/auth/app/claim', data, null),
        done: result => run(() => accept(result), true)
      },
      save(proof) {
        put('verifier', proof, true);
        setTimeout(() => {
          if (get('verifier', true)?.until === proof.until) put('verifier', null, true);
        }, proof.until - Date.now());
      },
      fail(e) {
        if (!dialog.open) return;
        if (!e) return live.replaceChildren();
        warn(messages[e.status === 429 ? 'rate_limited' : e.status === 503 ? 'shop_paused' : e.error] || messages.line_auth_failed);
      }
    });
    // LINE App 自動登入會失敗（例如無痕瀏覽），再試同一種還是失敗，所以改給網頁登入。
    function loginFailed(key) {
      const auto = !['shop_paused', 'line_not_bound', 'line_cancelled'].includes(key);
      login(key === 'line_cancelled' ? {offer: true} : {web: auto});
      warn(auto && touch ? tr('LINE 這次沒有登入成功，請改用網頁登入。', 'LINE sign-in didn’t go through. Please sign in on the web.', 'LINEでログインできませんでした。ウェブからログインしてください。')
        : messages[key] || messages.line_auth_failed);
    }
    async function finish(code, verifier) {
      try { await accept(await api('/auth/line/finish', {code, verifier}, null)); }
      catch (e) {
        if (auth?.stage === 'ready') throw e;
        if (!e.status || e.status >= 500) { login(); warn(messages[e.status ? 'shop_paused' : 'offline'], () => finish(code, verifier)); }
        else { save(null); loginFailed(e.error || 'line_state_invalid'); }
      }
    }
    async function start() {
      const {enabled} = await api('/config', undefined, null);
      // 試買的人從 LINE 回來可能換了瀏覽器，那裡沒有試買記號；能不能登入仍由伺服器決定。
      try { if (sessionStorage.getItem(MS + 'return')?.startsWith('#shopcode=')) put('test', Date.now() + 3 * 86400000, true); } catch {}
      if (!enabled && !testing()) return closed();
      const proof = get('verifier', true);
      if (proof && proof.until <= Date.now()) put('verifier', null, true);
      let hash;
      try { hash = sessionStorage.getItem(MS + 'return'); sessionStorage.removeItem(MS + 'return'); }
      catch { throw {error: 'storage'}; }
      if (hash || window.shopStorageError) {
        put('verifier', null, true);
        if (hash?.startsWith('#shoperr=')) {
          const key = hash.slice(9);
          if (auth?.stage === 'ready') return shelf();
          if (auth?.stage !== 'wait') return loginFailed(key);
          join(); warn(messages[key] || messages.line_auth_failed); return;
        }
        save(null);
        if (!proof?.verifier || !(proof.until > Date.now())) {
          login({offer: true}); warn(tr('你從 LINE 回到了另一個瀏覽器。在這裡再按一次，就能登入。',
            'LINE brought you back to a different browser. Tap once more here to sign in.', '別のブラウザに戻りました。ここでもう一度押すとログインできます。')); return;
        }
        return finish(hash.slice(10), proof.verifier);
      }
      return enter();
    }
    function enter() {
      if (auth?.stage === 'ready') return shelf();
      if (auth?.stage !== 'wait') return login();
      join();
      return joined(true);
    }
    async function accept(result) {
      save({session: result.session, stage: result.stage, nickname: result.nickname});
      if (result.stage === 'ready') return shelf();
      join();
    }
    // 這個 LINE 還沒對到會員。綁定和加入都在學院的 LINE 對話裡辦，辦好後這一頁自己接下去。
    function join() {
      const url = LINE + encodeURIComponent('會員註冊');
      const qr = el('img', 'ms-qr');
      qr.src = 'assets/img/line_join_qr.svg';
      qr.alt = tr('用手機掃描，打開學院的 LINE','Scan to open the Academy’s LINE','スマホでスキャンして学院のLINEを開く');
      const steps = el('ol', 'ms-join');
      [touch ? tr('按下面的按鈕，打開學院的 LINE。','Tap the button below to open the Academy’s LINE.','下のボタンから学院のLINEを開きます。')
        : tr('用手機掃描，打開學院的 LINE。','Scan with your phone to open the Academy’s LINE.','スマホでスキャンして学院のLINEを開きます。'),
      tr('把「會員註冊」傳給小希，留下手機號碼。','Send “會員註冊” to Xiaoxi and give your phone number.','小希に「會員註冊」と送り、携帯番号を伝えます。'),
      tr('辦好後回到這裡，會自動進小舖。','Come back here when you’re done. The shop will open by itself.','終わったらここへ戻ると、自動でお店が開きます。')]
        .forEach(s => steps.append(el('li', '', s)));
      const info = group('ms-info', heading(tr('再一步，就能進小舖','One more step','あと一歩でお店です')),
        note(tr('這個 LINE 還沒有連到會員。新朋友可以直接加入，原本的會員填同一支手機號碼就會接上。',
          'This LINE account isn’t linked to a member yet. New here? You’ll join now. Already a member? Use the same phone number.',
          'このLINEはまだ会員と連携されていません。初めての方はここで入会、会員の方は登録済みの番号で連携できます。')), steps,
        el('small', '', tr('平常用學院 App 的人，也可以在 App 的會員頁按「綁定 LINE」。',
          'You can also link LINE from the member page in the Academy app.','学院アプリの会員ページにある「綁定 LINE」からも連携できます。')));
      const check = next(tr('我辦好了','I’m done','終わりました'), () => joined());
      const open = link(tr('打開學院 LINE','Open Academy LINE','学院のLINEを開く'), url, 'btn');
      const cancel = back(end, tr('換帳號','Switch','切り替え'));
      if (touch) {
        check.className = 'ms-link';
        info.append(check);
        screen(0, group('ms-details ms-joining', info), open, cancel);
      } else screen(0, group('ms-details ms-joining', qr, info), check, cancel);
      resume = () => {
        clearTimeout(poll);
        if (!dialog.open || document.hidden) return;
        poll = setTimeout(() => { if (!document.hidden && !busy) run(() => joined(true), true); else resume?.(); }, 5000);
      };
      resume();
    }
    // 憑證只能等這一個 LINE 帳號。背景查詢遇到斷線或忙碌就等下一輪，不打擾客人。
    async function joined(quiet = false) {
      let result;
      try { result = await api('/auth/status', {}); }
      catch (e) {
        if (quiet && (!e.status || e.status === 429 || e.status >= 500)) return resume?.();
        throw e;
      }
      if (result.stage !== 'ready') {
        if (!quiet) warn(tr('還沒收到，請先在學院的 LINE 完成「會員註冊」。','Not yet. Please finish signing up in the Academy’s LINE first.','まだ確認できません。先に学院のLINEで「會員註冊」を済ませてください。'));
        return resume?.();
      }
      save({session: auth.session, stage: 'ready', nickname: result.nickname});
      await shelf();
      announcement.textContent = tr('登入完成，歡迎來到小舖。','You’re signed in. Welcome.','ログインしました。お店へようこそ。');
    }
    async function end() {
      const token = auth?.session;
      save(null);
      checks = {}; put('checks', null);
      login();
      if (token) {
        const remove = async () => {
          try { await api('/auth/end', {}, token); } catch (e) { if (e.status !== 401) throw e; }
        };
        try { await remove(); } catch { warn(messages.offline, remove); }
      }
    }
    function portraitPhoto() {
      const photo = el('div','ms-photo');
      const portrait = el('img');
      portrait.alt = '';
      photo.append(portrait);
      window.SiteAssets.asset('assets/img/maid_heart.webp').then(src => { portrait.src = src; }, () => photo.remove());
      return photo;
    }
    // 小舖開關關著時的畫面。這不是錯誤，不給重試；付款回來或已登入的人走原本的流程。
    function closed() {
      try { sessionStorage.removeItem(MS + 'return'); sessionStorage.removeItem('sa.shop.preselect'); sessionStorage.removeItem('sa.shop.qty'); } catch {}
      const intro = group('ms-intro', heading(tr('小舖準備中','Opening soon','お店は準備中です')),
        note(tr('線上拍立得就快要上架了，\n再等小希一下下喔。','Online Polaroids are coming soon. Please check back a little later.','オンラインチェキはもうすぐ登場します。もう少しだけお待ちくださいね。')));
      screen(0, group('ms-welcome', portraitPhoto(), intro), button(tr('回教室','Back to the room','教室に戻る'), () => dialog.querySelector('.pn-x').click()));
      body.querySelector('p').style.whiteSpace = 'pre-line';
      progress.remove();
    }
    function login(how) {
      const photo = portraitPhoto();
      const intro = group('ms-intro', heading(tr('歡迎來到小舖','Welcome to the shop','お店へようこそ')),
        note(tr('用 LINE 登入，挑喜歡的拍立得。還不是會員，登入後也能直接加入。',
          'Sign in with LINE to pick a photo. Not a member yet? You can join right after.',
          'LINEでログインして、お気に入りのチェキを選びましょう。会員でない方も、そのまま入会できます。')),
        el('small', '', tr(`${device}會一直保持登入。`,
          'This device will keep you signed in.',
          'この端末ではログインしたままになります。')));
      const sign = lineLogin(how);
      intro.append(sign.other);
      screen(0, group('ms-welcome', photo, intro), sign.main);
      // 登入可能在另一個分頁完成；回到這裡就直接接上。
      resume = () => {
        const saved = get('auth', true);
        if (saved?.stage !== 'ready') return sign.wake();
        auth = saved; run(shelf, true);
      };
    }

    function image(item) {
      const frame = el('div','ms-art'), img = el('img');
      img.alt = ''; img.referrerPolicy = 'no-referrer';
      let src;
      if (item.locked) {
        const filename = ['','item-letter-paper-v3','item-magic-sparkle-v3','item-magic-disdain-v3','item-confession-paper-v3'][item.slot - 1];
        src = filename ? 'https://' + ART + '/' + filename + '.jpg' : 'https://science-academy-line-images.vercel.app/xiaoxi-cheki.jpg';
        frame.classList.add('ms-velvet');
      } else src = safeURL(item.image, IMAGES);
      if (src) {
        img.onerror = () => img.remove();
        img.src = src;
        frame.append(img);
      }
      return frame;
    }
    const findItem = id => pages.flatMap(p => p.items.flatMap(i => [...(i.variants || []), i])).find(i => i.id === id);
    const checking = o => o.state === 'confirming' || (o.state === 'awaiting_payment' && checks[o.orderId]);
    const states = {
      choosing: tr('挑選中','Choosing','選択中'), awaiting_payment: tr('待付款','Awaiting payment','支払い待ち'),
      confirming: tr('付款確認中','Checking payment','入金確認中'), paid: tr('付款完成','Paid','支払い完了'),
      ready: tr('已備妥','Ready','準備完了'), expired: tr('已過期','Expired','期限切れ'),
      review: tr('款項核對中','Under review','確認中')
    };
    const stateLabel = o => states[checking(o) ? 'confirming' : o.state];
    const label = o => o.name || findItem(o.item)?.name || tr('訂單','Order','ご注文');
    const readOrder = id => api('/order/' + encodeURIComponent(id));

    async function shelf() {
      const [data, recent] = await Promise.all([api('/shelf'), api('/orders')]);
      pages = data.pages;
      if (!pages?.length) throw {error: 'shop_paused'};
      // 從結帳橋接頁帶來的指定商品：貨架載好後直接打開那件商品的頁面。
      let preselect = null;
      try { preselect = sessionStorage.getItem('sa.shop.preselect'); if (preselect) sessionStorage.removeItem('sa.shop.preselect'); } catch {}
      if (preselect) {
        let q = 0;
        try { q = parseInt(sessionStorage.getItem('sa.shop.qty') || '', 10); sessionStorage.removeItem('sa.shop.qty'); } catch {}
        if (q > 0 && q <= 99) { preItem = preselect; preQty = q; }
      }
      page = Math.min(page, pages.length - 1);
      const orders = recent.orders || [];
      const render = () => {
        const name = /^(?:LINE )?會員$/.test(auth.nickname || '會員') ? '' : auth.nickname;
        const box = group('ms-shelf', name && el('p', 'ms-hello', tr(name + '，歡迎回來', 'Welcome, ' + name, name + 'さん、ようこそ')));
        const pending = orders.filter(o => ['choosing','awaiting_payment','confirming','review'].includes(o.state));
        if (pending.length) {
          const list = group('ms-orders', heading(tr('未完成的訂單','Orders in progress','手続き中の注文')));
          pending.forEach(o => {
            const b = button(label(o), () => run(async () => {
              const current = await readOrder(o.orderId);
              if (checking(current) || !['choosing','awaiting_payment'].includes(current.state)) return status(current);
              return openItem(current.item, current.orderId);
            }), 'ms-order');
            b.append(el('b', '', stateLabel(o) + ' →'));
            list.append(b);
          });
          box.append(list);
        }
        const grid = group('ms-grid');
        pages[page].items.forEach(item => {
          const b = button('', () => {
            if (busy) return;
            if (item.locked) {
              warn(tr('這一格還蓋著天鵝絨呢，裡面是什麼，先賣個關子。','This one is still under velvet. What’s inside? That’s a secret for now.',
                'ここはまだベルベットに包まれています。中身はもう少しだけ秘密です。')); return;
            }
            details(item);
          }, 'ms-card');
          b.append(image(item), el('strong', '', item.locked ? '???' : item.name));
          if (!item.locked) b.append(el('span','',item.paused ? tr('暫停販售','Unavailable','販売休止中') : money(item.price)));
          grid.append(b);
        });
        box.append(grid);
        const history = orders.filter(o => !pending.includes(o));
        if (history.length) {
          const list = el('details', 'ms-orders');
          list.append(el('summary','',tr('最近的訂單','Recent orders','最近の注文')));
          history.forEach(o => {
            const b = button(label(o), () => run(async () => status(await readOrder(o.orderId))), 'ms-order');
            b.append(el('b','', stateLabel(o) + ' →'));
            list.append(b);
          });
          box.append(list);
        }
        const flip = pages.length > 1 ? next(page ? tr('上一頁','Previous page','前のページ') : tr('下一頁','Next page','次のページ'),
          () => { page = page ? 0 : 1; render(); }) : null;
        screen(1, box, flip, back(end, tr('登出' + device,'Sign out of this device','この端末からログアウト')));
      };
      render();
      if (preselect) {
        const variant = findItem(preselect);
        const parent = pages.flatMap(p => p.items).find(i => i.id === preselect || (i.variants || []).some(v => v.id === preselect));
        if (parent && variant && !variant.locked && !variant.paused) details(parent, variant);
      }
    }
    const delivery = item => item.id === 'online-cheki' ? tr('用 LINE 傳給你','Delivered via LINE','LINEでお届け')
      : item.id === 'online-print-cheki' ? tr('來學院領取','Pick up at the Academy','学院で受け取り') : window.SA.T(item.intro);
    function details(item, previous) {
      let selected = previous || item.variants?.find(v => !v.paused) || item;
      const desc = group('ms-info'), faq = group('ms-faq');
      const open = next(tr('挑選女僕','Choose a maid','メイドを選ぶ'), () => openItem(selected.id));
      const choices = (item.variants || []).map(v => {
        const kind = v.id === 'online-print-cheki' ? tr('實體拍立得','Print','実物チェキ') : tr('數位拍立得','Digital','デジタルチェキ');
        const option = button(kind, () => { selected = v; update(); }, 'ms-choice');
        option.append(el('small','',delivery(v)));
        option.disabled = !!v.paused;
        return option;
      });
      function update() {
        choices.forEach((b, i) => b.setAttribute('aria-pressed', item.variants[i].id === selected.id));
        desc.replaceChildren(heading(selected.name), el('strong','ms-amount',money(selected.price)), note(window.SA.T(selected.intro)));
        if (choices.length) desc.append(group('ms-choices', ...choices));
        open.disabled = !!selected.paused;
        if (open.disabled) open.textContent = tr('暫停販售','Unavailable','販売休止中');
        faq.replaceChildren();
        for (const q of selected.faq || []) {
          const a = el('details');
          a.append(el('summary','',window.SA.T(q.label)), note(window.SA.T(q.answer)));
          faq.append(a);
        }
      }
      update();
      screen(1, group('',group('ms-details', image(item), desc), faq), open, back(shelf));
    }
    function openItem(item, existing) {
      const request = {item, requestId: random()};
      const send = async () => {
        try {
          const result = await api('/open', request);
          if (existing && result.orderId && result.orderId !== existing) return status(await readOrder(existing));
          dispatch(result);
        } catch (e) { throw {...e, retry: send}; }
      };
      return send();
    }
    function dispatch(o) {
      if (o.step === 'message') {
        const msg = tr(o.message, 'This selection is unavailable. Please check the shelf again.', '現在この商品は選べません。売り場をご確認ください。');
        return screen(1, group('ms-center',heading(msg)), back(shelf, shelfLabel));
      }
      if (checking(o) || o.step === 'status' || ['paid','ready','review','expired'].includes(o.state)) return status(o);
      if (o.step === 'jkopay') {
        return screen(4, group('ms-center',heading(tr('這張訂單選了街口支付，請回學院的 LINE 完成付款',
          'You chose JKOPay for this order. Please finish payment in the Academy’s LINE chat.',
          'この注文は街口支付を選択済みです。学院のLINEでお支払いください。'))), back(shelf,shelfLabel));
      }
      if (o.step === 'payment' || o.payUrl) return payment(o);
      if (o.step === 'paymethod') return confirm(o, {key: o.maidKey, name: o.maid}, o.qty, true);
      if (o.step === 'maid' || o.step === 'qty' || o.maids) {
        if (preQty && o.item === preItem) { const q = Math.min(preQty, o.maxQty || preQty); preQty = 0; return choose(o, undefined, q); }
        return choose(o);
      }
      throw {error: 'shop_paused'};
    }
    function choose(o, previous, qty = 1) {
      const locked = o.step === 'qty';
      const names = locked ? [{key: o.maidKey, name: o.maid}] : o.maids;
      const product = findItem(o.item);
      const title = group('ms-line', heading(label(o)), el('strong','ms-amount', money(o.price)));
      if (!names?.length) {
        const msg = tr('現在沒有可以選的女僕，晚點再來看看吧。','No maids are available right now. Please try again later.','今は選べるメイドがいません。少しお待ちください。');
        return screen(2, group('ms-center',title,note(msg)), back(shelf,shelfLabel));
      }
      const box = group('', title, note(tr('挑選一位女僕，付款後不能換人。','Choose a maid. You cannot change your choice after payment.','担当メイドをお選びください。お支払い後は変更できません。')));
      let chosen = locked ? names[0] : previous;
      const advance = next(review, () => confirm(o, chosen, qty));
      const buttons = names.map(m => {
        const b = button(m.name, () => { chosen = m; update(); }, 'ms-choice');
        if (locked) b.disabled = true;
        return b;
      });
      const number = el('output'), total = el('strong', 'ms-amount');
      const change = (sign, label, n) => {
        const b = button(sign, () => { qty += n; update(); }, 'ms-choice');
        b.setAttribute('aria-label', label);
        return b;
      };
      const less = change('−',tr('減少張數','Remove a photo','1枚減らす'),-1);
      const more = change('＋',tr('增加張數','Add a photo','1枚増やす'),1);
      function update() {
        buttons.forEach((b, i) => b.setAttribute('aria-pressed', names[i].key === chosen?.key));
        advance.disabled = !chosen;
        number.textContent = String(qty);
        less.disabled = qty <= 1;
        more.disabled = qty >= o.maxQty;
        total.textContent = money(qty * o.price);
      }
      box.append(group('ms-choices', ...buttons));
      if (o.maxQty > 1) box.append(group('ms-line',
        el('b','',tr('張數','Photos','枚数') + ' · 1–' + o.maxQty), group('ms-qty', less, number, more)));
      box.append(group('ms-line ms-total', el('b','',tr('小計','Subtotal','小計')), total));
      update();
      screen(2, box, advance, locked || !product ? back(shelf, shelfLabel) : back(() => {
        const parent = pages[0].items.find(i => i.variants?.some(v => v.id === product.id));
        details(parent || product, product);
      }));
    }
    const quantity = qty => tr(qty + ' 張',qty + (qty === 1 ? ' photo' : ' photos'),qty + '枚');
    const summary = (o, maid = o.maid, qty = o.qty) =>
      [label(o), maid, (o.item === 'online-cheki' || o.item === 'online-print-cheki') && quantity(qty)].filter(Boolean).join(' · ');
    function confirm(o, maid, qty, locked = false) {
      const item = findItem(o.item);
      const box = group('ms-details', item && image(item),
        group('ms-info', heading(label(o)), note(tr('女僕','Maid','メイド') + ' · ' + maid.name),
          o.maxQty > 1 && note(quantity(qty)), item && note(delivery(item)),
          group('ms-line ms-total', el('b','',tr('總額','Total','合計')), el('strong','ms-amount',money(o.price * qty)))));
      const request = {requestId: random(), orderId: o.orderId, maidKey: maid.key, qty};
      const checkout = async () => {
        screen(3, group('ms-center', heading(tr('正在確認訂單…','Checking your order…','注文を確認中…'))));
        dispatch(await api('/checkout', request));
      };
      screen(3, box, next(tr('前往付款','Continue to payment','お支払いへ'), checkout),
        locked ? back(shelf,shelfLabel) : back(() => choose(o, maid, qty)));
    }
    function reference(id) {
      const code = el('code','',id);
      const copy = button(tr('複製訂單代碼','Copy order code','注文番号をコピー'), async () => {
        try {
          await navigator.clipboard.writeText(id);
          live.textContent = tr('已複製訂單代碼。','Copied.','コピーしました。');
        } catch {
          const range = document.createRange();
          range.selectNodeContents(code);
          const selection = window.getSelection();
          selection.removeAllRanges(); selection.addRange(range);
          warn(tr('請手動複製訂單代碼。','Please copy the code manually.','注文番号を手動でコピーしてください。'));
        }
      }, 'ms-link');
      return group('ms-ref', code, copy);
    }
    function payment(o) {
      const payUrl = safeURL(o.payUrl);
      if (!payUrl || !/^data:image\/svg\+xml(?:;base64|;charset=utf-8)?,/i.test(o.qr)) throw {error: 'shop_paused'};
      const qr = el('img','ms-qr');
      qr.src = o.qr; qr.alt = tr('用 LINE Pay 掃描付款','Scan to pay with LINE Pay','LINE Payでスキャンして支払う');
      const timer = el('strong','ms-timer');
      const title = heading('LINE Pay ' + money(o.amount));
      const info = group('ms-info', title, note(summary(o)), timer,
        note(tr('輸入的金額要和這裡一樣，只付一次喔。記得附上訂單代碼。','Enter this exact amount and include the order code. Pay only once.',
          '表示金額と同じ額を入力し、注文番号を添えてください。支払いは一度だけです。')), reference(o.orderId));
      const paid = back(() => {
        // 客人只切換到查詢畫面。重新打開同一分頁的同一筆訂單也不再次提示付款。
        checks[o.orderId] = Date.now();
        put('checks', checks);
        status(o);
        return refresh(o);
      }, tr('我已經付款了','I’ve paid','支払いました'));
      const pay = link(tr('打開 LINE Pay 付款','Open LINE Pay','LINE Payを開く'), payUrl, 'btn');
      screen(4, group('ms-pay', qr, info), pay, paid);
      const tick = () => {
        const left = Math.ceil((o.expiresAt - Date.now()) / 1000);
        if (left <= 0) {
          status({...o,state:'expired'});
          run(() => refresh(o));
        } else timer.textContent = tr('付款剩餘時間','Time remaining','残り時間') + ' ' + clock(left);
      };
      ticker = setInterval(tick, 1000); tick();
    }
    async function refresh(o, auto = false) {
      clearTimeout(poll);
      const current = revision;
      const fresh = await readOrder(o.orderId);
      if (revision !== current) return;
      if (auto && checking(fresh)) resume?.();
      else status(fresh);
    }
    function status(o) {
      const pending = checking(o);
      const state = pending ? 'confirming' : o.state;
      const text = {
        confirming: tr('小希會在營業時間核對，通常要一會兒；確認後用 LINE 通知你。請不要重複付款。','Xiaoxi checks payments during business hours. It may take a while. You’ll receive a LINE message once confirmed. Please don’t pay again.',
          '営業時間内に小希が確認します。少しお時間をいただきます。確認後はLINEでお知らせします。重複してお支払いにならないでください。'),
        expired: expiredLabel,
        paid: tr('付款已完成，請到學院的 LINE 查看進度。','Payment complete. Check the Academy’s LINE for updates.','お支払いが完了しました。進捗は学院のLINEでご確認ください。'),
        ready: tr('下次來學院時，請出示會員條碼領取。','Show your membership barcode on your next visit to collect it.','次回ご来店時に会員バーコードを提示してお受け取りください。'),
        review: tr('請把付款紀錄傳到學院的 LINE，先別再付一次喔。','Please send proof of payment to the Academy’s LINE. Do not pay again.','学院のLINEにお支払い記録をお送りください。再度のお支払いは不要です。'),
        choosing: tr('請回貨架接續這張訂單。','Resume this order from the shelf.','売り場からこの注文を続けてください。'),
        awaiting_payment: tr('請先核對付款狀態，別重複付款喔。','Check your payment before continuing. Do not pay twice.','重複しないよう、お支払い状況をご確認ください。')
      };
      const box = group('ms-center', heading(stateLabel(o)), el('strong','ms-amount',money(o.amount)),
        note(summary(o)),note(text[state]), reference(o.orderId));
      screen(4, box, next(tr('重新查詢','Refresh','再確認'), () => refresh(o)), back(shelf,shelfLabel));
      announcement.textContent = stateLabel(o);
      if (!pending) return;
      if (!checks[o.orderId]) { checks[o.orderId] = Date.now(); put('checks', checks); }
      const until = checks[o.orderId] + 600000;
      resume = () => {
        if (!dialog.open || document.hidden) return;
        if (Date.now() >= until) {
          live.textContent = tr('請按「重新查詢」查看最新狀態。','Select Refresh to check again.','「再確認」で最新状況をご確認ください。');
          return;
        }
        poll = setTimeout(() => {
          if (Date.now() >= until) return resume?.();
          if (!document.hidden && !busy) run(() => refresh(o, true), true);
        }, Math.min(15000, until - Date.now()));
      };
      resume();
    }
    run(start);
  };
})();

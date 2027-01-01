// 社團教室桌上的畫盤：線上訂餐。桌號、價格、能不能點都由伺服器決定，這裡只負責把畫面呈現出來。
// 登入和社團教室小舖共用，留在這台裝置，登入過就不用再登入。每次看菜單、送出訂單都由伺服器重查座位。
(() => {
  'use strict';
  const API = 'https://yumeverse-api.yume-verse-studio.workers.dev';
  const JOIN = 'https://line.me/R/oaMessage/%40sci-maid/?' + encodeURIComponent('會員註冊');
  const AUTH = 'sa.shop.auth', PROOF = 'sa.meal.verifier', RETURN = 'sa.meal.return';
  // 開放前的試用：帶 ?mealtest=1 進來的瀏覽器才顯示登入，能不能點由伺服器的會員名單決定。
  const TEST = 'sa.meal.test';
  try { if (/[?&]mealtest=1(?:&|$)/.test(location.search)) localStorage.setItem(TEST, String(Date.now() + 3 * 86400000)); } catch {}
  const testing = () => { try { return Number(localStorage.getItem(TEST)) > Date.now(); } catch { return false; } };
  const MAX = 9, POLL = 20000, POLL_FOR = 3600000;
  const tr = (zh, en, ja) => window.SA.T({zh, en, ja});
  const money = n => 'NT$' + Number(n).toLocaleString('en-US');
  const base64url = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const random = () => base64url(crypto.getRandomValues(new Uint8Array(32)));
  const time = ms => new Intl.DateTimeFormat('en-GB', {timeZone: 'Asia/Taipei', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'}).format(ms);
  const get = (store, key) => { try { return JSON.parse(store.getItem(key)); } catch { return null; } };
  const put = (store, key, value) => {
    try { if (value == null) store.removeItem(key); else store.setItem(key, JSON.stringify(value)); }
    catch { throw {error: 'storage'}; }
  };
  const el = (tag, cls = '', text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  const group = (cls, ...kids) => { const box = el('div', cls); box.append(...kids.filter(Boolean)); return box; };
  const button = (label, click, cls = 'btn') => { const b = el('button', cls, label); b.type = 'button'; b.onclick = click; return b; };

  window.CanteenOrder = (dialog, {menu, browse}) => {
    const body = el('div', 'co-body'), foot = el('div', 'co-foot'), live = el('div', 'co-live');
    const chip = el('span', 'co-seat');
    body.tabIndex = -1;
    live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite');
    dialog.querySelector('h2').after(chip);
    dialog.querySelector('p[role=status]').replaceWith(body, live, foot);
    const lifetime = new AbortController();
    const touch = matchMedia('(pointer: coarse)').matches;
    let auth = get(localStorage, AUTH) || get(sessionStorage, AUTH), hours = [], items = [], orders = [], seat, tab = 'main', note = '', request;
    let busy = false, poll, since = 0, resume;
    const cart = new Map();
    // 名稱、說明的英日文沿用食堂菜單，價格一律用伺服器給的。
    const page = new Map(menu.tabs.flatMap(t => t.items.map(i => [i.img, i])));
    const artName = a => /^[A-Za-z0-9_-]+$/.test(a || '') ? a : '';
    const dish = i => { const a = artName(i.art); return a ? page.get('assets/img/' + a + '.webp') : null; };
    const nameOf = i => { const d = dish(items.find(x => x.code === i.code) || i); return d ? window.SA.T(d.name) : i.name; };
    const tabName = key => window.SA.T(menu.tabs.find(t => t.key === key).label);
    const count = () => [...cart.values()].reduce((a, b) => a + b, 0);
    const total = () => items.reduce((sum, i) => sum + i.price * (cart.get(i.code) || 0), 0);
    const hoursText = () => hours.map(h => h.join('–')).join(tr('、', ' and ', '、'));

    const text = {
      paused: tr('線上訂餐現在休息中，想吃什麼請直接跟身邊的女僕說。', 'Online ordering is taking a break. Please tell a maid nearby what you’d like.', 'オンライン注文はお休み中です。お近くのメイドにお申し付けください。'),
      session_ended: tr('這台裝置已經登出了，請再用 LINE 登入一次。', 'You’re signed out on this device. Please sign in with LINE again.', 'この端末はログアウトされています。もう一度LINEでログインしてください。'),
      line_cancelled: tr('你取消了 LINE 登入，想點餐時再按一次就好。', 'LINE sign-in was cancelled. Try again when you’re ready to order.', 'LINEログインがキャンセルされました。ご注文の際にもう一度どうぞ。'),
      line_not_bound: tr('這個 LINE 的會員資料需要核對，請找身邊的女僕幫忙。', 'We need to check the member linked to this LINE account. Please ask a maid for help.', 'このLINEの会員情報に確認が必要です。お近くのメイドにお声がけください。'),
      line_auth_failed: tr('LINE 登入沒有完成，請再試一次。', 'LINE sign-in wasn’t completed. Please try again.', 'LINEログインが完了しませんでした。もう一度お試しください。'),
      line_state_invalid: tr('這次登入已經過期，請再試一次。', 'This sign-in expired. Please try again.', 'ログインの有効期限が切れました。もう一度お試しください。'),
      other_browser: tr('你從 LINE 回到了另一個瀏覽器。在這裡再按一次，就能登入。', 'LINE brought you back to a different browser. Tap once more here to sign in.', '別のブラウザに戻りました。ここでもう一度押すとログインできます。'),
      not_joined: tr('還沒查到會員資料。在 LINE 辦好後，再按一次就好。', 'I can’t find your membership yet. Finish on LINE, then try again.', 'まだ会員情報が見つかりません。LINEでのお手続き後に、もう一度押してください。'),
      storage: tr('瀏覽器擋住了登入資料。請關閉無痕模式，或允許這個網站儲存資料後再試。', 'Your browser is blocking sign-in data. Leave private mode or allow storage, then try again.', 'ブラウザがログイン情報を保存できません。プライベートモードを解除してお試しください。'),
      rate_limited: tr('查得有點快，請等一下再按。', 'That was a bit fast. Please wait a moment.', '少し間をおいてからお試しください。'),
      menu_changed: tr('價格剛剛更新了，請再看一次金額。', 'Prices were just updated. Please check the total again.', '価格が更新されました。合計をもう一度ご確認ください。'),
      seat_changed: tr('你的座位剛剛換了，請確認新的桌號。', 'Your table just changed. Please check the new table number.', 'お席が変わりました。新しい席番号をご確認ください。'),
      too_many_orders: tr('你已經在線上點了好幾次，接下來請身邊的女僕幫你點。', 'You’ve placed several online orders. Please ask a maid for anything else.', 'オンライン注文の回数が上限に達しました。続きはメイドにお申し付けください。'),
      offline: tr('連線中斷了，請檢查網路後再試。', 'Connection lost. Check your network and try again.', '接続が切れました。通信環境をご確認ください。')
    };

    const stop = () => { clearTimeout(poll); resume = null; };
    const wake = () => resume?.();
    document.addEventListener('visibilitychange', wake);
    dialog.addEventListener('close', () => { stop(); lifetime.abort(); document.removeEventListener('visibilitychange', wake); }, {once: true});
    // 不把訂餐視窗裡的操作送到地圖的按鈕或音效處理器。
    dialog.addEventListener('click', e => e.stopPropagation());

    function screen(content, ...actions) {
      stop();
      body.replaceChildren(content);
      body.scrollTop = 0;
      foot.replaceChildren(...actions.filter(Boolean));
      live.replaceChildren();
      chip.replaceChildren(...(seat ? [auth?.nickname && el('span', '', auth.nickname), el('b', '', tr(seat.id + ' 桌', 'Table ' + seat.id, seat.id + '席'))].filter(Boolean) : []));
      body.focus({preventScroll: true});
    }
    const warn = message => live.replaceChildren(el('span', '', message));
    const next = (label, fn) => button(label, () => run(fn));
    const back = (label, fn) => button(label, () => run(fn), 'btn ghost');
    const browseMenu = () => button(tr('先看菜單', 'See the menu', 'メニューを見る'), browse, 'btn ghost');

    async function api(path, data, token = auth?.session) {
      const headers = {};
      if (token) headers.Authorization = 'WebShop ' + token;
      if (data) headers['Content-Type'] = 'application/json';
      const controller = new AbortController(), cancel = () => controller.abort();
      lifetime.signal.addEventListener('abort', cancel, {once: true});
      const timer = setTimeout(cancel, 25000);
      try {
        const r = await fetch(API + path, {method: data ? 'POST' : 'GET', headers, cache: 'no-store', credentials: 'omit',
          referrerPolicy: 'no-referrer', redirect: 'error', signal: controller.signal, body: data ? JSON.stringify(data) : undefined});
        const result = await r.json().catch(() => ({}));
        if (!r.ok) throw {...result, status: r.status};
        return result;
      } catch (e) { throw e.status || e.error ? e : {error: 'offline'}; }
      finally { clearTimeout(timer); lifetime.signal.removeEventListener('abort', cancel); }
    }
    async function run(fn) {
      if (!dialog.open || busy) return;
      busy = true;
      dialog.setAttribute('aria-busy', 'true');
      live.replaceChildren();
      try { await fn(); }
      catch (e) { if (dialog.open) problem(e, fn); }
      finally { busy = false; dialog.removeAttribute('aria-busy'); }
    }
    function problem(e, retry) {
      if (e.status === 401) { const waited = auth?.stage === 'wait'; save(null); login(); return warn(waited ? text.line_state_invalid : text.session_ended); }
      if (e.error === 'not_seated') return away();
      if (e.error === 'outside_hours') { hours = e.hours || hours; return closed(); }
      if (e.status === 503) return rest(retry);
      const message = text[e.error] || text.offline;
      if (body.firstChild) return warn(message);
      screen(group('co-center', el('h3', '', tr('暫時打不開', 'Can’t open right now', '開けませんでした')), el('p', '', message)), browseMenu(), next(tr('再試一次', 'Try again', '再試行'), retry));
    }
    // 登入留在這台裝置，直到登出。等著在 LINE 辦會員的只留在這個分頁。跟小舖存在同一格，寫法要一致。
    function save(value) {
      const old = auth?.session;
      auth = value;
      if (value?.stage === 'ready') {
        try { put(localStorage, AUTH, value); put(sessionStorage, AUTH, null); return; } catch {}
      } else if (get(localStorage, AUTH)?.session === old) put(localStorage, AUTH, null);
      put(sessionStorage, AUTH, value);
    }

    // 休息、非點餐時間：不用登入就先說清楚。
    const rest = retry => screen(group('co-center', el('h3', '', tr('線上訂餐休息中', 'Online ordering is paused', 'オンライン注文はお休み中です')), el('p', '', text.paused)),
      browseMenu(), next(tr('再試一次', 'Try again', '再試行'), retry || start));
    const closed = () => screen(group('co-center', el('h3', '', tr('現在不是點餐時間', 'Ordering is closed right now', 'ただいま注文時間外です')),
      el('p', 'co-hours', hoursText()),
      el('p', '', tr('便當店在這兩段時間收單。肚子餓的話，先跟身邊的女僕說一聲。', 'The bento shop takes orders during these hours. If you’re hungry now, let a maid know.', 'お弁当屋さんの受付時間です。お腹が空いたら、お近くのメイドにお声がけください。'))),
      browseMenu(), auth?.stage === 'ready' && back(tr('我的訂單', 'My orders', '注文履歴'), progress));

    // 按鈕共用 js/line-login.js：是真正的連結，手機才會直接打開 LINE App。
    const lineLogin = how => window.LineLogin({...how, otherCls: 'co-link',
      request: async challenge => (await api('/web-shop/auth/line/start', {challenge, room: 'meal'}, null)).url,
      app: {
        key: 'sa.meal.app',
        start: challenge => api('/web-shop/auth/app/start', {challenge, room: 'meal'}, null),
        claim: data => api('/web-shop/auth/app/claim', data, null),
        done: r => run(async () => {
          save({session: r.session, stage: r.stage, nickname: r.nickname});
          await enter((await api('/web-canteen/config', undefined, null)).open);
        }, true)
      },
      save(proof) {
        put(localStorage, PROOF, proof);
        setTimeout(() => { if (get(localStorage, PROOF)?.until === proof.until) put(localStorage, PROOF, null); }, proof.until - Date.now());
      },
      fail(e) {
        if (!dialog.open) return;
        if (!e) return live.replaceChildren();
        warn(e.status === 503 ? text.paused : text[e.status === 429 ? 'rate_limited' : e.error] || text.line_auth_failed);
      }
    });
    // 用 App 沒登入成功時，再試同一種多半還是失敗，所以改給網頁登入。
    function loginFailed(key) {
      const auto = !['line_not_bound', 'line_cancelled', 'shop_paused'].includes(key);
      login(key === 'line_cancelled' ? {offer: true} : {web: auto});
      warn(auto && touch ? tr('LINE 這次沒有登入成功，請改用網頁登入。', 'LINE sign-in didn’t go through. Please sign in on the web.', 'LINEでログインできませんでした。ウェブからログインしてください。')
        : text[key] || (key === 'shop_paused' ? text.paused : text.line_auth_failed));
    }
    async function finish(code, verifier) {
      let r;
      try { r = await api('/web-shop/auth/line/finish', {code, verifier}, null); }
      catch (e) {
        if (e.status === 503) throw e;
        if (!e.status || e.status >= 500) return screen(group('co-center', el('h3', '', tr('連線斷了一下', 'Connection hiccup', '接続が途切れました')), el('p', '', text.offline)),
          browseMenu(), next(tr('再試一次', 'Try again', '再試行'), () => finish(code, verifier)));
        save(null);
        return loginFailed(e.error || 'line_state_invalid');
      }
      save({session: r.session, stage: r.stage, nickname: r.nickname});
      return enter((await api('/web-canteen/config', undefined, null)).open);
    }
    async function start() {
      const config = await api('/web-canteen/config', undefined, null);
      hours = config.hours || [];
      const proof = get(localStorage, PROOF);
      let hash = null;
      try { hash = sessionStorage.getItem(RETURN); sessionStorage.removeItem(RETURN); } catch { throw {error: 'storage'}; }
      // 試用的人從 LINE 回來可能換了瀏覽器，那裡沒有試用記號；能不能點仍由伺服器決定。
      if (hash?.startsWith('#mealcode=')) try { localStorage.setItem(TEST, String(Date.now() + 3 * 86400000)); } catch {}
      if (!config.enabled && !testing()) return rest();
      if (hash || window.mealStorageError) {
        window.mealStorageError = false;
        put(localStorage, PROOF, null);
        if (hash?.startsWith('#mealerr=')) {
          const key = hash.slice(9);
          if (auth?.stage === 'ready') return enter(config.open);
          if (auth?.stage !== 'wait') return loginFailed(key);
          join();
          return warn(text[key] || text.line_auth_failed);
        }
        if (!hash) { login(); return warn(text.storage); }
        if (!proof?.verifier || !(proof.until > Date.now())) {
          if (auth?.stage === 'ready') return enter(config.open);
          login({offer: true});
          return warn(text.other_browser);
        }
        return finish(hash.slice(10), proof.verifier);
      }
      return enter(config.open);
    }
    function enter(open) {
      if (auth?.stage === 'wait') { join(); return joined(true); }
      if (!open) return closed();
      return auth?.stage === 'ready' ? choose(true) : login();
    }
    // 這個 LINE 還沒對到會員。加入和綁定都在學院的 LINE 對話裡辦，辦好後這一頁自己接下去。
    function join() {
      seat = null;
      const steps = el('ol', 'co-join');
      for (const s of [touch ? tr('按下面的按鈕，打開學院的 LINE。', 'Tap the button below to open the Academy’s LINE.', '下のボタンから学院のLINEを開きます。')
        : tr('用手機掃描，打開學院的 LINE。', 'Scan with your phone to open the Academy’s LINE.', 'スマホでスキャンして学院のLINEを開きます。'),
      tr('把「會員註冊」傳給小希，留下手機號碼。', 'Send “會員註冊” to Xiaoxi and give your phone number.', '小希に「會員註冊」と送り、携帯番号を伝えます。'),
      tr('辦好後回到這裡，會自動接著點餐。', 'Come back here when you’re done. Ordering will continue by itself.', '終わったらここへ戻ると、自動で注文に進みます。')]) steps.append(el('li', '', s));
      const qr = el('img', 'co-qr');
      qr.src = 'assets/img/line_join_qr.svg';
      qr.alt = tr('用手機掃描，打開學院的 LINE', 'Scan to open the Academy’s LINE', 'スマホでスキャンして学院のLINEを開く');
      const open = el('a', 'btn', tr('打開學院 LINE ↗', 'Open Academy LINE ↗', '学院のLINEを開く ↗'));
      Object.assign(open, {href: JOIN, target: '_blank', rel: 'noopener noreferrer'});
      const check = button(tr('我辦好了', 'I’m done', '終わりました'), () => run(() => joined()), touch ? 'co-link' : 'btn');
      screen(group('co-center co-joining', el('h3', '', tr('再一步，就能點餐', 'One more step', 'あと一歩でご注文です')),
        el('p', '', tr('這個 LINE 還沒有連到會員。新朋友可以直接加入，原本的會員填同一支手機號碼就會接上。', 'This LINE account isn’t linked to a member yet. New here? You’ll join now. Already a member? Use the same phone number.', 'このLINEはまだ会員と連携されていません。初めての方はここで入会、会員の方は登録済みの番号で連携できます。')),
        touch ? null : qr, steps, touch ? check : null,
        el('p', 'co-small', tr('趕時間的話，請身邊的女僕幫你點就好。', 'In a hurry? A maid can order for you.', 'お急ぎの方は、メイドがご注文を承ります。'))),
        back(tr('換帳號', 'Switch account', 'アカウントを切り替える'), leave), touch ? open : check);
      resume = () => {
        clearTimeout(poll);
        if (!dialog.open || document.hidden) return;
        poll = setTimeout(() => { if (busy) resume?.(); else run(() => joined(true)); }, 5000);
      };
      resume();
    }
    async function joined(quiet) {
      let r;
      try { r = await api('/web-shop/auth/status', {}); }
      catch (e) { if (quiet && e.status !== 401 && e.status !== 403) return resume?.(); throw e; }
      if (r.stage !== 'ready') { resume?.(); return quiet || warn(text.not_joined); }
      save({...auth, stage: 'ready', nickname: r.nickname});
      const config = await api('/web-canteen/config', undefined, null);
      hours = config.hours || hours;
      return enter(config.open);
    }
    function login(how) {
      seat = null;
      const sign = lineLogin(how);
      screen(group('co-center', el('h3', '', tr('先讓我認得你', 'Let me see who you are', 'まずはお名前を教えてください')),
        el('p', '', tr('用 LINE 登入後，我會看看女僕幫你安排的是哪一桌，餐點就會送到那裡。', 'Sign in with LINE and I’ll find the table a maid has set up for you. Your food goes straight there.', 'LINEでログインすると、メイドがご用意したお席を確認して、そちらへお食事をお届けします。')),
        el('p', '', tr('還沒有會員也沒關係，登入後可以直接加入。', 'Not a member yet? You can join right after signing in.', 'まだ会員でない方も、ログイン後にそのままご入会いただけます。')),
        el('p', 'co-small', tr('沒有用 LINE 也沒關係，請身邊的女僕幫你點就好。', 'No LINE? A maid can order for you.', 'LINEをお使いでない方は、メイドがご注文を承ります。')), sign.other),
        browseMenu(), sign.main);
      // 登入可能在另一個分頁完成；回到這裡就直接接上。
      resume = () => {
        if (!dialog.open || document.hidden) return;
        const saved = get(localStorage, AUTH);
        if (saved?.stage !== 'ready') return sign.wake();
        auth = saved; run(start);
      };
    }
    async function leave() {
      const token = auth?.session;
      cart.clear(); note = ''; save(null); login();
      if (token) await api('/web-shop/auth/end', {}, token).catch(() => {});
    }
    // 沒查到座位：三種情況一次說清楚，不透露別桌或別人的資料。
    function away() {
      seat = null;
      const row = (title, line) => { const li = el('li'); li.append(el('b', '', title), el('span', '', line)); return li; };
      const list = el('ul', 'co-away');
      list.append(
        row(tr('已經入座了', 'Already seated', 'ご着席の方'), tr('請身邊的女僕幫你把會員綁到這一桌，再按「再查一次」。', 'Ask a maid to link your membership to the table, then check again.', 'メイドにお席と会員の連携を頼んでから、「もう一度確認」を押してください。')),
        row(tr('和朋友同桌', 'Sharing a table', 'お連れ様とご一緒の方'), tr('一桌由綁定的那位來點。請他幫你一起點，或直接跟女僕說。', 'The member linked to the table orders for everyone. Ask them, or tell a maid.', 'お席に連携した方がまとめてご注文ください。メイドに直接お申し付けいただいても大丈夫です。')),
        row(tr('還沒到學院', 'Not here yet', 'まだご来店前の方'), tr('入座以後再來點，我在這裡等你。', 'Come back once you’re seated. I’ll be waiting right here.', 'ご着席のあとにどうぞ。ここでお待ちしています。')));
      screen(group('', el('h3', '', tr('還沒查到你的座位呢', 'I can’t find your table yet', 'お席がまだ見つかりません')), list),
        back(tr('換帳號', 'Switch account', 'アカウントを切り替える'), leave),
        next(tr('再查一次', 'Check again', 'もう一度確認'), () => choose(true)));
    }

    async function load() {
      const r = await api('/web-canteen/menu');
      seat = r.seat; items = r.items; orders = r.orders; hours = r.hours || hours;
      for (const code of cart.keys()) if (!items.some(i => i.code === code)) cart.delete(code);
      return r.open;
    }
    async function choose(fresh) {
      if (fresh && !await load()) return closed();
      const sum = el('b'), qty = el('span'), go = next(tr('看訂單', 'Review', '注文を確認'), review);
      const refresh = () => {
        qty.textContent = tr('已選 ' + count() + ' 份', count() + ' selected', count() + '点');
        sum.textContent = money(total());
        go.disabled = !count();
      };
      const list = el('div', 'rp'), tabs = el('div', 'lp');
      tabs.setAttribute('role', 'tablist');
      const draw = () => {
        tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', b.dataset.key === tab));
        list.replaceChildren(...items.filter(i => i.group === tab).map(i => row(i, refresh)));
        body.scrollTop = 0;
      };
      for (const key of ['main', 'drink']) {
        const b = button(tabName(key), () => { tab = key; draw(); }, '');
        b.dataset.key = key; b.setAttribute('role', 'tab');
        tabs.append(b);
      }
      const active = orders.filter(o => o.state !== 'failed').length, failed = orders.some(o => o.state === 'failed');
      const sent = orders.length ? button(failed ? tr('有一張訂單沒有訂成功，點這裡看 →', 'One order didn’t go through. See details →', 'ご注文できなかったものがあります →')
        : tr('已經送出 ' + active + ' 張訂單，看進度 →', active + (active === 1 ? ' order' : ' orders') + ' sent. See progress →', 'ご注文 ' + active + ' 件の状況を見る →'), () => run(progress), 'co-sent' + (failed ? ' bad' : '')) : null;
      const me = auth?.nickname, swap = me ? button(tr('不是' + me + '？換帳號', 'Not ' + me + '? Switch account', me + 'さんではない方はこちら'), () => run(leave), 'co-link co-swap') : null;
      screen(group('co-menu', sent, group('menu', tabs, list), swap), group('co-sum', qty, sum), go);
      draw(); refresh();
    }
    function stepper(i, change) {
      const out = el('output'), name = nameOf(i);
      const step = (sign, n, label) => {
        const b = button(sign, () => { const q = Math.min(MAX, Math.max(0, (cart.get(i.code) || 0) + n)); if (q) cart.set(i.code, q); else cart.delete(i.code); request = null; paint(); change(); }, '');
        b.setAttribute('aria-label', label);
        return b;
      };
      const less = step('−', -1, tr('減少 ', 'Remove one ', '減らす ') + name), more = step('＋', 1, tr('增加 ', 'Add one ', '増やす ') + name);
      const paint = () => { const q = cart.get(i.code) || 0; out.textContent = q; less.disabled = !q; more.disabled = q >= MAX; };
      paint();
      return group('co-step', less, out, more);
    }
    function row(i, change) {
      const d = dish(i), box = group('it hasimg');
      const img = el('img', 'th');
      img.alt = '';
      const art = artName(i.art);
      if (art) window.SiteAssets.asset('assets/img/' + art + '.webp').then(src => { img.src = src; }, () => {});
      const desc = el('span', '', d ? window.SA.T(d.desc) : '');
      box.append(img, el('b', '', nameOf(i)), el('div', 'pr', money(i.price)), desc, stepper(i, change));
      return box;
    }
    function review() {
      const picked = items.filter(i => cart.get(i.code));
      if (!picked.length) return choose();
      const lines = el('div', 'co-lines');
      const sum = el('b', '', money(total()));
      const go = next(tr('送出訂單', 'Send order', '注文を送信'), send);
      for (const i of picked) {
        const price = el('i');
        const update = () => {
          price.textContent = money(i.price * (cart.get(i.code) || 0));
          sum.textContent = money(total());
          go.disabled = !count();
        };
        lines.append(group('co-line', el('span', '', nameOf(i)), stepper(i, update), price));
        update();
      }
      const area = el('textarea');
      area.maxLength = 100; area.rows = 2; area.value = note; area.id = 'coNote';
      area.placeholder = tr('例如：不要香菜、飯少一點', 'e.g. no coriander, less rice', '例：パクチー抜き、ご飯少なめ');
      area.oninput = () => { note = area.value; request = null; };
      const label = el('label', '', tr('想跟便當店說的話', 'Note for the bento shop', 'お弁当屋さんへのご要望')); label.htmlFor = 'coNote';
      screen(group('co-review', el('h3', '', tr('送到 ' + seat.id + ' 桌', 'Going to table ' + seat.id, seat.id + '席へお届け')), lines,
        group('co-line co-total', el('span', '', tr('合計', 'Total', '合計')), sum), label, area,
        el('p', 'co-small', tr('現在不用付款，餐費會算進 ' + seat.id + ' 桌的帳單，離席時一起結。送出後想更改，請找身邊的女僕。', 'Nothing to pay now. The total goes on table ' + seat.id + '’s bill when you leave. To change an order after sending, ask a maid.', 'お支払いは今は不要です。' + seat.id + '席のお会計に加わり、お帰りの際にまとめてお支払いいただきます。送信後の変更はメイドにお申し付けください。')),
        el('p', 'co-small', tr('對食物過敏的話，請先告訴女僕。', 'If you have a food allergy, please tell a maid first.', '食物アレルギーのある方は、先にメイドへお知らせください。'))),
        back(tr('回菜單', 'Back to menu', 'メニューに戻る'), () => choose()), go);
    }
    async function send() {
      request ||= {requestId: random(), seat: seat.id, items: items.filter(i => cart.get(i.code)).map(i => ({code: i.code, qty: cart.get(i.code)})), total: total(), note};
      let done;
      try { done = await api('/web-canteen/order', request); }
      catch (e) {
        if (e.error === 'seat_changed') { seat = e.seat; request = null; review(); return warn(text.seat_changed); }
        if (e.error === 'menu_changed') { request = null; await load(); review(); return warn(text.menu_changed); }
        // 不知道有沒有送到：只給「再送一次同一張」，不讓客人改了內容變成兩張。
        if (e.error === 'offline' || e.status >= 500) return screen(group('co-center', el('h3', '', tr('連線斷了一下', 'Connection hiccup', '接続が途切れました')),
          el('p', '', tr('不確定剛剛有沒有送到。按「再送一次」就好，同一張訂單不會重複。', 'I’m not sure your order arrived. Tap “Send again”. The same order won’t be placed twice.', '届いたか確認できませんでした。「もう一度送る」を押してください。同じ注文が重複することはありません。'))), next(tr('再送一次', 'Send again', 'もう一度送る'), send));
        throw e;
      }
      request = null; cart.clear(); note = '';
      orders = [done.order, ...orders.filter(o => o.id !== done.order.id)];
      since = Date.now();
      progressView(tr('收到，我去幫你訂餐！', 'Got it! I’ll get your order in.', '承りました。注文してきますね！'));
    }
    async function progress() {
      orders = (await api('/web-canteen/orders')).orders;
      since = Date.now();
      progressView();
    }
    const states = {
      received: [tr('訂餐中', 'Ordering', '注文手続き中'), tr('正在跟便當店訂餐。', 'We’re placing it with the bento shop.', 'お弁当屋さんに注文しています。')],
      placed: [tr('已訂好', 'Confirmed', '注文完了'), tr('大約 20–40 分鐘送到，女僕會端到你桌上。', 'It takes about 20–40 minutes. A maid will bring it to your table.', '約20〜40分でお届けします。メイドがお席までお持ちします。')],
      failed: [tr('沒有訂成功', 'Not placed', '注文できませんでした'), tr('這張沒有訂成功，也不會算錢。請直接跟身邊的女僕說。', 'This order didn’t go through and won’t be charged. Please tell a maid.', 'この注文は成立せず、料金もかかりません。お近くのメイドにお声がけください。')]
    };
    function progressView(title) {
      const list = group('co-orders');
      for (const o of orders) {
        const [label, line] = states[o.state];
        const card = group('co-order ' + o.state, group('co-line', el('b', '', tr('訂單 ' + o.id, 'Order ' + o.id, '注文 ' + o.id) + '・' + time(o.at)), el('em', '', label)),
          el('p', '', o.items.map(i => nameOf(i) + '\u00a0×\u00a0' + i.qty).join(tr('、', ', ', '、'))), group('co-line', el('span', '', line), el('i', '', money(o.total))));
        list.append(card);
      }
      if (!orders.length) list.append(el('p', '', tr('這次入座還沒有訂單。', 'No orders yet this visit.', '今回のご来店ではまだご注文がありません。')));
      screen(group('', el('h3', '', title || tr('我的訂單', 'My orders', '注文履歴')), list), next(tr('再點一些', 'Order more', '追加で注文'), () => choose(true)));
      const tick = () => {
        if (!orders.some(o => o.state === 'received') || Date.now() - since > POLL_FOR) return;
        poll = setTimeout(async () => {
          if (!dialog.open) return;
          if (document.hidden || busy) return tick();
          try {
            const fresh = (await api('/web-canteen/orders')).orders;
            if (!dialog.open || !list.isConnected) return;
            const before = JSON.stringify(orders.map(o => [o.id, o.state]));
            orders = fresh;
            if (JSON.stringify(fresh.map(o => [o.id, o.state])) !== before) return progressView(title);
          } catch (e) { if (e.status === 401 || e.error === 'not_seated') return; }
          tick();
        }, POLL);
      };
      tick();
    }
    run(start);
  };
})();

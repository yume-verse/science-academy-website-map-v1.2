// 全站共用的「用 LINE 登入」按鈕。
// 手機：按下去打開 LINE 裡的確認頁，按了確認，原本的網頁自己登入，不會離開這一頁。
// 電腦、沒裝 LINE、App 打不開：走 LINE 的網頁登入，授權網址先取好，隨機碼只在點下去時交給頁面存。
(() => {
  'use strict';
  const MIN = 60000, WEB_LIFE = 10 * MIN, WEB_FRESH = 4 * MIN, APP_LIFE = 6 * MIN, APP_FRESH = 3 * MIN;
  const base64url = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const touch = matchMedia('(pointer: coarse)').matches;
  const T = (zh, en, ja) => window.SA.T({zh, en, ja});
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  async function pair() {
    const verifier = base64url(crypto.getRandomValues(new Uint8Array(32)));
    return {verifier, challenge: base64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)))};
  }
  const lineURL = (raw, origin) => {
    const url = new URL(raw);
    if (url.origin !== origin || url.username || url.password) throw {error: 'line_auth_failed'};
    return url;
  };

  /** request(challenge) 回網頁登入的授權網址；save({verifier, until}) 存它的隨機碼；fail(錯誤) 顯示原因，沒帶錯誤就清掉。
   *  app：手機在 LINE 裡確認。start(challenge) 回 {ticket, number, url}；claim({ticket, verifier}) 回登入結果；
   *  done(結果) 接手已登入的畫面；key 是這一頁自己的 localStorage 名稱，頁面被手機收掉也接得回來。
   *  web：上次用 App 沒成功，這次先給網頁登入。offer：一開始就露出另一種登入方式。
   *  main 放按鈕，other 放說明和備用連結；頁面重新顯示時呼叫 wake()。 */
  window.LineLogin = ({request, save, fail, app, web = false, offer = web, cls = 'btn', otherCls = ''}) => {
    const main = el('span'), other = el('span');
    main.style.display = 'contents';
    let useApp = touch && !!app, turn = 0, timer, poll, asking = false, broken = false;
    let ticket, page;                 // ticket：LINE 裡確認用；page：網頁登入用
    const shown = () => useApp && !web ? ticket : page;

    const waiting = (label, retry) => {
      const b = el('button', cls, label);
      b.type = 'button'; b.disabled = !retry;
      if (retry) b.onclick = load;
      main.replaceChildren(b);
      other.hidden = true;
    };
    const ok = () => { if (broken) { broken = false; fail(); } };

    // ---- 在 LINE 裡確認 ----
    const read = () => {
      try {
        const kept = JSON.parse(localStorage.getItem(app.key));
        return kept?.ticket && kept.verifier && kept.until > Date.now() ? kept : null;
      } catch { return null; }
    };
    const keep = value => {
      try { value ? localStorage.setItem(app.key, JSON.stringify(value)) : localStorage.removeItem(app.key); } catch {}
    };
    function appLink(label, name) {
      const a = el('a', name, label), mine = ticket;
      a.href = mine.url;
      const tapped = () => { mine.used = true; keep(mine); };
      a.addEventListener('pointerdown', tapped);     // 長按選「在 LINE 打開」不會有 click
      a.addEventListener('click', e => {
        if (mine.until - Date.now() < 2 * MIN) { e.preventDefault(); keep(null); load(); return; }
        tapped(); offer = true; explain(); ask(2000);
      });
      return a;
    }
    function ask(delay = 3000) {
      clearTimeout(poll);
      poll = setTimeout(claim, delay);
    }
    async function claim() {
      clearTimeout(poll);
      if (asking || !main.isConnected || document.hidden || !ticket?.used) return;
      const mine = ticket;
      asking = true;
      let result, error;
      try { result = await app.claim({ticket: mine.ticket, verifier: mine.verifier}); } catch (e) { error = e; }
      asking = false;
      if (!main.isConnected || ticket !== mine) return;
      if (result?.session) { keep(null); ticket = null; turn++; clearTimeout(timer); ok(); app.done(result); return; }
      const over = mine.until <= Date.now() || error?.status === 400;
      if (over || error?.status === 503) {
        keep(null); ticket = null;
        await load();
        if (main.isConnected) { broken = true; fail(over ? {error: 'line_state_invalid'} : error); }
        return;
      }
      ask(error?.status === 429 ? 15000 : 3000);
    }

    // ---- 網頁登入 ----
    function webLink(label, name, plain) {
      const a = el('a', name, label), mine = page, url = new URL(mine.url);
      if (!plain) url.searchParams.set('disable_auto_login', 'true');
      a.href = url.href;
      const store = () => save({verifier: mine.verifier, until: mine.until});
      a.addEventListener('pointerdown', () => { try { store(); } catch {} });
      a.addEventListener('click', e => {
        if (mine.until - Date.now() < WEB_LIFE - WEB_FRESH - MIN) { e.preventDefault(); page = null; load(); return; }
        try { store(); } catch (error) { e.preventDefault(); fail(error); return; }
        mine.used = true;
      });
      return a;
    }
    async function getPage() {
      const {verifier, challenge} = await pair(), until = Date.now() + WEB_LIFE;
      const url = lineURL(await request(challenge), 'https://access.line.me');
      url.searchParams.delete('disable_auto_login');
      return {verifier, until, url: url.href};
    }

    // 按鈕下面：在 LINE 怎麼按，以及 App 打不開時的另一條路。
    async function explain() {
      if (!touch || !offer) { other.hidden = true; return; }
      const now = turn, rows = [];
      if (ticket?.used) rows.push(el('small', '', T(`在 LINE 按「確認登入」再回來。問號碼時選 ${ticket.number}。`,
        `Tap “Confirm” in LINE, then come back. If asked for a number, choose ${ticket.number}.`,
        `LINEで「ログインする」を押して戻ってください。番号を聞かれたら ${ticket.number} です。`)));
      const draw = () => {
        other.replaceChildren(...rows); other.hidden = !rows.length;
        if (rows.length) other.scrollIntoView({block: 'nearest'});
      };
      if (useApp && web && ticket) rows.push(appLink(T('再試一次 LINE App', 'Try the LINE app again', 'LINEアプリでもう一度'), otherCls));
      else {
        draw();
        try { page ||= await getPage(); } catch { return; }
        if (now !== turn || !main.isConnected) return;
        rows.push(webLink(T('LINE 沒有打開？用網頁登入', 'LINE didn’t open? Sign in on the web', 'LINEが開かないときはウェブでログイン'), otherCls));
      }
      draw();
    }

    async function load() {
      const now = ++turn, fresh = shown();
      clearTimeout(timer);
      // 還能用的按鈕先留著，換好新的再替換，畫面不會閃。
      if (!fresh || fresh.used || fresh.until - Date.now() < 2 * MIN) waiting(T('準備中…', 'Getting ready…', '準備中…'));
      try {
        let next;
        if (useApp) {
          try {
            const {verifier, challenge} = await pair(), until = Date.now() + APP_LIFE;
            const got = await app.start(challenge), url = lineURL(got.url, 'https://liff.line.me');
            url.searchParams.set('l', window.SA.LANG || 'zh');
            next = {ticket: got.ticket, number: got.number, verifier, until, url: url.href};
          } catch (e) {
            if (now !== turn) return;
            if (e?.error !== 'app_login_off' && e?.status !== 404) throw e;
            useApp = false;          // 後端還沒開這條路：照舊用網頁登入
          }
        }
        if (now !== turn) return;
        if (!useApp || web) {
          const got = await getPage();
          if (now !== turn) return;
          page = got;
        } else page = null;
        ticket = next;
        ok();
        main.replaceChildren(useApp && !web
          ? appLink(T('用 LINE 登入', 'Sign in with LINE', 'LINEでログイン'), cls)
          : touch && (web || app) && useApp
            ? webLink(T('用網頁登入 LINE', 'Sign in on the web', 'ウェブでLINEログイン'), cls)
            : webLink(T('用 LINE 登入', 'Sign in with LINE', 'LINEでログイン'), cls, !web));
        if (useApp) explain(); else other.hidden = true;
        timer = setTimeout(() => { if (main.isConnected && !document.hidden && !ticket?.used) load(); }, useApp ? APP_FRESH : WEB_FRESH);
      } catch (error) {
        if (now !== turn || !main.isConnected) return;
        ticket = page = null;
        broken = true;
        waiting(T('重試', 'Try again', '再試行'), true);
        fail(error);
      }
    }
    // 從 LINE 或別的分頁回來：正在等確認就馬上問；用過或快過期的網址換新的。
    const wake = () => {
      if (!main.isConnected) return;
      if (ticket?.used) { claim(); return; }
      const now = shown();
      if (!now) return;
      if (now.used || now.until - Date.now() < (useApp ? APP_LIFE - APP_FRESH : WEB_LIFE - WEB_FRESH)) load();
    };

    const kept = useApp && read();
    if (kept) {
      ticket = kept; offer = true;
      main.replaceChildren(appLink(T('用 LINE 登入', 'Sign in with LINE', 'LINEでログイン'), cls));
      explain(); ask(0);
    } else load();
    return {main, other, wake};
  };
})();

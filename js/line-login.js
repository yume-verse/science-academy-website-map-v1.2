// 全站共用的「用 LINE 登入」按鈕。先取好授權網址再顯示，點下去是真正的連結，iPhone 才會直接叫出 LINE App；
// 用程式轉址會被當成一般網頁。隨機碼只在點下去時交給頁面存，同時開好幾個分頁也不會互相蓋掉。
(() => {
  'use strict';
  const LIFE = 10 * 60000, FRESH = 4 * 60000;
  const base64url = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const touch = matchMedia('(pointer: coarse)').matches;
  const T = (zh, en, ja) => window.SA.T({zh, en, ja});

  /** request(challenge) 回授權網址；save({verifier, until}) 存隨機碼；fail(錯誤) 顯示原因，沒帶錯誤就是好了、清掉原因。
   *  web：上次用 App 沒登入成功，這次改走網頁登入。offer：一開始就露出另一種登入方式。
   *  main 放按鈕，other 放備用連結；頁面重新顯示時呼叫 wake()。 */
  window.LineLogin = ({request, save, fail, web = false, offer = web, cls = 'btn', otherCls = ''}) => {
    const main = document.createElement('span'), other = document.createElement('span');
    main.style.display = 'contents';
    let ticket, turn = 0, timer, broken = false;
    const waiting = (label, retry) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = cls; b.textContent = label; b.disabled = !retry;
      if (retry) b.onclick = load;
      main.replaceChildren(b);
      other.hidden = true;
    };
    function anchor(label, viaWeb, name) {
      const a = document.createElement('a'), mine = ticket, url = new URL(mine.url);
      if (viaWeb) url.searchParams.set('disable_auto_login', 'true');
      a.href = url.href; a.className = name; a.textContent = label;
      const keep = () => save({verifier: mine.verifier, until: mine.until});
      // 長按選「在 LINE 打開」不會有 click，所以手指碰到就先存。
      a.addEventListener('pointerdown', () => { try { keep(); } catch {} });
      a.addEventListener('click', e => {
        if (mine.until - Date.now() < LIFE - FRESH - 60000) { e.preventDefault(); load(); return; }
        try { keep(); } catch (error) { e.preventDefault(); fail(error); return; }
        mine.used = true;
        if (touch) other.hidden = false;
      });
      return a;
    }
    async function load() {
      const now = ++turn;
      clearTimeout(timer);
      // 還能用的按鈕先留著，換好新的再替換，畫面不會閃。
      if (!ticket || ticket.used || ticket.until - Date.now() < LIFE - FRESH - 60000) waiting(T('準備中…', 'Getting ready…', '準備中…'));
      try {
        const verifier = base64url(crypto.getRandomValues(new Uint8Array(32))), until = Date.now() + LIFE;
        const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
        const url = new URL(await request(base64url(digest)));
        if (now !== turn) return;
        if (url.origin !== 'https://access.line.me' || url.username || url.password) throw {error: 'line_auth_failed'};
        url.searchParams.delete('disable_auto_login');
        ticket = {verifier, until, url: url.href};
        if (broken) { broken = false; fail(); }
        const viaWeb = web && touch;
        main.replaceChildren(anchor(viaWeb ? T('用網頁登入 LINE', 'Sign in on the web', 'ウェブでLINEログイン')
          : T('用 LINE 登入', 'Sign in with LINE', 'LINEでログイン'), web, cls));
        if (touch) other.replaceChildren(anchor(viaWeb ? T('再試一次 LINE App', 'Try the LINE app again', 'LINEアプリでもう一度')
          : T('LINE 沒有打開？用網頁登入', 'LINE didn’t open? Sign in on the web', 'LINEが開かないときはウェブでログイン'), !viaWeb, otherCls));
        other.hidden = !offer || !touch;
        timer = setTimeout(() => { if (main.isConnected && !document.hidden) load(); }, FRESH);
      } catch (error) {
        if (now !== turn || !main.isConnected) return;
        ticket = null;
        broken = true;
        waiting(T('重試', 'Try again', '再試行'), true);
        fail(error);
      }
    }
    // 從 LINE 或別的分頁回來：用過或快過期的授權網址換新的，並留著備用連結。
    const wake = () => {
      if (!main.isConnected || !ticket) return;
      if (ticket.used) offer = true;
      if (ticket.used || ticket.until - Date.now() < LIFE - FRESH) load();
    };
    load();
    return {main, other, wake};
  };
})();

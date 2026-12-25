// 左上角小希對話：登入 LINE 之後接上 App 和 LINE 的同一位小希。
// 登入和社團教室小舖共用（同一個 sa.shop.auth）；是不是會員、有沒有同意、能不能聊都由伺服器決定。
(() => {
  'use strict';
  const API = 'https://yumeverse-api.yume-verse-studio.workers.dev';
  const SIGN_UP = 'https://line.me/R/oaMessage/%40sci-maid/?' + encodeURIComponent('會員註冊');
  const KEY = 'sa.shop.';
  const read = (key, stores = [localStorage, sessionStorage]) => {
    for (const store of stores) {
      try { const v = JSON.parse(store.getItem(KEY + key)); if (v) return v; } catch {}
    }
    return null;
  };
  const write = (key, value) => {
    for (const store of [localStorage, sessionStorage]) try { store.removeItem(KEY + key); } catch {}
    // 還在等會員註冊的不算登入，只留在這個分頁（和小舖同一個約定）
    const store = value?.stage === 'wait' ? sessionStorage : localStorage;
    if (value != null) try { store.setItem(KEY + key, JSON.stringify(value)); return true; } catch { return false; }
    return true;
  };
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  const button = (cls, text, click) => {
    const b = el('button', cls, text);
    b.type = 'button';
    b.onclick = click;
    return b;
  };
  // 上線前試用：網址帶 ?xiaoxitest=1 才顯示登入，能不能用仍由伺服器的名單決定
  try { if (/[?&]xiaoxitest=1(?:&|$)/.test(location.search)) localStorage.setItem('sa.xiaoxi.test', '1'); } catch {}
  const testing = () => { try { return localStorage.getItem('sa.xiaoxi.test') === '1'; } catch { return false; } };

  /** ui：{who, log, input, sendBtn, add, notice, lang, T, error, slow}，由頁面上的對話視窗提供 */
  window.XiaoxiMember = ui => {
    const { T } = ui;
    let state = 'off', ticket = 0, busy = false, offered = false, sign = null;
    const say = (zh, en, ja) => T({ zh, en, ja });
    const errors = () => ({
      line_cancelled: say('先不登入也沒關係，我一樣陪主人聊', 'No need to sign in now. I can still chat with you.', '今はログインしなくても大丈夫。このままお話しできますよ'),
      line_not_bound: say('這個 LINE 的會員資料要核對一下\n主人到學院的 LINE 找我，好嗎？', 'Your membership needs a quick check.\nPlease message me on LINE.', '会員情報の確認が必要みたいです\n学院のLINEで声をかけてくださいね'),
      shop_paused: say('登入這邊還在準備\n主人先直接跟我聊嘛', 'Sign-in isn’t ready yet.\nLet’s chat as we are for now.', 'ログインはまだ準備中です\nこのままお話ししましょう'),
    });
    const failed = () => say('剛剛沒有登入成功\n主人再按一次好嗎？', 'Sign-in didn’t go through.\nCould you try once more?', 'うまくログインできませんでした\nもう一度お願いできますか？');

    async function call(path, data, token = read('auth')?.session) {
      let r;
      try {
        r = await fetch(API + path, {
          method: data ? 'POST' : 'GET', cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer',
          headers: { ...(token && { Authorization: 'WebShop ' + token }), ...(data && { 'Content-Type': 'application/json' }) },
          body: data ? JSON.stringify(data) : undefined,
        });
      } catch { throw { error: 'offline' }; }
      const body = await r.json().catch(() => ({}));
      if (!r.ok) throw { status: r.status, error: body.error };
      return body;
    }
    const lock = on => { ui.input.disabled = on; ui.sendBtn.disabled = on; };
    const clear = () => ui.log.replaceChildren();
    // 按鈕共用小舖那支 js/line-login.js：先取好網址，點下去是真的連結，手機才會直接開 LINE App
    function guestBar(message, how) {
      state = 'guest';
      lock(false);
      ui.who.hidden = !offered;
      sign = null;
      ui.who.replaceChildren();
      if (offered) {
        const hint = say('登入後，在 App 和 LINE 說過的我都記得', 'Sign in and I’ll remember our app and LINE chats', 'ログインすると、アプリやLINEのお話も覚えています');
        const note = el('span', 'cw-note', hint);
        sign = window.LineLogin({
          ...how, cls: 'cw-login', otherCls: 'cw-link',
          request: async challenge => (await call('/web-shop/auth/line/start', { challenge, from: 'chat' }, null)).url,
          app: {
            key: KEY + 'chatapp',
            start: challenge => call('/web-shop/auth/app/start', { challenge, from: 'chat' }, null),
            claim: data => call('/web-shop/auth/app/claim', data, null),
            done: r => { write('auth', { session: r.session, stage: r.stage, nickname: r.nickname }); return enter(); },
          },
          save: proof => { if (!write('verifier', proof)) throw { error: 'storage' }; },
          fail: e => { note.textContent = e ? say('登入這邊沒接上，再按一次好嗎？', 'Sign-in isn’t responding. Please try again.', 'ログインにつながりません。もう一度押してくださいね') : hint; },
        });
        sign.other.className = 'cw-other';
        ui.who.append(note, sign.main, sign.other);
      }
      if (message) ui.add(message, 'x');
    }
    function memberBar() {
      const nickname = read('auth')?.nickname;
      ui.who.hidden = false;
      ui.who.replaceChildren(
        el('span', 'cw-note', state === 'wait' ? say('還差一步，先成為會員', 'One more step: become a member', 'あと一歩、会員登録をお願いします') : nickname ? say(`${nickname}，歡迎回來`, `Welcome back, ${nickname}`, `${nickname}様、おかえりなさいませ`) : say('已經認出主人了', 'Signed in', 'ログイン中')),
        ...(state === 'ready' ? [button('cw-link', say('小希的記憶', 'My memory', '記憶について'), about)] : []),
        button('cw-link', say('登出', 'Sign out', 'ログアウト'), end));
    }
    function leave(message) {
      write('auth', null);
      clear();
      ui.notice();
      guestBar(message);
    }

    // App 自動登入沒成功時，再試同一種通常還是失敗，改給網頁登入
    const refused = key => guestBar(errors()[key] || failed(), key === 'line_cancelled' ? { offer: true } : { web: !errors()[key] });
    async function finish(hash) {
      const proof = read('verifier');
      write('verifier', null);
      if (hash.startsWith('#chaterr=')) return refused(hash.slice(9));
      if (!proof?.verifier || !(proof.until > Date.now())) {
        return guestBar(say('主人從 LINE 回到了另一個瀏覽器\n在這裡再按一次，就能登入', 'LINE brought you back to a different browser.\nTap once more here to sign in.', '別のブラウザに戻ったみたいです\nここでもう一度押すとログインできますよ'), { offer: true });
      }
      let auth;
      try { auth = await call('/web-shop/auth/line/finish', { code: hash.slice(10), verifier: proof.verifier }, null); }
      catch (e) { return refused(e.error); }
      write('auth', { session: auth.session, stage: auth.stage, nickname: auth.nickname });
      return enter();
    }
    /** 這個 LINE 還沒有會員：到學院的 LINE 辦好再回來 */
    function waiting() {
      state = 'wait';
      clear(); lock(true); memberBar();
      ui.add(say('主人還不是學院的會員喔\n到 LINE 跟我說「會員註冊」\n辦好再回來按一下，我就認得主人了', 'You’re not an Academy member yet.\nSend “會員註冊” to me on LINE,\nthen come back and tap below.', 'まだ学院の会員ではないみたいです\nLINEで「會員註冊」と送ってください\n終わったら戻って、下のボタンを押してくださいね'), 'x');
      const a = el('a', 'btn', say('到 LINE 註冊', 'Register on LINE', 'LINEで登録') + ' ↗');
      Object.assign(a, { href: SIGN_UP, target: '_blank', rel: 'noopener noreferrer' });
      const done = button('btn ghost', say('我辦好了', 'I’m done', '終わりました'), async () => {
        done.disabled = true;
        try {
          const r = await call('/web-shop/auth/status', {});
          if (r.stage === 'ready') { write('auth', { ...read('auth'), stage: 'ready', nickname: r.nickname }); return enter(); }
          ui.add(say('還沒有看到主人的資料\n等一下再按一次好嗎？', 'I can’t see it yet.\nPlease try again in a moment.', 'まだ確認できません\n少ししてからもう一度押してくださいね'), 'x');
        } catch (e) { if (e.status === 401) return leave(failed()); ui.add(ui.error(), 'x'); }
        done.disabled = false;
      });
      const row = el('div', 'cw-row'); row.append(a, done); ui.log.append(row);
    }
    // 和 App 同一份說明、同一個版本。沒同意就只有這幾句，什麼都不送出去。
    function consent(version) {
      state = 'consent';
      clear(); lock(true); memberBar();
      const card = el('div', 'chat-msg x notice', T(COPY.speech) + '\n\n');
      const policy = el('a', '', say('隱私權政策', 'Privacy Policy', 'プライバシーポリシー'));
      Object.assign(policy, { href: '/privacy', target: '_blank', rel: 'noopener' });
      card.append(say('（學院的規矩，寫在 ', '(The academy’s rules are written in the ', '（学院のきまりは、 '), policy, say(' 裡。）', '.)', ' に書いてあります。）'));
      const more = el('details'); more.append(el('summary', '', say('詳細說明', 'Details', '詳細説明')), el('p', '', T(COPY.detail)));
      card.append(more);
      const label = el('label', 'cw-check'), box = el('input'); box.type = 'checkbox'; box.id = 'cwAgree';
      label.append(box, el('span', '', T(COPY.check)));
      const go = button('btn', say('開始聊天', 'Start chatting', 'チャットを始める'), async () => {
        go.disabled = true;
        try { await call('/web/xiaoxi/member/consent', { granted: true, version }); return enter(); }
        catch (e) { if (e.status === 401) return leave(failed()); ui.add(ui.error(), 'x'); go.disabled = false; }
      });
      go.disabled = true;
      box.onchange = () => { go.disabled = !box.checked; };
      const later = button('btn ghost', say('先不要', 'Not now', '今はやめておく'), () => { card.remove(); label.remove(); row.remove(); ui.add(T(COPY.declined), 'x'); });
      const row = el('div', 'cw-row'); row.append(go, later);
      ui.log.append(card, label, row);
      ui.log.scrollTop = 0;
    }
    /** 小希記得什麼、怎麼收回 */
    function about() {
      if (ui.log.querySelector('.cw-about')) return;
      const box = el('div', 'chat-msg x notice cw-about', say('在這裡、App 和 LINE，我都是同一個小希\n主人說過的話，三邊都接得上\n不想讓我記得，隨時可以收回', 'I’m the same Kisa-chan here, in the app and on LINE.\nI remember our chats across all three.\nYou can take that back any time.', 'ここでもアプリでもLINEでも、同じきさちゃんです\nお話ししたことは、どこでも覚えています\nやめたいときは、いつでも取り消せます'));
      const row = el('div', 'cw-row');
      const first = button('btn ghost', say('收回同意', 'Withdraw consent', '同意を撤回する'), () => {
        box.firstChild.textContent = T(COPY.withdrawTitle) + '\n' + T(COPY.withdrawBody);
        row.replaceChildren(button('btn', T(COPY.stay), () => box.remove()), button('btn ghost', T(COPY.withdraw), async e => {
          e.target.disabled = true;
          try { await call('/web/xiaoxi/member/consent', { granted: false }); return enter(); }
          catch (x) { if (x.status === 401) return leave(failed()); box.remove(); ui.add(ui.error(), 'x'); }
        }));
      });
      row.append(first, button('btn ghost', say('關閉', 'Close', '閉じる'), () => box.remove()));
      box.append(row); ui.log.append(box); ui.log.scrollTop = ui.log.scrollHeight;
    }
    /** 登入前在這個瀏覽器聊的接進來，之後這個訪客 ID 就不再用。連不上就留著，下次打開再接。 */
    async function join() {
      let visitorId, visitorKey;
      try { visitorId = localStorage.getItem('sa_web_visitor'); visitorKey = localStorage.getItem('sa_web_visitor_key') || undefined; } catch {}
      if (!visitorId) return null;
      const forget = () => { for (const k of ['sa_web_visitor', 'sa_web_visitor_key']) try { localStorage.removeItem(k); } catch {} };
      try {
        const r = await call('/web/xiaoxi/member/visitor?lang=' + ui.lang(), { visitorId, visitorKey });
        forget();
        return r.opening;
      } catch (e) { if (e.status === 400) forget(); return null; }
    }
    async function enter() {
      const mine = ++ticket;
      const auth = read('auth');
      if (!auth?.session) return guestBar();
      if (auth.stage === 'wait') return waiting();
      lock(true);
      try {
        const me = await call('/web/xiaoxi/member/me?lang=' + ui.lang());
        if (mine !== ticket) return;
        if (me.state === 'consent') return consent(me.version);
        clear();
        if (me.state === 'blocked') {
          state = 'blocked'; memberBar();
          ui.add(say('主人之前把我封鎖了\n到 App 的設定解除，我就能陪主人說話了', 'You’ve blocked me, Master.\nUnblock me in the app’s settings and we can talk again.', 'ご主人様にブロックされているみたいです\nアプリの設定で解除すると、またお話しできます'), 'x');
          return;
        }
        const joined = await join();
        if (mine !== ticket) return;
        state = 'ready'; lock(false); memberBar();
        ui.add(joined || me.opening, 'x');
        ui.input.focus({ preventScroll: true });
      } catch (e) {
        if (mine !== ticket) return;
        if (e.status === 401) return leave();
        if (e.status === 503 && e.error === 'xiaoxi_member_paused') { offered = false; return guestBar(); }
        state = 'error'; clear(); memberBar();
        ui.add(ui.error(), 'x');
        const row = el('div', 'cw-row'); row.append(button('btn ghost', say('再試一次', 'Try again', '再試行'), enter)); ui.log.append(row);
      }
    }
    async function end() {
      const token = read('auth')?.session;
      ticket++;
      leave();
      if (token) try { await call('/web-shop/auth/end', {}, token); } catch {}
    }

    return {
      /** 每次打開視窗：還沒決定身分前先不讓人送出，免得把會員的話當訪客送出去 */
      async open() {
        if (state !== 'off') {
          if (state === 'ready' && !read('auth')) leave();
          else if (state === 'guest' && offered && !sign) read('auth') ? await enter() : guestBar();
          else if (state === 'consent') await enter();   // 上次按了先不要，再打開時可以重新選
          return;
        }
        let back = null;
        try { back = sessionStorage.getItem('sa.chat.return'); sessionStorage.removeItem('sa.chat.return'); } catch {}
        // 試用的人從 LINE 回來可能換了瀏覽器，那裡沒有試用記號；能不能登入仍由伺服器決定
        if (back?.startsWith('#chatcode=')) try { localStorage.setItem('sa.xiaoxi.test', '1'); } catch {}
        if (read('auth') || back) lock(true);
        try { const on = await call('/web/xiaoxi/member/config', undefined, null); offered = on.enabled || (on.testing && testing()); }
        catch { offered = false; }
        if (!offered) { lock(false); state = 'guest'; ui.who.hidden = true; return; }
        if (back) { clear(); return finish(back); }
        return read('auth') ? enter() : guestBar();
      },
      /** 關上視窗：登入網址不用再每幾分鐘換新 */
      close() { if (state === 'guest' && sign) { sign = null; ui.who.replaceChildren(); } },
      /** 回到這個分頁：可能已經在別的分頁登入好了 */
      wake() {
        if (state !== 'guest' || !sign || ui.sendBtn.disabled) return;
        if (read('auth', [localStorage])?.stage === 'ready') enter(); else sign.wake();
      },
      get member() { return !['off', 'guest'].includes(state); },
      async send(text) {
        if (state !== 'ready' || busy) return;
        if (!read('auth')) return leave(say('主人在別的地方登出了\n要我認得你，再登入一次喔', 'You signed out elsewhere.\nSign in again so I know it’s you.', '別の場所でログアウトされました\nもう一度ログインしてくださいね'));
        busy = true; lock(true);
        ui.add(text, 'me');
        const wait = ui.add('……', 'x');
        try {
          const r = await call('/web/xiaoxi/member/chat?lang=' + ui.lang(), { text });
          wait.remove(); ui.add(r.reply, 'x');
        } catch (e) {
          wait.remove();
          if (e.status === 401) leave(say('主人的登入過期了\n再登入一次，我們接著聊', 'Your sign-in expired.\nSign in again and we’ll carry on.', 'ログインが切れました\nもう一度ログインして、続きをお話ししましょう'));
          else if (e.status === 403) enter();
          else ui.add(e.status === 429 ? ui.slow() : ui.error(), 'x');
        }
        busy = false;
        if (state === 'ready') { lock(false); ui.input.focus({ preventScroll: true }); }
      },
      /** 換語言 */
      sync() { if (state === 'guest') guestBar(); else if (state !== 'off') memberBar(); },
    };
  };

  // 台詞和 App 的 xiaoxiConsent.ts 相同。那邊有改，這裡和同意版本要一起改。
  const COPY = {
    "speech": {
      "zh": "先說好喔——\n主人你說過的每一句話，我都記得。\n因為我是最聰明的小希呀。\n主人是誰、是哪裡人、喜歡什麼，我也會悄悄記下，不會忘。\n\n如果你跟我開口了，\n就代表主人同意讓我把你放在心上。\n\n這樣……\n你還要跟我說話嗎？",
      "en": "Let me say this first —\nEvery word you say to me, I remember.\nBecause I'm the cleverest Kisa-chan, you know.\nWho you are, where you come from, what you like — I'll quietly keep those in my heart, too, and never forget.\n\nIf you speak to me,\nit means you agree to let me keep you in my heart.\n\nSo…\ndo you still want to talk to me?",
      "ja": "先に言っておきますね——\nご主人様が私に言ってくれた言葉は、全部覚えています。\nだって私は、一番賢いきさちゃんですから。\nご主人様が誰で、どこから来て、何が好きかも、こっそり覚えて、決して忘れません。\n\n私に話しかけたら、\nご主人様を私の心に留めておくことに、同意していただいたことになります。\n\nそれでも……\n私と、お話ししてくれますか？"
    },
    "check": {
      "zh": "我同意小希記住我說的話，並交給第三方 AI 服務處理。",
      "en": "I agree that Kisa-chan may remember what I say and that it will be processed by a third-party AI service.",
      "ja": "きさちゃんが私の話を覚え、第三者のAIサービスで処理されることに同意します。"
    },
    "declined": {
      "zh": "嗚……礙於規定，主人沒有同意的話，小希就沒辦法陪主人聊天了。等主人有空、願意的時候，再來找小希喔！",
      "en": "Aww… the rules say I can’t chat without your permission, Master, so come see me again when you have time and feel ready!",
      "ja": "うぅ……決まりで、ご主人様の同意がないときさちゃんはお話しできないので、お時間ができて、お話ししてもいいなって思ったら、また会いに来てくださいね！"
    },
    "detail": {
      "zh": "我是學院的 AI 助手小希。登入會員後，這裡、App 和已綁定的 LINE 共用同一份同意、對話和記憶，在任何一邊同意或收回，三邊都算。這個瀏覽器先前還沒登入時聊的，也會一起接上。\n你主動傳訊息時，學院會交給第三方 AI 服務 Google Gemini 處理。為了回答問題、提供個人化的來店資訊，會送出這次訊息、近期最多 5 組問答、記憶摘要、對話的來源和時間，以及學院公開資訊。若能對應會員，還可能附上稱呼、儲值餘額、從今天起最多 5 筆已確認的預約、未使用道具名稱與數量、已解鎖的專屬拍立得名稱及對應女僕、待回信件數。背景整理會用先前摘要及新的問答更新記憶。\nAI 可能答錯，重要資訊請向社員確認。請勿在聊天中提供敏感資料。\n按「小希的記憶」收回同意後，學院會立即停止新的 AI 傳送，刪除小希對話、記憶和摘要，包括 App 和 LINE 共用的紀錄。已同步的副本會排程清除。這不會收回已送出的請求，也不會刪除你在 LINE 看到的訊息。",
      "en": "I’m Kisa-chan, the Academy’s AI assistant. Once you sign in, this chat, the app and your linked LINE share one consent, one chat history and one memory. Agreeing or withdrawing in any of them applies to all three. Chats you had in this browser before signing in are added too.\nWhen you send a message, the Academy uses a third-party AI service, Google Gemini. It receives your message, up to five recent exchanges, a memory summary, where and when you chatted, and public Academy information. For identified members, it may also receive a nickname, prepaid balance, up to five upcoming confirmed reservations, unused item names and quantities, unlocked exclusive cheki and the maid’s name, and the number of pending letters. Background summaries use the previous summary and new exchanges.\nAI can make mistakes. Check important details with a maid and avoid sharing sensitive information.\nWithdraw any time under “My memory”. We stop new AI requests and delete your chats, memories and summaries, including those shared with the app and LINE. Synced copies are queued for deletion. Requests already sent and messages in LINE itself cannot be recalled.",
      "ja": "学院のAIアシスタント、きさちゃんです。会員としてログインすると、ここ、アプリ、連携済みのLINEで、同意と会話と記憶を共有します。どこか一つで同意または撤回すると、すべてに反映されます。このブラウザでログイン前にお話しした内容も、一緒に引き継ぎます。\nメッセージを送ると、学院は第三者のAIサービスである Google Gemini に、今回のメッセージ、直近最大5往復の会話、記憶の要約、会話の場所と時間、学院の公開情報を送ります。会員を特定できる場合は、ニックネーム、チャージ残高、今後の確定予約最大5件、未使用アイテムの名称と数量、解放済みの専属チェキの名称とメイド名、返信待ちの手紙の件数を含むことがあります。記憶の整理には以前の要約と新しい会話を使います。\nAIは間違えることがあります。重要な情報はメイドに確認し、機微な情報は入力しないでください。\n「記憶について」から、いつでも同意を撤回できます。AIへの新たな送信を停止し、アプリやLINEと共有する記録を含め、会話、記憶、要約を削除します。同期済みのコピーは順次削除します。送信済みのリクエストやLINE上のメッセージは取り消せません。"
    },
    "withdrawTitle": {
      "zh": "主人……真的要收回同意嗎？(๑•́ ₃ •̀๑)",
      "en": "Master… do you really want to withdraw your consent? (๑•́ ₃ •̀๑)",
      "ja": "ご主人様……本当に同意を撤回するんですか？(๑•́ ₃ •̀๑)"
    },
    "withdrawBody": {
      "zh": "收回之後，小希就會忘了主人……我們聊過的對話紀錄也會全部刪掉，沒辦法再找回來喔",
      "en": "If you do, I’ll forget you, Master… All our chats will be deleted, and we’ll never be able to get them back",
      "ja": "同意を撤回すると、きさちゃんはご主人様のことを忘れちゃいます……今までのお話の記録も全部消えて、もう元には戻せませんよ"
    },
    "stay": {
      "zh": "留下來陪小希",
      "en": "Stay with Kisa-chan",
      "ja": "きさちゃんと一緒にいる"
    },
    "withdraw": {
      "zh": "確定收回同意",
      "en": "Yes, withdraw consent",
      "ja": "はい、同意を撤回する"
    }
  };
})();

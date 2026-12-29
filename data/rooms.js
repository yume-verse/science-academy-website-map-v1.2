

















window.SITE_ROOMS = {
  
  buildings: { vault: ['admission', 'vault', 'discipline', 'news'], clubhouse: ['maidlab', 'keion'] },

  ui: {
    hint: { zh: '點點看房間裡發光的地方', en: 'Tap the glowing spots in the room', ja: '部屋の光っているところをタップしてみてね' },
    info: { zh: '房間介紹', en: 'About this room', ja: 'この部屋について' },
    list: { zh: '可以看的東西', en: 'Things to look at', ja: '見どころ一覧' },
    close: { zh: '關閉', en: 'Close', ja: '閉じる' },
    soon: { zh: '準備中', en: 'Coming soon', ja: '準備中' },
    price: { zh: 'NT$ —', en: 'NT$ —', ja: 'NT$ —' },
    hall: { zh: '本館', en: 'Main Hall', ja: '本館' },
    submit: { zh: '投出報名表', en: 'Submit application', ja: '応募用紙を投函する' },
    formOff: { zh: '表單尚未開放：按下送出不會傳出任何資料。', en: 'This form is not open yet. Nothing will be sent.', ja: 'フォームはまだ受付前です。送信してもデータは送られません。' },
    formMissing: { zh: '請填寫標有 * 的欄位，並勾選年滿 16 歲。', en: 'Please fill in the fields marked * and confirm you are 16 or older.', ja: '＊の項目を入力し、16歳以上であることにチェックしてください。' },
    igOpen: { zh: '前往學院 Instagram', en: 'Open our Instagram', ja: '学院の Instagram へ' },
    igNote: { zh: '照片牆是精選貼文，最新貼文請到學院 Instagram 看。', en: 'The wall shows selected posts — see our Instagram for the latest.', ja: '写真ボードはセレクト表示です。最新投稿は Instagram でどうぞ。' },
    pwAsk: { zh: '請輸入下載密碼', en: 'Enter the download password', ja: 'ダウンロードのパスワードを入力してください' },
    pwBad: { zh: '密碼不正確', en: 'Incorrect password', ja: 'パスワードが違います' },
    dlRate: { zh: '剛剛試太多次了，請等一下再試喔', en: 'Too many attempts — please wait a little and try again', ja: '試行回数が多すぎます。少し待ってからお試しください' },
    dlSrv: { zh: '連線出了點問題，請稍後再試', en: 'A connection problem occurred — please try again later', ja: '接続に問題がありました。しばらくしてからお試しください' },
    dlSubmit: { zh: '送出密碼', en: 'Submit password', ja: 'パスワードを送信' },
    go: { zh: '前往', en: 'Go to', ja: '移動：' },
    pickMonth: { zh: '選一個月份', en: 'Pick a month', ja: '月を選んでね' },
    maidName: { zh: '小希', en: 'Kisa-chan', ja: 'きさちゃん' },
    talk: { zh: '和她說話', en: 'Talk to her', ja: '話しかける' }
  },

  rooms: {
     
    vault: {
      tourSpots: ['door', 'ledger', 'cab_l'],   // 學院導覽「這裡可以看」
      building: 'vault', base: [1672, 941],
      chars: [{ src: 'assets/img/maid_key.webp', ar: 0.487, x: 420, y: 896, h: 600, from: 'l',
        line: { zh: '這裡是學院的金庫。帳簿跟鑰匙，都由小希保管喔。', en: 'This is the academy vault. Kisa-chan keeps the ledger — and the key.', ja: 'ここは学院の金庫。帳簿と鍵は、きさちゃんが預かっているよ。' },
        actions: [{ label: { zh: '看投資資料', en: 'Investor files', ja: '投資資料を見る' }, spot: 'door' }] }],
      name: { zh: '金庫', en: 'Vault', ja: '金庫' },
      info: [{ zh: '學院的經營資料都在這裡。想認識學院、想一起經營學院，都可以先來看看。', en: 'The academy’s business records are all kept here. Whether you want to know the academy, or help run it, this is the place to start.', ja: '学院の経営資料は、すべてここにあります。学院を知りたい方も、一緒に経営したい方も、まずはここからどうぞ。' }],
      role: { zh: '投資人', en: 'Investors', ja: '投資家の方へ' },
      spots: [
        { id: 'door', r: [655, 190, 650, 365], label: { zh: '金庫門', en: 'Vault door', ja: '金庫の扉' },
          panel: { type: 'tabs', style: 'drawers', title: { zh: '股東招募簡介', en: 'Shareholder recruitment brief', ja: '株主募集のご案内' },
            tabs: [
              { label: { zh: '公司簡介', en: 'Company', ja: '会社概要' },
                body: [{ zh: '希恩絲學院是以「學院」及「科學革命」為世界觀的女僕咖啡廳品牌。第一家實驗店「放課後女僕研究社」，就位在台中科博館前。我們提供創新的體驗互動與跨次元遊戲，讓每一個人都能創造屬於自己的學院故事。', en: 'Science Academy is a maid café brand built around a world of the academy and the scientific revolution. Its first experimental store, the After-School Maid Club, stands just in front of Taichung’s National Museum of Natural Science — offering innovative experiential interaction and cross-dimensional play, so everyone can create an academy story of their own.', ja: '希恩絲学院は、「学院」と「科学革命」を世界観とするメイドカフェブランドです。第一号の実験店「放課後メイド研究会」は、台中・国立自然科学博物館の前にあります。革新的な体験型インタラクションと、次元を超えたゲームデザインで、誰もが自分だけの学院の物語を創ることができます。' }] },
              { label: { zh: '品牌與商業模式', en: 'Brand & model', ja: 'ブランドとビジネスモデル' },
                list: [{ zh: '角色設計 ‧ IP 周邊聯名', en: 'Character design ‧ IP merchandise collaborations', ja: 'キャラクターデザイン ‧ IP グッズ・コラボ' }, { zh: '女僕咖啡廳連鎖加盟', en: 'Maid café chain & franchising', ja: 'メイドカフェチェーン・加盟店' }, { zh: 'App 遊戲設計', en: 'App & game design', ja: 'アプリ・ゲームデザイン' }, { zh: 'Cosplay 經紀 ‧ 周邊印刷', en: 'Cosplay talent management ‧ merchandise printing', ja: 'コスプレマネジメント ‧ グッズ印刷' }],
                list_note: null },
              { label: { zh: '門市與展店規劃', en: 'Shops & expansion', ja: '店舗と出店計画' },
                body: [{ zh: '第一家店：放課後女僕研究社（台中科學店）。後續展店規劃：台中旗艦店、台北分校、高雄分校、大阪分校。', en: 'First shop: the After-School Maid Club (Taichung Science shop). Planned next: a Taichung flagship, then Taipei, Kaohsiung and Osaka branches.', ja: '一号店：放課後メイド研究会（台中科学店）。今後の出店計画：台中旗艦店、台北分校、高雄分校、大阪分校。' }] },

            ] } },
        { id: 'ledger', r: [712, 585, 235, 50], label: { zh: '攤開的工作簿', en: 'Open workbook', ja: '開いたワークブック' },
          panel: { type: 'doc', title: { zh: '理事長的話', en: 'A word from the chair', ja: '理事長のことば' },
            body: [{ zh: '希恩絲學院想給每一位來訪的主人、大小姐，一段能重溫青春校園時光的放課後。在這裡，不用逞強，也不用趕時間——會有女僕笑著迎接你，接住你的每一份心情。把日常的煩惱先寄放在校門口吧，剩下的時間，就安心做回那個放學後最自在的自己。', en: 'Science Academy hopes to give every master and mistress an after-school hour where youth comes back to life. Here there is no need to hurry, and no need to hold it all together — a maid will greet you with a smile and catch whatever mood you bring. Leave the day’s worries at the gate, and for a little while, be your most carefree after-school self again.', ja: '希恩絲学院は、訪れるすべてのご主人様・お嬢様に、青春の放課後をもう一度味わってほしいと願っています。ここでは無理をしなくて大丈夫。メイドが笑顔で迎えて、あなたの気持ちをそっと受け止めます。日常の悩みは校門に預けて、放課後のいちばん自由な自分に戻ってください。' }] } },
        { id: 'cab_l', r: [0, 215, 320, 485], label: { zh: '左側檔案櫃', en: 'Left cabinet', ja: '左のキャビネット' },
          panel: { type: 'doc', title: { zh: '投資簡報下載', en: 'Investor deck', ja: '投資資料のダウンロード' },
            body: [{ zh: '面試時發給應徵者的學院介紹資料，已經整合成一份 PDF。按下載後輸入密碼，就能取得檔案。', en: 'The academy introduction handout from our interviews, combined into one PDF. Press download and enter the password to get the file.', ja: '面接でお渡しした学院紹介資料を、1つの PDF にまとめました。ダウンロードボタンを押してパスワードを入力すると取得できます。' }],
            actions: [{ label: { zh: '下載簡報（PDF）', en: 'Download the deck (PDF)', ja: '資料をダウンロード（PDF）' }, vault: 'handout' }] } },
        { id: 'scales', bare: true, r: [562, 515, 95, 105], label: { zh: '天秤', en: 'Scales', ja: '天秤' },
          panel: { type: 'scales' } }
      ]
    },

     
    admission: {
      tourSpots: ['box', 'papers', 'mannequin', 'brochure'],   // 學院導覽「這裡可以看」
      building: 'vault', base: [1672, 941],
      chars: [{ src: 'assets/img/maid_letter.webp', ar: 0.500, x: 515, y: 900, h: 603, from: 'l',
        line: { zh: '這封邀請函給你——要不要一起加入學院？', en: 'This invitation is for you. Would you like to join the academy?', ja: 'この招待状、あなたに。いっしょに学院に入らない？' },
        actions: [{ label: { zh: '填寫投單', en: 'Apply', ja: '応募する' }, spot: 'box' }, { label: { zh: '招募條件', en: 'Requirements', ja: '募集要項' }, spot: 'papers' }] }],
      scene: { src: 'assets/img/room_admission-1280.webp', srcLarge: 'assets/img/room_admission.webp', width: 1672, height: 941,
        alt: { zh: '招生處室內：弧形接待櫃台、投單箱、女僕制服人台與簡介架', en: 'Admissions office: curved reception desk, application box, maid uniform on a mannequin, brochure rack', ja: '入学受付：弧形の受付カウンター、投函箱、メイド服のトルソー、パンフレット棚' } },
      name: { zh: '招生處', en: 'Admissions', ja: '入学受付' },
      role: { zh: '女僕招募', en: 'Maid recruitment', ja: 'メイド募集' },
      lead: { zh: '想成為學院的一員嗎？把報名表投進藏青色的投單箱吧。', en: 'Want to join the academy? Drop your application into the navy box.', ja: '学院の一員になりませんか？紺色の投函箱に応募用紙をどうぞ。' },
      info: [{ zh: '這裡是學院的女僕招募處。想加入學院當女僕，投單、看制服、問問題，都在這裡。', en: 'This is where the academy recruits its maids. Applying, seeing the uniform, asking questions — it all happens here.', ja: 'ここは学院のメイド募集窓口です。応募も、制服の紹介も、質問も、すべてここで受け付けています。' }],
      spots: [
        { id: 'box', r: [1195, 495, 190, 295], label: { zh: '投單箱', en: 'Application box', ja: '投函箱' }, primary: true,
          panel: { type: 'embed', title: { zh: '女僕投單', en: 'Maid application', ja: 'メイド応募' },
            body: [{ zh: '在這裡直接填好送出就可以。招生處會用妳留下的方式聯絡妳——年齡與身分，面試時再當面確認就好。', en: 'Fill it in and send it right here. Admissions will get in touch using the details you leave — age and ID are confirmed in person at the interview.', ja: 'ここでそのまま入力して送信できます。受付から、残していただいた連絡先にご連絡します。年齢と身分は面接のときに確認します。' }],
            src: 'https://tally.so/embed/7XKElL?alignLeft=1&hideTitle=1&transparentBackground=1' } },
        { id: 'papers', r: [858, 550, 112, 45], label: { zh: '櫃台上的報名表', en: 'Forms on the desk', ja: 'カウンターの応募用紙' },
          panel: { type: 'doc', title: { zh: '招募條件', en: 'Requirements', ja: '募集要項' },
            list: [
              { zh: '年滿 16 歲以上', en: '16 or older', ja: '16歳以上' },
              { zh: '工作地點：私立希恩絲學院 女僕研究社', en: 'Workplace: Science Academy — After-School Maid Club', ja: '勤務地：私立希恩絲学院 メイド研究会' },
              { zh: '工作內容：外場服務、表演服務、拍立得服務', en: 'Duties: floor service, performances, polaroid service', ja: '仕事内容：ホール接客、パフォーマンス、チェキ撮影' },
              { zh: '工作報酬：面議', en: 'Pay: negotiable', ja: '報酬：面談のうえ決定' },
              { zh: '沒有經驗也可以！有入學培訓，幫助大家進入狀態。', en: 'No experience? No problem! Entry training helps everyone settle in.', ja: '未経験でも大丈夫！入学研修があるので、安心してスタートできます。' },
              { zh: '聯絡招生處：yume.verse.studio@gmail.com', en: 'Contact admissions: yume.verse.studio@gmail.com', ja: '入学受付への連絡：yume.verse.studio@gmail.com' },
            ],
            actions: [{ label: { zh: '去投單', en: 'Apply', ja: '応募する' }, spot: 'box' }] } },
        { id: 'mannequin', r: [25, 318, 155, 440], label: { zh: '學院女僕制服', en: 'Academy maid uniform', ja: '学院のメイド服' },
          panel: { type: 'doc', title: { zh: '女僕制服設計', en: 'The maid uniform', ja: 'メイド制服デザイン' },
            body: [{ zh: '穿上女僕裝工作，是不是許多女孩子心裡偷偷藏著的夢想？在希恩絲學院，這個夢想有確切的模樣——藏青色的大蝴蝶結、領口正中的校徽胸針、腰封上的四顆金鈕，還有圍裙左下角大大的校徽。穿上它的那一天，妳就是學院的一員了。', en: 'Working in a maid outfit is a quiet dream for many girls, isn’t it? At Science Academy that dream has a definite shape — a big navy bow, the crest brooch at the centre of the collar, four gold buttons on the waist cincher, and the large crest on the lower-left of the apron. The day you put it on, you are one of the academy.', ja: 'メイド服で働くのは、多くの女の子のひそかな夢ですよね。希恩絲学院では、その夢に決まった形があります——大きな紺のリボン、襟の真ん中の校章ブローチ、ウエストの4つの金のボタン、エプロンの左下の大きな校章。袖を通した日、あなたは学院の一員です。' }, { zh: '制服由學院提供，上班時更換。請自備白色長襪、白色蓬裙與黑色小皮鞋。', en: 'The uniform is provided by the academy and changed into during shifts. Please bring your own white long socks, a white petticoat and black leather shoes.', ja: '制服は学院が貸与し、勤務中に着替えます。白いロングソックス、白いパニエ、黒い革靴はご用意ください。' }] } },
        { id: 'bell', r: [650, 527, 72, 58], label: { zh: '櫃台鈴', en: 'Desk bell', ja: '呼び鈴' },
          panel: { type: 'doc', sfx: 'bell', title: { zh: '櫃台鈴', en: 'Desk bell', ja: '呼び鈴' },
            body: [{ zh: '叮噹——招生處聽見了！招募條件與聯絡方式，都整理在櫃台上的報名表裡。', en: 'Ding — admissions heard you! Requirements and contact details are all on the forms on the desk.', ja: 'チーン——受付に聞こえたよ！募集要項と連絡先は、カウンターの応募用紙にまとめてあります。' }],
            actions: [{ label: { zh: '看招募條件', en: 'See the requirements', ja: '募集要項を見る' }, spot: 'papers' }] } },
        { id: 'brochure', r: [1412, 378, 213, 330], label: { zh: '招生簡介', en: 'Brochures', ja: 'パンフレット' },
          panel: { type: 'doc', title: { zh: '常見問題', en: 'FAQ', ja: 'よくある質問' },
            qa: [
              { q: { zh: '幾歲可以應徵？', en: 'How old do I need to be?', ja: '何歳から応募できる？' }, a: { zh: '年滿 16 歲就可以投單。', en: 'You can apply from age 16.', ja: '16歳から応募できます。' } },
              { q: { zh: '沒有經驗可以嗎？', en: 'Do I need experience?', ja: '未経験でも大丈夫？' }, a: { zh: '可以！沒有經驗完全沒問題。', en: 'Yes — no experience is no problem at all.', ja: '大丈夫です！未経験でもまったく問題ありません。' } },
              { q: { zh: '入學前會有培訓嗎？', en: 'Is there training before I start?', ja: '入る前に研修はある？' }, a: { zh: '會的。錄取後、正式入學前，學院會安排入學培訓，幫助大家進入狀態。', en: 'Yes. After you are accepted and before your first day, the academy runs entry training to help everyone settle in.', ja: 'あります。採用後、正式な入学の前に研修を行い、みんなが慣れるまでサポートします。' } },
              { q: { zh: '可以兼職嗎？', en: 'Can I do this part-time?', ja: 'アルバイトでもいい？' }, a: { zh: '可以兼職！', en: 'Part-time is welcome!', ja: 'アルバイトOKです！' } },
              { q: { zh: '制服要自己準備嗎？', en: 'Do I need my own uniform?', ja: '制服は自分で用意するの？' }, a: { zh: '制服由學院提供。只要自備白色長襪、白色蓬裙與黑色小皮鞋。', en: 'The academy provides the uniform. Just bring white long socks, a white petticoat and black leather shoes.', ja: '制服は学院が貸与します。白いロングソックス、白いパニエ、黒い革靴だけご用意ください。' } },
              { q: { zh: '要怎麼應徵？', en: 'How do I apply?', ja: '応募方法は？' }, a: { zh: '點招生處的投單箱，前往應徵頁面填寫送出就可以了。', en: 'Tap the application box in admissions and send the form on the application page.', ja: '入学受付の投函箱から応募ページへ進み、フォームを送信してください。' } }
            ] } },
      ]
    },

     
    discipline: {
      tourSpots: ['n1', 'clock', 'hourglass', 'cabinet'],   // 學院導覽「這裡可以看」
      head: 'left',
      building: 'vault', base: [1671, 941],
      chars: [{ src: 'assets/img/maid_rulebook.webp', ar: 0.444, x: 1398, y: 896, h: 579, from: 'r',
        line: { zh: '風紀室裡要輕聲細語喔。校規都在這本手冊裡。', en: 'Soft voices in the Discipline Office, please. All the rules are in this book.', ja: '風紀委員室ではお静かに。校則はこの手帳の中だよ。' },
        actions: [{ label: { zh: '看規則手冊', en: 'Read the rule book', ja: '規則の本を見る' }, spot: 'book' }] }],
      scene: { src: 'assets/img/room_discipline-1280.webp', srcLarge: 'assets/img/room_discipline.webp', width: 1671, height: 941,
        alt: { zh: '風紀室室內：牆上三張告示、厚重辦公桌、規則手冊、沙漏、臂章與掛鐘', en: 'Discipline office: three notices on the board, a heavy desk with rule book, hourglass and armbands, wall clock', ja: '風紀委員室：掲示板の3枚の掲示、重厚な机、規則の本、砂時計、腕章、掛け時計' } },
      name: { zh: '風紀室', en: 'Discipline Office', ja: '風紀委員室' },
      role: { zh: '學校規定', en: 'House rules', ja: '学院のきまり' },
      lead: { zh: '來學院之前，先看看牆上的三張告示吧。', en: 'Before your visit, please read the three notices on the wall.', ja: 'ご来校の前に、壁の3枚の掲示を読んでね。' },
      info: [{ zh: '學院的規定都在這裡。入社之前，先把規則看一遍。', en: 'All the academy’s rules are here. Before you step in, please read them once.', ja: '学院のきまりは、すべてここにあります。入校の前に、まず規則に目を通してください。' }],
      spots: [
        { id: 'n1', r: [617, 225, 142, 200], label: { zh: '告示一：店內規則', en: 'Notice 1: In the shop', ja: '掲示1：店内のきまり' },
          panel: { type: 'doc', paper: true, title: { zh: '告示一　店內規則', en: 'Notice 1 — In the shop', ja: '掲示1　店内のきまり' },
            list: [
              { zh: '請勿觸碰女僕與工作人員', en: 'Please do not touch maids or staff', ja: 'メイド・スタッフへのお触りは禁止です' },
              { zh: '請勿索取私人聯絡方式', en: 'Please do not ask for personal contact details', ja: '個人の連絡先は聞かないでください' },
              { zh: '請勿在店外等候或跟隨工作人員', en: 'Please do not wait outside for or follow staff', ja: '店外での待ち伏せ・つきまといは禁止です' },
              { zh: '請遵守用餐時間', en: 'Please keep to your seating time', ja: '利用時間を守ってください' },
              { zh: '可以拍攝自己的餐點', en: 'Photos of your own food are welcome', ja: 'ご自身のお料理の撮影はOK' },
              { zh: '全店禁止使用閃光燈拍攝', en: 'No flash photography anywhere in the academy', ja: '館内はフラッシュ撮影禁止です' },
              { zh: '店內禁止拍攝女僕與工作人員；想合照請使用拍立得服務', en: 'No photos of maids or staff; for a photo together, use the polaroid service', ja: 'メイド・スタッフの撮影は禁止。一緒に撮りたいときはチェキをどうぞ' },
              { zh: '請勿拍攝其他客人', en: 'Please do not photograph other guests', ja: '他のお客さまは撮らないでください' }
            ] } },
        { id: 'n2', r: [803, 225, 145, 200], label: { zh: '告示二：違規處理', en: 'Notice 2: If rules are broken', ja: '掲示2：違反したとき' },
          panel: { type: 'doc', paper: true, title: { zh: '告示二　違規處理', en: 'Notice 2 — If rules are broken', ja: '掲示2　違反したとき' },
            list: [
              { zh: '第一次：風紀委員提醒', en: 'First time: a reminder from staff', ja: '1回目：風紀委員から注意' },
              { zh: '再次違規：請離店', en: 'Again: asked to leave', ja: '2回目：ご退店いただきます' },
              { zh: '情節嚴重：謝絕再次入社', en: 'Serious cases: no return to the academy', ja: '悪質な場合：今後の入社をお断りします' }
            ] } },
        { id: 'n3', r: [992, 225, 145, 200], label: { zh: '告示三：出禁名單', en: 'Notice 3: No-entry list', ja: '掲示3：出入禁止リスト' },
          panel: { type: 'doc', paper: true, title: { zh: '告示三　出禁名單', en: 'Notice 3 — No-entry list', ja: '掲示3　出入禁止リスト' },
            body: [
              { zh: '為維護安全及優質的校園環境，希恩絲學院對下列主人／大小姐謝絕招待。本名單依各店家公開公告整理，僅列暱稱，不另述事由。', en: 'To keep the academy safe and welcoming, Science Academy does not receive the following masters and mistresses. This list is compiled from the public notices of other shops — nicknames only, with no reasons stated.', ja: '安全で心地よい学院のため、下記のご主人様・お嬢様のご入校をお断りしています。各店の公開公告をもとに、ニックネームのみを掲載しています（理由は記していません）。' },
              { zh: '星魂（傑克）、良政、澤拉圖、巴那、小羽、關宇、文華、月（tsuki）、Kiora、伍O殷、毛怪、小翔、腫泡泡、陳若天、小安、醫生、Abby Gu、Jia Qi、咩噗、芋圓、家軒、雪（阿雪）、黃x銘、老賴主人、曉林、思思、官若、黑豬、肥奴、林先生、BC、松永、RAISON、爹爹、安澄、小宇、脆脆、Mio、煙斗、雷姆、河景、判官、梁先生、飛鳥、阿元、奧斯卡、Joe、兔兔、萌萌、KEN（吉伊）、盤子、yi（問問）、奕暈、路西法、述月、ZET、維克、月、企鵝、KoKo、寶哥、ALBERT、建建、貝倫、小宴、琴、Ken、Jason、夜赫、蘇打、小銘、小白/Yuki、小X態' }
            ],
            note: { zh: '若您認為名單誤列，可以申請特別許可進入學院：學院收到申請後會向原店家查證，申訴屬實者會給予特別許可。', en: 'If you believe you were listed by mistake, you may apply for special permission to enter: the academy will verify with the original shop, and a justified appeal will be granted special permission.', ja: '誤って掲載されたと思われる方は、特別許可を申請できます。学院が元の店に確認し、正当な場合は特別許可を出します。' },
            actions: [{ label: { zh: '申請特別許可', en: 'Apply for special permission', ja: '特別許可を申請する' }, url: 'https://sci-maid.moe/appeal' }] } },
        { id: 'book', r: [478, 592, 290, 82], label: { zh: '規則手冊', en: 'Rule book', ja: '規則の本' },
          panel: { type: 'doc', title: { zh: '校規全文', en: 'Full rules', ja: '校則全文' },
            body: [{ zh: '希恩絲學院的校規全文。來訪的每位主人、大小姐，都請先讀過一遍喔。', en: 'The full academy rules. Masters and mistresses, please read them once before you settle in.', ja: '希恩絲学院の校則全文です。ご来校のご主人様・お嬢様は、まず一読をお願いします。' }],
            list: [
              { zh: '規則一・保持距離：在學院裡，所有的接觸都由女僕主動；來賓的手，請留在故事之外。請勿觸碰社員的身體、頭髮與制服；只要社員覺得不舒服，互動會立即停止，且不退費。', en: 'Rule 1 — Keep your distance: in the academy, all contact is initiated by the maids; guests’ hands stay outside the story. Never touch a maid’s body, hair or uniform; if she feels uncomfortable, the interaction stops at once, with no refund.', ja: '規則一・距離を守る：学院では、すべての接触はメイドから。ご主人様・お嬢様の手は、物語の外に置いてください。メイドの体、髪、制服に触れないでください。メイドが不快に感じたら、その場で交流は終了し、返金もありません。' },
              { zh: '規則二・不問私事：請勿索取或交換社員的私人聯絡方式，也請勿追問社員的私人生活。', en: 'Rule 2 — No private questions: do not ask for or exchange personal contact details, and do not pry into a maid’s private life.', ja: '規則二・私事は聞かない：個人的な連絡先を聞いたり交換したりしないでください。メイドの私生活を詮索するのも禁止です。' },
              { zh: '規則三・禁止私約：私下邀約社員外出、在社外等候或跟隨社員，都是校規大忌。社員不會赴任何私下邀約。', en: 'Rule 3 — No private dates: inviting a maid out privately, waiting for her outside, or following her is strictly against the rules. Maids never accept private invitations.', ja: '規則三・私的な誘い禁止：メイドを個人的に誘うこと、出待ちやつきまといは校則違反です。メイドが私的な誘いを受けることはありません。' },
              { zh: '規則四・拍照守則：可以拍自己的餐點與店內佈置；禁止拍攝社員與其他客人。想和社員合照，請使用拍立得服務。', en: 'Rule 4 — Photos: your own food and the room décor are fine; never photograph maids or other guests. For a photo together, please use the polaroid service.', ja: '規則四・撮影のきまり：ご自身のお料理と店内の撮影はOK。メイドと他のご主人様・お嬢様の撮影は禁止です。一緒に撮りたいときはチェキをご利用ください。' },
              { zh: '規則五・禁止閃光燈：全店禁止閃光燈拍攝，也不可以使用補光燈與腳架。', en: 'Rule 5 — No flash: flash photography is banned throughout the academy, as are light panels and tripods.', ja: '規則五・フラッシュ禁止：館内はフラッシュ撮影禁止。照明機材と三脚の使用も禁止です。' },
              { zh: '規則六・禁止錄影錄音：店內禁止錄影、錄音與直播；手機請調成靜音。', en: 'Rule 6 — No recording: video recording, audio recording and livestreaming are not allowed. Please keep phones on silent.', ja: '規則六・録画録音禁止：館内の録画、録音、配信は禁止です。携帯はマナーモードでお願いします。' },
              { zh: '規則七・禮物守則：請勿贈送現金、禮券與貴重禮物。手寫信與小點心請交給櫃台，由學院轉交。', en: 'Rule 7 — Gifts: please do not give cash, gift vouchers or expensive gifts. Handwritten letters and small sweets can be left at the counter for us to pass on.', ja: '規則七・贈り物：現金、商品券、高価な贈り物はご遠慮ください。手紙と小さなお菓子は受付でお預かりし、学院から渡します。' },
              { zh: '規則八・好感度禮儀：好感度是社員的心意，由社員決定給不給、給多少；請勿以消費金額要求好感或特殊待遇，也請勿比較社員。', en: 'Rule 8 — Affection etiquette: affection points are a maid’s to give — she decides whether, and how much. Never demand affection or special treatment based on spending, and never compare maids.', ja: '規則八・好感度の作法：好感度はメイドの気持ちです。あげるかどうか、どれだけあげるかはメイドが決めます。消費額で好感度や特別扱いを求めたり、メイド同士を比べたりしないでください。' },
              { zh: '規則九・衣著與行李：穿 Cosplay 來訪很歡迎，但入社後請勿隨意走動，在座位上欣賞就好；大型道具與行李請寄放門口。', en: 'Rule 9 — Dress & belongings: cosplay visits are welcome, but once inside, please stay at your seat rather than wandering; large props and luggage go at the entrance.', ja: '規則九・服装と持ち物：コスプレでのご来校も歓迎です。ただし入校後は歩き回らず、ご自身の席でお楽しみください。大きな道具と荷物は入口でお預かりします。' },
              { zh: '規則十・座位時間：每次入座 90 分鐘。請勿佔用他人座位、躺臥或在店內睡覺。', en: 'Rule 10 — Seating time: 90 minutes per seating. Please do not take others’ seats, lie down, or sleep in the academy.', ja: '規則十・利用時間：1回90分です。他の方の席の使用、横になること、居眠りはご遠慮ください。' },
              { zh: '規則十一・飲食守則：可以自帶外食，不收清潔費，吃完請自己整理；禁止攜帶酒類與味道過重的食物。', en: 'Rule 11 — Food & drink: outside food is welcome, with no cleaning fee — please tidy up after yourself. Alcohol and strongly-smelling food are not allowed.', ja: '規則十一・飲食：持ち込みOK、清掃費も不要です。食べ終わったらご自身で片付けてください。お酒と匂いの強い食べ物は持ち込み禁止です。' },
              { zh: '規則十二・彼此尊重：請勿大聲喧嘩、騷擾其他客人，或對社員說出冒犯、歧視與性騷擾的言語。讓每個人都能安心享受放課後。', en: 'Rule 12 — Respect: no loud disturbance, no harassing other guests, and no offensive, discriminatory or sexually harassing words to maids. Let everyone enjoy their after-school hour in peace.', ja: '規則十二・互いへの敬意：大声で騒ぐこと、他のご主人様・お嬢様への迷惑行為、メイドへの暴言・差別・セクハラ発言は禁止です。みんなが安心して放課後を楽しめますように。' }
            ],
            note: { zh: '違反校規時：第一次由風紀委員提醒，再次違規請離社，情節嚴重者謝絕再次入社。', en: 'If rules are broken: a reminder the first time, then you will be asked to leave; serious cases will not be readmitted.', ja: '違反したとき：1回目は風紀委員から注意、2回目はご退社いただきます。悪質な場合は今後の入社をお断りします。' } } },
        { id: 'hourglass', r: [1003, 532, 88, 145], label: { zh: '沙漏', en: 'Hourglass', ja: '砂時計' },
          panel: { type: 'doc', title: { zh: '用餐時間', en: 'Seating time', ja: '利用時間' },
            body: [{ zh: '每次入座時間：90 分鐘。時間快到時，女僕會先提醒你。', en: 'Seating time: 90 minutes. A maid will let you know before time is up.', ja: '1回のご利用時間：90分。終了前にメイドがお知らせします。' }] } },
        { id: 'clock', r: [1362, 268, 145, 155], mk: [50, 5], label: { zh: '掛鐘', en: 'Wall clock', ja: '掛け時計' },
          panel: { type: 'doc', title: { zh: '營業時間', en: 'Opening hours', ja: '営業時間' },
            list: [{ zh: '營業時間：每日 13:00–22:00', en: 'Hours: 13:00–22:00, every day', ja: '営業時間：毎日 13:00–22:00' }, { zh: '公休日：無，週一至週日皆營業', en: 'Closed: none — open seven days a week', ja: '定休日：なし（月曜から日曜まで毎日営業）' }] } },
        { id: 'cabinet', r: [230, 213, 255, 455], label: { zh: '制服櫃', en: 'Uniform cabinet', ja: '制服の棚' },
          panel: { type: 'doc', title: { zh: '服裝與攜帶物品', en: 'Dress & belongings', ja: '服装と持ち物' },
            list: [{ zh: '一般服裝即可入場', en: 'Everyday clothes are fine', ja: '普段着でご来店いただけます' }, { zh: 'Cosplay 入社：可以穿 Cosplay 來玩，但入社後請勿隨意走動，在自己的座位欣賞就好', en: 'Cosplay: welcome — but once inside, please stay at your seat instead of wandering', ja: 'コスプレ入校：OK。ただし入校後は歩き回らず、ご自身の席でお楽しみください' }, { zh: '拍攝：全店禁止閃光燈', en: 'Photography: no flash anywhere in the academy', ja: '撮影：館内はフラッシュ禁止' }, { zh: '大型道具：請寄放在門口', en: 'Large props: please leave them at the entrance', ja: '大きな道具：入口でお預かりします' }, { zh: '外食：可以自帶餐點，女僕還能為餐點施魔法', en: 'Outside food: you may bring your own — a maid can even cast a spell on it', ja: '持ち込み：OK。メイドがおまじないをかけることもできます' }] } }
      ]
    },

     
    news: {
      tourSpots: ['paper', 'camera', 'polaroid'],   // 學院導覽「這裡可以看」
      building: 'vault', base: [1672, 941], head: 'right',
      chars: [{ src: 'assets/img/maid_wink.webp', ar: 0.479, x: 300, y: 899, h: 642, from: 'l', bub: [150, 130],
        line: { zh: '最新消息都貼在牆上囉！', en: 'All the latest news is up on the wall!', ja: '最新ニュースは壁に貼ってあるよ！' },
        actions: [{ label: { zh: '看照片牆', en: 'Photo wall', ja: '写真ボード' }, spot: 'ig0' }, { label: { zh: '最新消息', en: 'Latest news', ja: 'お知らせ' }, spot: 'paper' }] }],
      scene: { src: 'assets/img/room_news-1280.webp', srcLarge: 'assets/img/room_news.webp', width: 1672, height: 941,
        alt: { zh: '新聞室室內：九宮格照片牆、相機、報紙、拍立得與印刷機', en: 'Newsroom: a 3×3 photo wall, camera, newspapers, polaroids and a printing press', ja: '新聞部室：3×3の写真ボード、カメラ、新聞、チェキ、印刷機' } },
      name: { zh: '新聞室', en: 'Newsroom', ja: '新聞部室' },
      role: { zh: '學院新聞・IG', en: 'News & Instagram', ja: 'ニュース・Instagram' },
      lead: { zh: '牆上的九張照片，是學院最新的消息。', en: 'The nine photos on the wall are the latest from the academy.', ja: '壁の9枚の写真が、学院のいちばん新しいお知らせです。' },
      info: [{ zh: '學院的最新消息都在這裡。報紙、照片牆，都是學院最近發生的事。', en: 'All the academy’s latest news is here — the newspapers and the photo wall are everything that has been happening lately.', ja: '学院の最新ニュースは、すべてここにあります。新聞も写真ボードも、最近の学院の出来事ばかりです。' }],
      
      ig: {
        handle: '@sci.maid', url: 'https://www.instagram.com/sci.maid/',
        frames: [[640, 105, 93, 95], [789, 105, 93, 95], [938, 105, 93, 95], [640, 239, 93, 95], [789, 239, 93, 95], [938, 239, 93, 95], [640, 373, 93, 95], [789, 373, 93, 95], [938, 373, 93, 95]],
        posts: [
          { img: 'assets/img/ig-01.webp', date: '2026.12.27', url: 'https://www.instagram.com/p/DhcHxY2iQbf/', cap: { zh: "學院的大家：れいな，喜歡旅遊、逛街、玩遊戲與聽歌，可愛氣質型，夢想是賺很多錢環遊世界", en: "Everyone at the Academy: Reina, who loves travelling, shopping, gaming and music — the cute, elegant type, dreaming of earning lots of money to travel the world", ja: "学院のみんな：れいな、旅行・買い物・ゲーム・音楽が好きな可愛い気品タイプ、夢はたくさん稼いで世界を旅すること" }, full: { zh: "✦ 學院的大家 ✦\n\n主人、大小姐好，我是れいな\n喜歡旅遊、逛街，也喜歡玩遊戲、聽歌\n我的路線是可愛氣質型\n夢想是可以賺很多錢然後環遊世界\n因為喜歡聽日文歌，喜歡跟主人多聊聊有關的音樂\n放課後，來教室找我吧 ♡\n\n🎂 12/06・射手座\n興趣｜旅遊、逛街、玩遊戲、聽歌\n@sci.maid.reina 在學中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #れいな", en: "✦ Everyone at the Academy ✦\n\nHello, masters and young ladies, I'm Reina\nI love travelling and shopping, and I also love playing games and listening to music\nMy style is the cute and elegant type\nMy dream is to earn lots of money and travel around the world\nBecause I love listening to Japanese songs, I'd love to chat with you more about music\nAfter school, come and find me in the classroom ♡\n\n🎂 12/06 · Sagittarius\nInterests | travelling, shopping, playing games, listening to music\n@sci.maid.reina currently enrolled\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #れいな", ja: "✦ 学院のみんな ✦\n\nご主人様、お嬢様、こんにちは、れいなです\n旅行と買い物が好きで、ゲームや音楽も好きです\n私の路線は可愛い気品タイプ\n夢はたくさんお金を稼いで世界中を旅すること\n日本語の歌を聴くのが好きなので、ご主人様ともっと音楽の話がしたいです\n放課後、教室に私を探しに来てくださいね ♡\n\n🎂 12/06・射手座\n趣味｜旅行、買い物、ゲーム、音楽\n@sci.maid.reina 在学中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #れいな" } },
          { img: 'assets/img/ig-02.webp', date: '2026.12.26', url: 'https://www.instagram.com/p/DhNHN4_k0ME/', cap: { zh: "學院的大家：えみり，喜歡粉色與一切萌萌的事物，擅長傾聽，想成為閃閃發光、被大家注視的人", en: "Everyone at the Academy: Emiri, who loves pink and everything cute and moe, is a good listener, and wants to become someone who sparkles and is watched by everyone", ja: "学院のみんな：えみり、ピンクと萌え萌えなもの全部が好きで、話を聞くのが得意、キラキラ輝いてみんなに注目される人になりたい" }, full: { zh: "✦ 學院的大家 ✦\n\n主人、大小姐好呀～我是えみり(՞o̴̶̷⩊o̴̶̷՞)♡\n喜歡粉色喜歡一切萌萌的事物💕\n擅長傾聽，有任何事情都可以和我分享呀我希望能夠為主人和大小姐帶來溫暖的感覺っ ̫ ‹ ᐝ\n目標是成為能閃閃發光、被大家注視的人！\n可以來教室再多了解Emiri一些嘛 Emiri也想知道關於你的一切⋯！( ࠫ⁃̀⩊⁃́ ࠫ )✧\n\n🎂 11/28・射手座\n興趣｜畫畫、跳舞、觀察人類\n@sci.maid.emiri1 在學中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #えみり", en: "✦ Everyone at the Academy ✦\n\nHello, masters and young ladies~ I'm Emiri (՞o̴̶̷⩊o̴̶̷՞)♡\nI love pink and everything cute and moe 💕\nI'm good at listening — you can share anything with me, and I hope I can bring masters and young ladies a warm feeling っ ̫ ‹ ᐝ\nMy goal is to become someone who sparkles and is watched by everyone!\nCan you come to the classroom and get to know Emiri a little more? Emiri wants to know everything about you too...! ( ࠫ⁃̀⩊⁃́ ࠫ )✧\n\n🎂 11/28 · Sagittarius\nInterests | drawing, dancing, observing humans\n@sci.maid.emiri1 currently enrolled\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #えみり", ja: "✦ 学院のみんな ✦\n\nご主人様、お嬢様、こんにちは～えみりです(՞o̴̶̷⩊o̴̶̷՞)♡\nピンクが好きで、萌え萌えなもの全部が好きです💕\n話を聞くのが得意で、どんなことでも私に話してくださいね、ご主人様とお嬢様に温かい気持ちを届けられますようにっ ̫ ‹ ᐝ\n目標はキラキラ輝いて、みんなに注目される人になること！\n教室に来て、えみりのことをもっと知ってくれますか？えみりもあなたのこと全部知りたいの…！( ࠫ⁃̀⩊⁃́ ࠫ )✧\n\n🎂 11/28・射手座\n趣味｜絵を描くこと、ダンス、人間観察\n@sci.maid.emiri1 在学中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #えみり" } },
          { img: 'assets/img/ig-03.webp', date: '2026.12.25', url: 'https://www.instagram.com/p/DhNHKsEEwzR/', cap: { zh: "學院的大家：はか，貓貓反差感風格，平常酷酷的、笑起來又不一樣，想成為被大家喜歡的人", en: "Everyone at the Academy: Haka, with a cat-like gap charm — cool most of the time, different when she smiles, and hoping to become someone everyone loves", ja: "学院のみんな：はか、猫みたいなギャップのあるスタイルで、普段はクールなのに笑うとまた違って、みんなに愛される人になりたい" }, full: { zh: "✦ 學院的大家 ✦\n\n主人、大小姐好，我是はか\n我的風格是貓貓的反差感\n平常酷酷的，笑起來又不一樣\n希望能帶給大家幸福跟快樂\n想成為被大家喜歡的人，放課後見 ♡\n\n🎂 10/17・天秤座\n興趣｜跳舞\n@sci.maid.haka 在學中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #はか", en: "✦ Everyone at the Academy ✦\n\nHello, masters and young ladies, I'm Haka\nMy style is a cat-like gap charm\nI'm cool most of the time, but different when I smile\nI hope I can bring everyone happiness and joy\nI want to become someone everyone loves — see you after school ♡\n\n🎂 10/17 · Libra\nInterest | dancing\n@sci.maid.haka currently enrolled\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #はか", ja: "✦ 学院のみんな ✦\n\nご主人様、お嬢様、こんにちは、はかです\n私のスタイルは猫みたいなギャップ感です\n普段はクールなのに、笑うとまた違います\nみんなに幸せと楽しさを届けられますように\nみんなに愛される人になりたいです、放課後に会いましょう ♡\n\n🎂 10/17・天秤座\n趣味｜ダンス\n@sci.maid.haka 在学中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #はか" } },
          { img: 'assets/img/ig-04.webp', date: '2026.12.24', url: 'https://www.instagram.com/p/DhM_SpdDuiV/', cap: { zh: "學院的大家：りりか，喜歡寶可夢與可愛小動物，氣質甜美的陪伴傾聽型女僕，心事都可以慢慢跟她說", en: "Everyone at the Academy: Ririka, who loves Pokémon and cute little animals — an elegant, sweet companion-listener maid you can slowly tell anything on your mind", ja: "学院のみんな：りりか、ポケモンと可愛い小動物が好きな、気品があって甘い陪伴傾聴タイプのメイド、心の内はゆっくり話してね" }, full: { zh: "✦ 學院的大家 ✦\n\n主人、大小姐好，我是りりか\n我喜歡寶可夢和可愛的小動物\n興趣是玩手遊跟跑咖\n我是氣質甜美、陪伴傾聽型的女僕\n有什麼心事都可以慢慢跟我說\n希望有一天，能站在舞台上表演給大家看\n在教室等你們 ♡\n\n🎂 01/22・水瓶座\n興趣｜插畫、玩手遊、跑咖\n@sci.maid.ririka 在學中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #りりか", en: "✦ Everyone at the Academy ✦\n\nHello, masters and young ladies, I'm Ririka\nI love Pokémon and cute little animals\nMy interests are playing mobile games and café-hopping\nI'm an elegant, sweet maid of the companion-and-listener type\nWhatever is on your mind, you can slowly tell me\nI hope that one day I can stand on a stage and perform for everyone\nI'll be waiting for you in the classroom ♡\n\n🎂 01/22 · Aquarius\nInterests | illustration, playing mobile games, café-hopping\n@sci.maid.ririka currently enrolled\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #りりか", ja: "✦ 学院のみんな ✦\n\nご主人様、お嬢様、こんにちは、りりかです\nポケモンと可愛い小動物が好きです\n趣味はスマホゲームとカフェ巡り\n気品があって甘い、寄り添って話を聞くタイプのメイドです\n心に抱えていることは何でも、ゆっくり私に話してください\nいつかステージに立って、みんなにパフォーマンスを見せられますように\n教室でお待ちしています ♡\n\n🎂 01/22・水瓶座\n趣味｜イラスト、スマホゲーム、カフェ巡り\n@sci.maid.ririka 在学中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #りりか" } },
          { img: 'assets/img/ig-05.webp', date: '2026.12.23', url: 'https://www.instagram.com/p/DhMtqE2k-s4/', cap: { zh: "學院的大家：りんね，喜歡占卜與跳舞，活潑開朗的占卜系女僕，想替你抽牌看運勢", en: "Everyone at the Academy: Rinne, a lively, cheerful fortune-telling maid who loves fortune-telling and dancing and wants to draw a card to read your fortune", ja: "学院のみんな：りんね、占いとダンスが好きな明るく活発な占い系メイド、カードを引いて今日の運勢を占いたい" }, full: { zh: "✦ 學院的大家 ✦\n\n主人、大小姐好，我是りんね\n喜歡占卜，也喜歡跳舞\n我是活潑開朗的占卜系女僕\n想替你抽一張牌，看看今天的運勢嗎\n夢想是穿上更多可愛的制服\n放課後，來教室找我玩 ♡\n\n🎂 12/08・射手座\n興趣｜占卜、跳舞\n@sci.maid.rinne 在學中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #りんね", en: "✦ Everyone at the Academy ✦\n\nHello, masters and young ladies, I'm Rinne\nI love fortune-telling, and I also love dancing\nI'm a lively and cheerful fortune-telling maid\nWould you like me to draw a card for you and see today's fortune?\nMy dream is to wear even more cute uniforms\nAfter school, come and play with me in the classroom ♡\n\n🎂 12/08 · Sagittarius\nInterests | fortune-telling, dancing\n@sci.maid.rinne currently enrolled\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #りんね", ja: "✦ 学院のみんな ✦\n\nご主人様、お嬢様、こんにちは、りんねです\n占いが好きで、ダンスも好きです\n明るく活発な占い系メイドです\nあなたのためにカードを一枚引いて、今日の運勢を占ってみませんか\n夢はもっとたくさんの可愛い制服を着ること\n放課後、教室に遊びに来てください ♡\n\n🎂 12/08・射手座\n趣味｜占い、ダンス\n@sci.maid.rinne 在学中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #りんね" } },
          { img: 'assets/img/ig-06.webp', date: '2026.12.22', url: 'https://www.instagram.com/p/DhMlIFYj7iA/', cap: { zh: "學院的大家：れん，喜歡探店拍照、打遊戲與打扮，希望大家記住她的名字", en: "Everyone at the Academy: Ren, who loves visiting shops for photos, gaming and dressing up, and hopes everyone will know her name", ja: "学院のみんな：れん、お店巡り撮影・ゲーム・おしゃれが好きで、みんなに名前を知ってほしい" }, full: { zh: "✦ 學院的大家 ✦\n\n主人、大小姐好.ᐟ.ᐟれん醬來到希恩絲和大家見面嚕\n窩喜歡探店拍照、打遊戲跟裝潢自己\n會認真回覆大家ㄉ每一篇 REPO也會用心經營！\n希望有一天大家都會知道我的名字.ᐟ♡\n先來教室跟我變熟吧 ♡\n\n🎂 06/02・雙子座\n興趣｜探店拍照、跳舞、打扮\n@sci.maid.ren 在學中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #れん", en: "✦ Everyone at the Academy ✦\n\nHello, masters and young ladies .ᐟ.ᐟ Ren-chan has come to Science Academy to meet everyone\nI love visiting shops to take photos, playing games, and dressing myself up\nI will reply earnestly to every single REPO from everyone, and I will put my heart into it too!\nI hope that one day everyone will know my name .ᐟ♡\nCome and get to know me in the classroom first ♡\n\n🎂 06/02 · Gemini\nInterests | visiting shops to take photos, dancing, dressing up\n@sci.maid.ren currently enrolled\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #れん", ja: "✦ 学院のみんな ✦\n\nご主人様、お嬢様、こんにちは.ᐟ.ᐟ れんちゃんが希恩絲にみんなに会いに来ました\nお店巡りをして写真を撮ること、ゲームと自分をおしゃれにすることが好きです\nみんなのREPO一つひとつに真剣に返信しますし、心を込めて頑張ります！\nいつかみんなが私の名前を知ってくれる日が来ますように.ᐟ♡\nまず教室で私と仲良くなりましょう ♡\n\n🎂 06/02・双子座\n趣味｜お店巡り撮影、ダンス、おしゃれ\n@sci.maid.ren 在学中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #れん" } },
          { img: 'assets/img/ig-07.webp', date: '2026.12.21', url: 'https://www.instagram.com/p/DhMgbrKj43s/', cap: { zh: "學院的大家：れい，喜歡畫圖、cosplay 與化妝，相處起來像好朋友", en: "Everyone at the Academy: Rei, who loves drawing, cosplay and makeup, and feels like a good friend to be around", ja: "学院のみんな：れい、絵・コスプレ・メイクが好きで、親友みたいに付き合える" }, full: { zh: "✦ 學院的大家 ✦\n主人、大小姐好！我是れい\n喜歡畫圖、cosplay，還有研究各種化妝\n跟我相處就像好朋友那樣，什麼都和我聊吧✧\n偶爾會有一點中二，到時候還請多多包涵了 ( ˘ ˘̥ )\n希望你每次來到教室都能充飽電、開心回家\n等你來找我玩喔 ♡\n🎂 02/03・水瓶座\n興趣｜畫圖、cosplay、化妝\n@sci.maid.rei 在學中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #れい", en: "✦ Everyone at the Academy ✦\nHello, masters and young ladies! I'm Rei\nI like drawing, cosplay, and researching all kinds of makeup\nBeing around me is just like being with a good friend — talk to me about anything ✧\nI can be a little chuunibyou at times, so please bear with me then ( ˘ ˘̥ )\nI hope that every time you come to the classroom, you can recharge fully and go home happy\nI'll be waiting for you to come and play with me ♡\n🎂 02/03 · Aquarius\nInterests | drawing, cosplay, makeup\n@sci.maid.rei currently enrolled\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #れい", ja: "✦ 学院のみんな ✦\nご主人様、お嬢様、こんにちは！れいです\n絵を描くこと、コスプレ、そして色々なメイクを研究することが好きです\n私と一緒にいると親友といるみたいに、何でも話してください✧\nたまに少し中二病っぽくなることもありますが、そのときはどうかお許しください ( ˘ ˘̥ )\n教室に来るたびにしっかり充電して、笑顔で帰ってもらえますように\n私と遊びに来てくれるのを待っています ♡\n🎂 02/03・水瓶座\n趣味｜絵を描くこと、コスプレ、メイク\n@sci.maid.rei 在学中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #れい" } },
          { img: 'assets/img/ig-08.webp', date: '2026.12.17', url: 'https://www.instagram.com/p/DhB-X1hkwXM/', cap: { zh: "學院的大家：あやね，喜歡畫圖與 cosplay，步調佛系、用心對待每一位來賓", en: "Everyone at the Academy: Ayane, who loves drawing and cosplay, easygoing and attentive to every guest", ja: "学院のみんな：あやね、絵とコスプレが好きで、マイペースに一人ひとりを大切に" }, full: { zh: "✦ 學院的大家 ✦\n主人、大小姐好，我是あやね\n喜歡畫圖，也喜歡 cosplay\n我的步調比較佛系\n但每一位來到教室的你，我都會用心對待\n希望有一天，你會因為是我，而特別來看我 ♡\n\n🎂 09/15・處女座\n興趣｜畫圖、cosplay\n@sci.maid.ayane 在學中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #あやね", en: "✦ Everyone at the Academy ✦\nHello, masters and young ladies, I'm Ayane\nI like drawing, and I also like cosplay\nMy pace is pretty laid-back\nBut I will treat every one of you who comes to the classroom with care\nI hope that one day, you will come to see me especially because it's me ♡\n\n🎂 09/15 · Virgo\nInterests | drawing, cosplay\n@sci.maid.ayane currently enrolled\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #あやね", ja: "✦ 学院のみんな ✦\nご主人様、お嬢様、こんにちは、あやねです\n絵を描くことが好きで、コスプレも好きです\n私のペースはのんびりしています\nでも、教室に来てくれるあなたのことは、一人ひとり大切にします\nいつか、私だからこそ、特別に会いに来てくれる日が来ますように ♡\n\n🎂 09/15・乙女座\n趣味｜絵を描くこと、コスプレ\n@sci.maid.ayane 在学中\n#私立希恩絲學院 #台中女僕咖啡廳 #メイドカフェ #あやね" } },
          { img: 'assets/img/ig-09.webp', date: '2026.12.16', url: 'https://www.instagram.com/p/DhAoCDtDOsl/', cap: { zh: "新生介紹：やき，親民笨蛋路線，幸運物是小熊玩偶", en: "New student intro: Yaki — the friendly, silly type, with a teddy bear as her lucky item", ja: "新入生紹介：やき、親しみやすいおバカタイプ、ラッキーアイテムはクマのぬいぐるみ" }, full: { zh: "✦ 新生介紹 ✦\n\n放課後的教室，來了一位有點笨拙、但很親切的同學——\n\n「大家好，我是やき ♡\n比起氣質路線，我好像更適合親民笨蛋路線\n偶爾會不小心出錯，但聊天就像跟同學一樣自在\n平常最喜歡 cosplay\n目標是累積自己的客群、能獨當一面\n還偷偷希望學院能辦貓貓日\n那天我整天說話都會加『喵』喔」\n\nやき（yaki）\n生日：08.12｜獅子座\n興趣：cosplay\n幸運物：小熊玩偶\n幸運色：薄藤紫\n\n@sci.maid.yaki 在學中\n#私立希恩絲學院 #台中女僕 #女僕介紹 #やき", en: "✦ New Student Introduction ✦\n\nA new classmate has arrived in the after-school classroom — a little clumsy, but very friendly —\n\n“Hello everyone, I'm Yaki ♡\nRather than the elegant type, I think the friendly, silly type suits me better\nI do mess up by accident sometimes, but chatting with me feels as relaxed as talking with a classmate\nMy favourite thing is cosplay\nMy goal is to build up my own following of guests and to be able to stand on my own\nAnd I secretly hope the academy will hold a cat day\nOn that day I'd add ‘meow’ to everything I say, all day long”\n\nYaki (yaki)\nBirthday: 08.12 | Leo\nInterest: cosplay\nLucky item: teddy bear plush\nLucky colour: light wisteria purple\n\n@sci.maid.yaki currently enrolled\n#私立希恩絲學院 #台中女僕 #女僕介紹 #やき", ja: "✦ 新入生紹介 ✦\n\n放課後の教室に、ちょっとどじっ子だけど、とても親しみやすいクラスメートがやってきました——\n\n「みなさん、こんにちは、やきです ♡\n上品なタイプより、親しみやすいおバカタイプの方が私に合っているみたいです\nたまにうっかりミスもしますが、おしゃべりはクラスメートと話すみたいに気楽です\n普段いちばん好きなのはコスプレ\n目標は自分のファンを増やして、一人前になること\nそして、学院で猫の日をやってくれたらいいなと密かに思っています\nその日は一日中、話す言葉に全部『にゃ』をつけます」\n\nやき（yaki）\n誕生日：08.12｜獅子座\n趣味：コスプレ\nラッキーアイテム：クマのぬいぐるみ\nラッキーカラー：薄藤紫\n\n@sci.maid.yaki 在学中\n#私立希恩絲學院 #台中女僕 #女僕介紹 #やき" } }
        ]
      },
      spots: [
        { id: 'paper', r: [793, 563, 168, 78], label: { zh: '報紙：最新消息', en: 'Newspaper: latest news', ja: '新聞：お知らせ' },
          panel: { type: 'threads', paper: true, handle: 'sci.maid', title: { zh: 'Threads 報紙', en: 'The Threads paper', ja: 'Threads 新聞' },
            // 新貼文放最前面，最多 6 則；code 是貼文網址 /post/ 後面那串
            posts: [
              { code: 'DhWx0SQjzJw', date: '2026.12.25', t: { zh: '學院的大家：はか，貓貓的反差感', en: 'Everyone at the Academy: Haka, cool with a catlike twist', ja: '学院のみんな：はか、猫のようなギャップ' } },
              { code: 'DhUQg3diQW6', date: '2026.12.24', t: { zh: '風紀委員會：讓女僕不舒服的言行，零容忍', en: 'Discipline Office: zero tolerance for making maids uncomfortable', ja: '風紀委員会：メイドが嫌がる言動はゼロ・トレランス' } },
              { code: 'DhUMa5OCQwJ', date: '2026.12.24', t: { zh: '學院的大家：りりか，陪伴傾聽型的女僕', en: 'Everyone at the Academy: Ririka, a gentle listener', ja: '学院のみんな：りりか、寄り添う聞き上手' } },
              { code: 'DhRn1GoDLkl', date: '2026.12.23', t: { zh: '學院的大家：りんね，活潑開朗的占卜系女僕', en: 'Everyone at the Academy: Rinne, a cheerful fortune-teller', ja: '学院のみんな：りんね、明るく活発な占い系メイド' } }
            ] } },
        { id: 'camera', r: [450, 550, 95, 75], label: { zh: '相機', en: 'Camera', ja: 'カメラ' },
          panel: { type: 'doc', title: { zh: '採訪與合作', en: 'Press & collaborations', ja: '取材・コラボ' },
            list: [{ zh: '採訪與聯名加盟聯絡：yume.verse.studio@gmail.com', en: 'Press, co-branding & franchising: yume.verse.studio@gmail.com', ja: '取材・コラボ・加盟の連絡先：yume.verse.studio@gmail.com' }] } },
        { id: 'polaroid', r: [1000, 573, 185, 68], label: { zh: '散落的拍立得', en: 'Polaroids', ja: 'チェキ' },
          panel: { type: 'doc', title: { zh: '拍立得', en: 'Polaroids', ja: 'チェキ' },
            list: [{ zh: '拍立得：一張 NT$200，附簡單的單色簽繪', en: 'Polaroid: NT$200 each, with a simple one-colour autograph drawing', ja: 'チェキ：1枚 NT$200、シンプルな単色サイン描き付き' }, { zh: '數位拍：NT$200', en: 'Digital photo: NT$200', ja: 'デジタル撮影：NT$200' }, { zh: '牆拍：NT$300', en: 'Wall photo: NT$300', ja: '壁撮影：NT$300' }],
            actions: [{ label: { zh: '去活動教室看年曆', en: 'See the events calendar', ja: 'イベント教室の年間予定へ' }, go: 'events' }] } },
      ]
    },

     
    library: {
      tourSpots: ['shelves', 'globe', 'banner', 'crystals'],   // 學院導覽「這裡可以看」
      building: 'library', base: [1672, 941],
      chars: [{ src: 'assets/img/maid_book.webp', ar: 0.514, x: 1085, y: 887, h: 559, bub: [90, 120], from: 'r',
        line: { zh: '哇、書頁飛走了……！設定資料在左邊的書架上！', en: 'Whoa, the pages are flying…! The lore books are on the left shelves!', ja: 'わわっ、ページが…！設定資料は左の本棚だよ！' },
        actions: [{ label: { zh: '看設定資料', en: 'Read the lore', ja: '設定資料を見る' }, spot: 'shelves' }] }],
      info: [{ zh: '學院的來歷、世界觀跟傳說，都寫在這裡的書架上。', en: 'The academy’s history, its world and its legends are all written on these shelves.', ja: '学院の来歴も、世界観も、伝説も、ここの本棚に記されています。' }],
      spots: [
        { id: 'shelves', r: [0, 0, 365, 610], label: { zh: '書架', en: 'Bookshelves', ja: '本棚' }, primary: true,
          panel: { type: 'tabs', style: 'books', title: { zh: '學院設定資料', en: 'Academy lore', ja: '学院の設定資料' },
            tabs: [
              { label: { zh: '學院沿革', en: 'History', ja: '学院の沿革' }, body: [{ zh: '希恩絲學院誕生在第二次科學革命之後。那場革命把知識從少數學者與貴族的手中，交回每一個人的手裡——普通市民、工匠、學生，甚至年輕的女僕，都開始有機會參與實驗、發明與研究。', en: 'Science Academy was born after the Second Scientific Revolution — the movement that took knowledge out of the hands of a few scholars and nobles and gave it back to everyone. Ordinary citizens, craftspeople, students, and even young maids began to take part in experiments, inventions and research.', ja: '希恩絲学院は、第二次科学革命のあとに生まれました。その革命は、知識を少数の学者と貴族の手から、すべての人の手へと戻しました。普通の市民、職人、学生、そして若いメイドまでもが、実験や発明、研究に参加できるようになったのです。' }, { zh: '學院就是在這樣的浪潮裡成立的學術機構。學生們在這裡學習科學、天文學、人文哲學與優雅儀態，也透過手工製作、實驗與社團活動，把知識用進日常生活。學院的精神是：讓知識成為每個人的力量，讓好奇心成為探索世界的起點。', en: 'The academy was founded in that tide, as a place where students learn science, astronomy, humanistic philosophy and graceful deportment — and, through making, experiments and club activities, put knowledge to work in daily life. Its spirit: let knowledge become everyone’s strength, and curiosity the starting point of every exploration.', ja: '学院はその流れの中で生まれた学術機関です。学生たちは科学、天文学、人文哲学と優雅な立ち居振る舞いを学び、手作りや実験、部活動を通して知識を日常に活かします。学院の精神は——知識をすべての人の力に、好奇心を世界を探索する出発点に。' }] },
              { label: { zh: '詳細世界觀', en: 'The world in detail', ja: '世界観の詳細' }, body: [{ zh: '希恩絲學院所在的地方，是一個與我們的世界有著相同自然法則、卻走上不同道路的平行世界。這裡沒有經歷工業革命，人類沒有把文明建立在大型機械與電子設備上，而是在漫長的探索裡，發現自然界除了物質與能量，還存在著尚未被完全理解的資訊秩序。', en: 'The academy stands in a parallel world — the same laws of nature as ours, but a different road taken. There was no industrial revolution here. Instead of building civilisation on heavy machinery and electronics, people slowly discovered that nature holds not only matter and energy, but an order of information not yet fully understood.', ja: '希恩絲学院のある場所は、私たちの世界と同じ自然法則を持ちながら、違う道を歩んだ平行世界です。ここでは産業革命が起こらず、人類は文明を大型機械と電子機器の上に築きませんでした。長い探索の中で、自然には物質とエネルギーのほかに、まだ完全には理解されていない情報の秩序があると気づいたのです。' }, { zh: '這個世界最具代表性的技術，叫做「自然演算學」：讓晶體、礦物、植物與菌絲這些天然材料，透過結構、排列與交互作用，形成能處理資訊的系統。它有四大領域——晶體演算學、礦物交互學、生體演算學與複合演算學。而把這套技術推進到彷彿擁有智慧的程度，就是自然智慧：它不是會說話的機器人，也不是螢幕裡的助理，而是融進材料與工具之中的運算。', en: 'Its signature technology is called “Natural Computation”: crystals, minerals, plants and mycelium arranged so their structures and interactions process information. It has four fields — Crystal Computation, Mineral Interactions, Biotic Computation and Composite Computation. Pushed far enough, it becomes Natural Intelligence: not a talking robot, not an assistant on a screen, but computation woven into materials and tools themselves.', ja: 'この世界を代表する技術は「自然演算学」。結晶、鉱物、植物、菌糸といった天然素材が、構造と配列と相互作用によって情報を処理する仕組みです。分野は四つ——結晶演算学、鉱物交互学、生体演算学、複合演算学。そしてこの技術が知性のように振る舞うところまで進んだものが「自然知性」。話すロボットでも、画面の中のアシスタントでもなく、素材と道具の中に溶け込んだ演算です。' }, { zh: '所以這個世界的科技，常常不像科技：一件木製小玩具、一組玻璃器皿、一顆漂亮的水晶，都可能藏著複雜的設計。城市與學院保留著歐洲古典的模樣——石材、木材與玻璃，手稿、書信與圖書館。人們相信，科學與藝術、工藝從來沒有分開過。', en: 'So technology here rarely looks like technology: a small wooden toy, a set of glassware, a beautiful crystal may hide intricate design. Cities and academies keep a classical European face — stone, wood and glass; manuscripts, letters and libraries. Here, science, art and craft were never separate things.', ja: 'だからこの世界の技術は、技術らしく見えないことが多いのです。小さな木のおもちゃ、ガラス器具、美しい水晶の中に、複雑な設計が隠れていることも。街と学院はヨーロッパ古典の姿を保ち——石材、木材、ガラス、手稿、手紙、図書館。科学と芸術と工芸は、ここでは決して分かれていません。' }], actions: [{ label: { zh: '回地球儀看簡介', en: 'Back to the globe', ja: '地球儀の紹介へ' }, spot: 'globe' }] },
              { label: { zh: '自然演算學', en: 'Natural Computation', ja: '自然演算学' }, body: [{ zh: '自然演算學是希恩絲世界的科學根基。這個世界沒有工業革命，人們發現：某些晶體能記住受刺激後的狀態、對訊號產生反應，甚至像生物一樣彼此傳遞訊息——運算不是發生在機器裡，而是發生在材料與自然之中。', en: 'Natural Computation is the scientific foundation of this world. Here there was no industrial revolution; instead, people discovered that certain crystals can remember the state they were stimulated into, react to signals, and even pass messages to one another like living things. Computation does not happen inside machines — it happens in materials and in nature itself.', ja: '自然演算学は、希恩絲の世界の科学の根幹です。この世界に産業革命はなく、人々は発見しました——ある種の結晶は、刺激を受けた状態を記憶し、信号に反応し、生き物のように互いにメッセージを伝え合うことさえできる。演算は機械の中でではなく、素材と自然の中で行われるのです。' }, { zh: '學院的晶體計時器、狀態記憶裝置與自然演算盒，用的都是這門學問。在學院裡，它也化作一套抽卡系統：抽卡蒐集晶體碎片，把碎片合成，就能換到女僕周邊、掛軸、拍立得兌換券等學院收藏。', en: 'The academy’s crystal timers, state-memory devices and natural computation boxes all rest on this science. Within the academy it also takes the form of a gacha system: draw cards to gather crystal shards, synthesize the shards, and exchange them for academy treasures such as maid merchandise, hanging scrolls and polaroid vouchers.', ja: '学院の結晶時計、状態記憶装置、そして自然演算ボックスは、すべてこの学問の応用です。学院の中では、それはガチャシステムにもなっています——ガチャで結晶の欠片を集め、合成することで、メイドグッズや掛け軸、チェキ引換券などの学院の収蔵品と交換できます。' }], list: [{ zh: '晶體演算學：晶體如何承載、處理與傳遞資訊', en: 'Crystal Computation: how crystals carry, process and transmit information', ja: '結晶演算学 Crystal Computation：結晶が情報を担い、処理し、伝える仕組み' }, { zh: '礦物交互學：不同礦物組合後產生的複合物理反應', en: 'Mineral Interactions: the compound physical reactions produced when different minerals are combined', ja: '鉱物交互学 Mineral Interactions：異なる鉱物を組み合わせたときに生じる複合的な物理反応' }, { zh: '生體演算學：利用細胞、菌絲及植物的自然運算能力', en: 'Biotic Computation: harnessing the natural computing ability of cells, mycelium and plants', ja: '生体演算学 Biotic Computation：細胞・菌糸・植物の自然な演算能力を利用する学問' }, { zh: '複合演算學：多種天然材料協同形成的資訊處理系統', en: 'Composite Computation: information-processing systems formed by multiple natural materials working together', ja: '複合演算学 Composite Computation：複数の天然素材が協調して形づくる情報処理システム' }], actions: [{ label: { zh: '看礦晶標本', en: 'See the crystal specimens', ja: '鉱石の標本を見る' }, spot: 'crystals' }] },
              { label: { zh: '劇情故事', en: 'Storylines', ja: 'ストーリー' }, body: [{ zh: '在希恩絲學院，每一位女僕都有屬於自己的故事。', en: 'At Science Academy, every maid has a story of her own.', ja: '希恩絲学院では、メイド一人ひとりに、自分だけの物語があります。' }, { zh: '學院特色的好感度互動系統，記錄著你與每一位女僕的相遇。隨著好感度提升，專屬互動會一項一項解鎖——只有你能收到的訊息、只有你能參加的活動，還有只屬於你們兩個人的獨立劇情。', en: 'The academy’s signature bond system records every encounter between you and each maid. As your bond grows, exclusive interactions unlock one by one — messages only you receive, events only you can join, and an independent storyline that belongs to the two of you alone.', ja: '学院ならではの好感度システムは、あなたとメイド一人ひとりの出会いを記録します。好感度が上がるにつれて、専用の交流が一つずつ解放されます——あなただけが受け取るメッセージ、あなただけが参加できるイベント、そして二人だけの独立したストーリー。' }, { zh: '故事怎麼發展，由你們的相處決定。學院裡的每一位女僕，都可以發展出一段專屬於你的故事。', en: 'How the story unfolds is up to the two of you. Every maid in the academy can become the heroine of a story that is yours alone.', ja: '物語がどう進むかは、二人の過ごし方次第。学院のどのメイドとも、あなただけの物語を紡ぐことができます。' }] },
              { label: { zh: '七大不可思議', en: 'Seven mysteries', ja: '七不思議' }, body: [{ zh: '學院裡流傳著七個傳說。它們不是鬼故事，而是只有真正融入學院生活的人，才有機會遇見的七件事——在學院裡，你可以親自把這七個傳說一個一個解開。', en: 'Seven legends circulate around the academy. They are not ghost stories, but seven things only those who truly become part of academy life will ever meet — and here at the academy, you can unlock all seven yourself.', ja: '学院には七つの伝説が伝わっています。それは怪談ではなく、学院の生活に深く溶け込んだ人だけが出会える七つの出来事——学院の中で、そのすべてを自分の手で解き明かすことができます。' }], list: [{ zh: '封閉的教室：在未營業時間和一位女僕兩個人一起來過希恩絲學院', en: 'The Sealed Classroom: Come to Science Academy outside opening hours, alone with one maid.', ja: '閉ざされた教室：営業時間外に、メイドと二人きりで希恩絲学院に来たことがある' }, { zh: '新學年的準備：在試營運期間的希恩絲學院消費三次以上', en: 'Preparing for the New School Year: Visit and spend at Science Academy at least three times during the trial period.', ja: '新学年の準備：プレオープン期間中に、希恩絲学院で3回以上利用する' }, { zh: '校園萬人迷：在同一間希恩絲學院獲得三位女僕70以上的好感度', en: 'The Campus Heartthrob: Earn a bond of 70 or more with three maids at the same Science Academy.', ja: '学園一の人気者：同じ希恩絲学院で、3人のメイドの好感度を70以上にする' }, { zh: '交換生計畫：進店打卡過兩個國家的希恩絲學院', en: 'The Exchange Student Plan: Check in at Science Academy locations in two different countries.', ja: '交換留学プラン：2か国の希恩絲学院でチェックインする' }, { zh: '攻陷之神：在第一次指名的一個月內，獲得一位女僕80以上好感度', en: 'The Conquering God: Within one month of your first nomination, earn a bond of 80 or more with one maid.', ja: '攻略の神：初めての指名から1か月以内に、1人のメイドの好感度を80以上にする' }, { zh: '學院地縛靈：打卡滿同一間希恩絲學院任一個月每一個營業日，且時數累積超過100小時', en: 'The Academy Earthbound Spirit: Check in at the same Science Academy on every business day of a month, with over 100 hours accumulated in total.', ja: '学園の地縛霊：同じ希恩絲学院で、ある月のすべての営業日にチェックインし、滞在時間が累計100時間を超える' }, { zh: '惡名昭彰：在希恩絲以外的任何一間女僕店被出禁', en: 'The Notorious One: Be banned from any maid café other than Science Academy.', ja: '悪名高き者：希恩絲学院以外のいずれかのメイド店で出禁になる' }] }
            ] } },
        { id: 'globe', r: [770, 460, 140, 225], label: { zh: '地球儀', en: 'Globe', ja: '地球儀' },
          panel: { type: 'doc', title: { zh: '世界觀', en: 'The world', ja: '世界観' },
            body: [{ zh: '這顆地球儀畫的，不是你熟悉的那個世界。希恩絲學院所在的世界沒有經歷工業革命——人們發現，自然材料本身就能處理資訊：晶體會記憶狀態、菌絲會傳遞訊號。於是文明沿著「自然演算學」的路走下去，把智慧織進木頭、玻璃與水晶裡，城市也留住了歐洲古典的模樣。想讀完整的世界設定，左邊書架上有分冊。', en: 'This globe does not show the world you know. In the academy’s world there was no industrial revolution — people found that natural materials themselves can process information: crystals remember states, mycelium carries signals. So civilisation followed Natural Computation, weaving intelligence into wood, glass and crystal, and the cities kept their classical European face. The full setting is shelved on the left, in volumes.', ja: 'この地球儀に描かれているのは、あなたの知る世界ではありません。学院のある世界では産業革命が起こらず、人々は天然素材そのものが情報を処理できると発見しました——結晶は状態を記憶し、菌糸は信号を伝えます。文明は「自然演算学」の道を進み、知性を木とガラスと水晶に織り込み、街はヨーロッパ古典の姿を保ちました。詳しい設定は、左の本棚の分冊でどうぞ。' }],
            actions: [{ label: { zh: '看詳細世界觀', en: 'Read the detailed worldview', ja: '詳しい世界観を読む' }, spot: 'shelves', tab: 1 }] } },
        { id: 'banner', r: [783, 294, 148, 112], mk: [84, 50], label: { zh: '學院校徽', en: 'Academy crest', ja: '学院の校章' },
          panel: { type: 'doc', title: { zh: '學院校徽', en: 'The academy crest', ja: '学院の校章' },
            body: [{ zh: '二樓布幔上繡著的，是希恩絲學院的校徽。藏青色的盾徽中央，是希恩絲 Science 的首字母 S 與環繞它的軌道環——象徵知識像星辰一樣運轉，永遠繞著好奇心前進。盾裡有一本攤開的書，盾外環著月桂葉，頂上繫著一朵百合花結。', en: 'Embroidered on the balcony banner is the crest of Science Academy. At the centre of the navy shield, the letter S — the first letter of Science — wears a ring like an orbit — knowledge turning like the stars, forever circling curiosity. Inside the shield is an open book; laurel leaves wreath it, and a single lily knot crowns the top.', ja: '2階の垂れ幕に刺繍されているのは、希恩絲学院の校章です。紺色の盾の中央には、軌道の環をまとった、Science の頭文字である文字 S——知識が星のように巡り、好奇心のまわりを回り続ける象徴。盾の中には開かれた本、周りには月桂樹の葉、上には一輪の百合の結び目。' }, { zh: '盾徽下方寫著 SCIENCE ACADEMY——「希恩絲」就是 Science，科學的意思。盾牌的兩側垂著鈴蘭花，鈴蘭的花語是「幸福再度來臨」，是學院送給每一位來訪者的祝福。它出現在制服的胸針上、圍裙的左下角，還有學院的每一面旗幟上。', en: 'Beneath the shield are the words SCIENCE ACADEMY — the academy’s name simply means Science. Beside the shield hang lilies of the valley, whose flower language is “happiness will come again” — a small blessing the academy offers every visitor. You will find the crest on the uniform brooch, on the lower-left of the apron, and on every banner the academy flies.', ja: '盾の下には SCIENCE ACADEMY の文字——「希恩絲」は Science、科学という意味です。盾の両側には鈴蘭の花が垂れています。鈴蘭の花言葉は「再び幸せが訪れる」——学院から訪れる人への小さな祝福です。制服のブローチ、エプロンの左下、そして学院のすべての旗に、この校章があります。' }] } },
        { id: 'stairs', r: [1360,195,170,365], label: {"zh":"螺旋梯","en":"Spiral stairs","ja":"らせん階段"}, gate: true, go: 'library2' },
        { id: 'crystals', r: [1345, 590, 325, 75], label: { zh: '礦晶標本', en: 'Crystal specimens', ja: '鉱石の標本' },
          panel: { type: 'doc', title: { zh: '礦晶標本', en: 'Crystal specimens', ja: '鉱石の標本' },
            body: [{ zh: '右邊櫃子裡排著的礦晶標本，是自然演算學的起點。在這個世界裡，晶體不只是漂亮的石頭——它們的結構能回應訊號、保留受過刺激後的狀態，是把「資訊」寫進自然材料的第一把鑰匙。', en: 'The crystal specimens in the right-hand cabinet are where Natural Computation begins. In this world, crystals are not merely beautiful stones — their structures answer signals and retain the states that stimuli leave behind: the first key to writing information into natural materials.', ja: '右の棚に並ぶ鉱石の標本は、自然演算学の出発点です。この世界では、結晶はただの美しい石ではありません——その構造は信号に応答し、受けた刺激の状態を保ちます。自然素材に「情報」を書き込む、最初の鍵です。' }],
            list: [{ zh: '晶體計時器：利用晶體規律的振盪來測量時間', en: 'Crystal timers: measuring time by a crystal’s regular oscillation', ja: '結晶時計：結晶の規則的な振動で時間を測る' }, { zh: '狀態記憶：晶體保留受刺激後的物理狀態，成為自然演算的材料', en: 'State memory: crystals keep the physical state a stimulus leaves, becoming material for natural computation', ja: '状態記憶：刺激を受けた状態を保ち、自然演算の材料になる' }, { zh: '訊號反應：不同礦物組合，會產生單一材料沒有的功能', en: 'Signal response: combined minerals gain functions no single material has', ja: '信号応答：鉱物の組み合わせで、単体にはない機能が生まれる' }, { zh: '自然演算盒：以複合材料模組完成簡單的資訊判斷，礦晶是它的核心', en: 'Natural computing boxes: composite modules making simple judgements — with crystals at their core', ja: '自然演算ボックス：複合素材のモジュールで簡単な情報判断を行う、その核が鉱石' }], actions: [{ label: { zh: '什麼是自然演算學？', en: 'What is Natural Computation?', ja: '自然演算学とは？' }, spot: 'shelves', tab: 2 }] } }

      ]
    },

     
    // 圖書館二樓，不放小希。gate：由 index.html 的 SITE_LIB2_OPEN 開關控制，關著時帶回一樓；go：走到隔壁的場景；closed：還沒開放，帶回指定的場景
    library2: {
      gate: true,
      building: 'library', base: [1672, 941],
      scene: { src: 'assets/img/room_library2.webp', width: 1672, height: 941,
        alt: { zh: '圖書館二樓樓梯口：右邊整面書架、木欄杆、螺旋梯扶手與後窗', en: 'Library upper landing: a wall of bookshelves on the right, wooden railing, spiral stair handrail and rear windows', ja: '図書館2階の階段前：右手に壁一面の本棚、木の手すり、らせん階段と奥の窓' } },
      name: { zh: '圖書館二樓', en: 'Library, Upper Floor', ja: '図書館 2階' },
      info: [{ zh: '到二樓了。右邊的書架放著百科，沿著走廊往前是後窗。', en: 'This is the upper floor. The encyclopedia is on the right-hand shelves, and the corridor leads to the rear windows.', ja: '2階です。右の本棚には百科が、廊下の先には奥の窓があります。' }],
      spots: [
        { id: 'pedia', r: [1145, 0, 527, 941], nodot: true, bare: true, label: { zh: '書架：百科全書', en: 'Bookshelves: the encyclopedia', ja: '本棚：百科全書' },
          panel: {"type":"doc","title":{"zh":"百科全書","en":"The encyclopedia","ja":"百科全書"},"body":[{"zh":"還沒有開放。","en":"Not open yet.","ja":"まだ公開していません。"}]} },
        { id: 'down', r: [690, 505, 185, 235], nodot: true, bare: true, label: { zh: '螺旋梯：回一樓', en: 'Spiral stairs: down', ja: 'らせん階段：1階へ' }, go: 'library' },
        { id: 'walk', r: [900, 640, 245, 301], nodot: true, bare: true, label: { zh: '往後窗走廊', en: 'To the rear windows', ja: '奥の窓の廊下へ' }, go: 'library2-window' }
      ]
    },

    'library2-window': {
      gate: true,
      building: 'library', base: [1672, 941],
      scene: { src: 'assets/img/room_library2-window.webp', width: 1672, height: 941,
        alt: { zh: '圖書館二樓後窗走廊：右邊整排拱窗與玫瑰園，對面是閱覽室的門', en: 'Library rear window corridor: tall windows and the rose garden on the right, the reading room door across the hall', ja: '図書館2階 奥の窓の廊下：右に並ぶ窓とバラ園、向かいに閲覧室の扉' } },
      name: { zh: '圖書館二樓・後窗走廊', en: 'Library, Rear Windows', ja: '図書館 2階・奥の廊下' },
      info: [{ zh: '對面那扇門，就是閱覽室。沿著走廊可以繞過去。', en: 'The door across the hall is the reading room. The corridor leads around to it.', ja: '向かいの扉が閲覧室です。廊下をまわって行けます。' }],
      spots: [
        { id: 'far', r: [675, 385, 110, 180], nodot: true, bare: true, label: { zh: '往閱覽室門口', en: 'To the reading room door', ja: '閲覧室の前へ' }, go: 'library2-door' },
        { id: 'ahead', r: [1040, 545, 110, 125], nodot: true, bare: true, label: { zh: '沿走廊往前：閱覽室門口', en: 'Along the corridor: reading room door', ja: '廊下を進む：閲覧室の前' }, go: 'library2-door' },
        { id: 'back', r: [975, 680, 255, 261], nodot: true, bare: true, label: { zh: '回樓梯口', en: 'Back to the stairs', ja: '階段前へ戻る' }, go: 'library2' }
      ]
    },

    'library2-door': {
      gate: true,
      building: 'library', base: [1672, 941],
      scene: { src: 'assets/img/room_library2-door.webp', width: 1672, height: 941,
        alt: { zh: '圖書館二樓閱覽室門口：緊閉的木門、兩側書架與走廊', en: 'Outside the reading room: closed wooden doors, bookshelves on both sides and the corridor', ja: '図書館2階 閲覧室の前：閉ざされた木の扉と両側の本棚、廊下' } },
      name: { zh: '圖書館二樓・閱覽室門口', en: 'Library, Reading Room Door', ja: '図書館 2階・閲覧室の前' },
      info: [{ zh: '閱覽室的門口。沿著走廊往回走，是後窗。', en: 'Outside the reading room. The corridor leads back to the rear windows.', ja: '閲覧室の前です。廊下を戻ると、奥の窓があります。' }],
      spots: [
        { id: 'door', r: [242, 90, 165, 800], nodot: true, bare: true, label: { zh: '閱覽室的門', en: 'Reading room doors', ja: '閲覧室の扉' },
          panel: { type: 'doc', title: { zh: '閱覽室的門', en: 'Reading room doors', ja: '閲覧室の扉' }, body: [{ zh: '大門緊閉，是不是要先做什麼事才能打開呢？', en: 'The doors are shut tight. I wonder if something has to be done before they will open?', ja: '扉は固く閉ざされています。開けるには、先に何かしないといけないのでしょうか？' }] } },
        { id: 'app', r: [0, 0, 215, 941], nodot: true, bare: true, label: { zh: '書架：希恩絲學院 App', en: 'Bookshelves: the Science Academy app', ja: '本棚：希恩絲学院アプリ' }, panel: {"type":"doc","title":{"zh":"希恩絲學院 App","en":"The Science Academy app","ja":"希恩絲学院アプリ"},"body":[{"zh":"還沒有開放。","en":"Not open yet.","ja":"まだ公開していません。"}]} },
        { id: 'app2', r: [456, 25, 165, 745], nodot: true, bare: true, label: { zh: '書架：希恩絲學院 App', en: 'Bookshelves: the Science Academy app', ja: '本棚：希恩絲学院アプリ' }, panel: {"type":"doc","title":{"zh":"希恩絲學院 App","en":"The Science Academy app","ja":"希恩絲学院アプリ"},"body":[{"zh":"還沒有開放。","en":"Not open yet.","ja":"まだ公開していません。"}]} },
        { id: 'banner', r: [1313, 527, 211, 167], nodot: true, bare: true, label: { zh: '學院校徽', en: 'Academy crest', ja: '学院の校章' }, panel: {"type":"doc","title":{"zh":"學院校徽","en":"The academy crest","ja":"学院の校章"},"body":[{"zh":"二樓布幔上繡著的，是希恩絲學院的校徽。藏青色的盾徽中央，是希恩絲 Science 的首字母 S 與環繞它的軌道環——象徵知識像星辰一樣運轉，永遠繞著好奇心前進。盾裡有一本攤開的書，盾外環著月桂葉，頂上繫著一朵百合花結。","en":"Embroidered on the balcony banner is the crest of Science Academy. At the centre of the navy shield, the letter S — the first letter of Science — wears a ring like an orbit — knowledge turning like the stars, forever circling curiosity. Inside the shield is an open book; laurel leaves wreath it, and a single lily knot crowns the top.","ja":"2階の垂れ幕に刺繍されているのは、希恩絲学院の校章です。紺色の盾の中央には、軌道の環をまとった、Science の頭文字である文字 S——知識が星のように巡り、好奇心のまわりを回り続ける象徴。盾の中には開かれた本、周りには月桂樹の葉、上には一輪の百合の結び目。"},{"zh":"盾徽下方寫著 SCIENCE ACADEMY——「希恩絲」就是 Science，科學的意思。盾牌的兩側垂著鈴蘭花，鈴蘭的花語是「幸福再度來臨」，是學院送給每一位來訪者的祝福。它出現在制服的胸針上、圍裙的左下角，還有學院的每一面旗幟上。","en":"Beneath the shield are the words SCIENCE ACADEMY — the academy’s name simply means Science. Beside the shield hang lilies of the valley, whose flower language is “happiness will come again” — a small blessing the academy offers every visitor. You will find the crest on the uniform brooch, on the lower-left of the apron, and on every banner the academy flies.","ja":"盾の下には SCIENCE ACADEMY の文字——「希恩絲」は Science、科学という意味です。盾の両側には鈴蘭の花が垂れています。鈴蘭の花言葉は「再び幸せが訪れる」——学院から訪れる人への小さな祝福です。制服のブローチ、エプロンの左下、そして学院のすべての旗に、この校章があります。"}]} },
        { id: 'back', r: [470, 700, 380, 241], nodot: true, bare: true, label: { zh: '回後窗走廊', en: 'Back to the rear windows', ja: '奥の窓の廊下へ戻る' }, go: 'library2-window' }
      ]
    },

    // 還沒開放
    'library2-reading': {
      gate: true,
      closed: 'library2-door',
      building: 'library', base: [1672, 941],
      scene: { src: 'assets/img/room_library2-reading.webp', width: 1672, height: 941,
        alt: { zh: '圖書館二樓閱覽室：正面書櫃、深藍地毯、書桌與兩扇拱窗', en: 'The reading room: a central bookcase, navy rug, writing desk and two arched windows', ja: '図書館2階 閲覧室：正面の本棚、紺色の絨毯、机と二つのアーチ窓' } },
      name: { zh: '閱覽室', en: 'Reading Room', ja: '閲覧室' },
      info: [{ zh: '圖書館二樓的閱覽室。', en: 'The reading room on the library’s upper floor.', ja: '図書館2階の閲覧室です。' }],
      spots: [
        { id: 'purple', r: [992, 344, 86, 112], nodot: true, bare: true, label: { zh: '上鎖的紫色書', en: 'Locked purple books', ja: '鍵のかかった紫の本' },
          panel: { type: 'doc', title: { zh: '上鎖的紫色書', en: 'Locked purple books', ja: '鍵のかかった紫の本' }, body: [{ zh: '這幾本上鎖了，現在還打不開。', en: 'These are locked. They can’t be opened yet.', ja: '鍵がかかっていて、まだ開けられません。' }] } },
        { id: 'out', r: [360, 770, 640, 171], nodot: true, bare: true, label: { zh: '回閱覽室門口', en: 'Back to the door', ja: '扉の前へ戻る' }, go: 'library2-door' }
      ]
    },

    canteen: {
      tourSpots: ['table_m', 'table_l', 'table_r'],   // 學院導覽「這裡可以看」
      building: 'canteen', base: [1672, 941],
      chars: [{ src: 'assets/img/maid_wave.webp', ar: 0.518, x: 1042, y: 829, h: 471, from: 'r',
        line: { zh: '歡迎光臨！今天想吃點什麼呢？', en: 'Welcome home! What would you like today?', ja: 'お帰りなさいませ！今日は何にしますか？' },
        actions: [{ label: { zh: '看菜單', en: 'See the menu', ja: 'メニューを見る' }, spot: 'table_m' }, { label: { zh: '套餐服務', en: 'Set services', ja: 'セットサービス' }, spot: 'table_l' }] }],
      info: [{ zh: '肚子餓了就來這裡。學院的餐點跟飲料，都在這張菜單上。', en: 'Hungry? Come here — the academy’s meals and drinks are all on this menu.', ja: 'お腹が空いたら、ここへ。学院のお料理と飲み物は、すべてこのメニューにあります。' }],
      
      props: [{ type: 'plate', x: 312, y: 668, w: 66 }, { type: 'menu', x: 795, y: 666, w: 62 }, { type: 'cup', x: 1272, y: 664, w: 42 }],
      menu: {
        title: { zh: '學生食堂菜單', en: 'Canteen menu', ja: '学生食堂メニュー' },
        note: null,
        tabs: [
          { key: 'main', label: { zh: '主餐', en: 'Mains', ja: 'メイン' }, items: [
            { name: { zh: '海南舒肥雞胸', en: 'Hainan sous-vide chicken breast', ja: '海南スービエ鶏むね' }, img: 'assets/img/dish-01.webp', desc: { zh: '鮮嫩舒肥雞胸搭配鹹香蔥油醬，清爽順口，每一口都吃得到蔥香。', en: 'Tender sous-vide chicken breast with savoury scallion oil — light and full of flavour.', ja: 'しっとりスービエ鶏むねに香りよいネギ油ソース。あっさり爽やか。' }, price: 'NT$169', tag: { zh: '人氣', en: 'Popular', ja: '人気' } },
            { name: { zh: '口水舒肥雞胸', en: 'Sous-vide chicken breast, mouth-watering style', ja: 'よだれ鶏むね（スービエ）' }, img: 'assets/img/dish-02.webp', desc: { zh: '鮮嫩舒肥雞胸淋上香辣口水醬，微麻帶勁、香氣十足，開胃又下飯。', en: 'Sous-vide chicken breast under a spicy, gently numbing sauce — very appetising.', ja: 'スービエ鶏むねに香辣ダレ。ほのかなシビれが食欲をそそります。' }, price: 'NT$169' },
            { name: { zh: '泰式檸香舒肥雞胸', en: 'Thai lemon sous-vide chicken breast', ja: 'タイ風レモン鶏むね（スービエ）' }, img: 'assets/img/dish-03.webp', desc: { zh: '舒肥雞肉鮮嫩多汁，搭配泰式檸香，酸香清爽。※ 含香菜。', en: 'Juicy sous-vide chicken with Thai lemon — bright and refreshing. *Contains coriander.', ja: 'タイ風レモンの酸味が爽やか。※パクチー入り。' }, price: 'NT$169' },
            { name: { zh: '簡單素餐盒', en: 'Simple vegetarian box', ja: 'シンプルベジタブルボックス' }, img: 'assets/img/dish-04.webp', desc: { zh: '以時蔬與半顆蛋為主的素餐盒，簡單清爽。', en: 'A simple vegetarian box with seasonal vegetables and half an egg.', ja: '旬の野菜と半分の卵の、シンプルなベジボックス。' }, price: 'NT$169' },
            { name: { zh: '蔥油海南雞', en: 'Hainan chicken with scallion oil', ja: 'ネギ油の海南チキン' }, img: 'assets/img/dish-05.webp', desc: { zh: '使用新鮮雞腿肉舒肥，搭配經典蔥油醬，清爽油嫩多汁。', en: 'Sous-vide chicken leg with classic scallion oil — juicy and light.', ja: 'スービエ鶏ももに定番のネギ油。ジューシーで爽やか。' }, price: 'NT$189' },
            { name: { zh: '香辣口水雞', en: 'Spicy mouth-watering chicken', ja: '香辣よだれ鶏' }, img: 'assets/img/dish-06.webp', desc: { zh: '使用新鮮雞腿肉舒肥，搭配自製獨門口水醬，香而微辣。', en: 'Sous-vide chicken leg with the house spicy sauce — fragrant with a gentle kick.', ja: 'スービエ鶏ももに自家製の香辣ダレ。香り高く、ほどよい辛さ。' }, price: 'NT$189' },
            { name: { zh: '泰式檸香舒肥雞', en: 'Thai lemon sous-vide chicken', ja: 'タイ風レモンチキン（スービエ）' }, img: 'assets/img/dish-07.webp', desc: { zh: '舒肥雞肉鮮嫩多汁，搭配泰式檸香風味，酸香清爽、開胃順口。※ 含香菜。', en: 'Juicy sous-vide chicken leg with Thai lemon. *Contains coriander.', ja: 'タイ風レモンの酸味が爽やか。※パクチー入り。' }, price: 'NT$189' },
            { name: { zh: '義式香料爐烤雞', en: 'Italian-spiced roast chicken', ja: 'イタリアンスパイスのローストチキン' }, img: 'assets/img/dish-08.webp', desc: { zh: '選用去骨雞腿肉，以義式香料醃製爐烤。', en: 'Boneless chicken leg marinated in Italian spices and roasted.', ja: '骨なし鶏ももをイタリアンスパイスで漬け込み、炉焼きに。' }, price: 'NT$199' },
            { name: { zh: '香蒜雞腿排', en: 'Garlic chicken leg steak', ja: 'ガーリックチキンステーキ' }, img: 'assets/img/dish-09.webp', desc: { zh: '選用去骨雞腿肉，拌入新鮮蒜頭及椒鹽，經典台味。', en: 'Boneless chicken leg with fresh garlic and pepper salt — a classic Taiwanese flavour.', ja: '骨なし鶏ももに生ニンニクと椒塩。定番の台湾の味。' }, price: 'NT$199', tag: { zh: '人氣', en: 'Popular', ja: '人気' } },
            { name: { zh: '醬香照燒雞', en: 'Teriyaki-glazed chicken', ja: '照り焼きチキン' }, img: 'assets/img/dish-10.webp', desc: { zh: '去骨雞腿裹上醬香照燒醬，鹹甜下飯。', en: 'Boneless chicken leg in a savoury-sweet teriyaki glaze.', ja: '骨なし鶏ももに照り焼きソース。甘辛くてごはんが進みます。' }, price: 'NT$199' },
            { name: { zh: '義式香料蝦', en: 'Italian-spiced prawns', ja: 'イタリアンスパイス海老' }, img: 'assets/img/dish-11.webp', desc: { zh: '去殼鮮蝦以匈牙利紅椒與義式香料醃製，鮮甜彈牙，無需剝殼。', en: 'Peeled prawns marinated with Hungarian paprika and Italian spices — sweet and springy.', ja: '殻むき海老をパプリカとイタリアンスパイスで。甘くてぷりぷり、殻むき不要。' }, price: 'NT$230' },
            { name: { zh: '檸檬椒鹽鮭魚', en: 'Lemon pepper-salt salmon', ja: 'レモン椒塩サーモン' }, img: 'assets/img/dish-12.webp', desc: { zh: '鮮嫩鮭魚搭配檸檬清香與椒鹽提味，清爽不失鮮美。', en: 'Tender salmon with lemon and pepper salt — fresh and delicate.', ja: '柔らかなサーモンにレモンの香りと椒塩。爽やかで旨みたっぷり。' }, price: 'NT$230' },
            { name: { zh: '檸香慢蒸鱸魚', en: 'Lemon slow-steamed sea bass', ja: 'レモンの慢蒸スズキ' }, img: 'assets/img/dish-13.webp', desc: { zh: '選用新鮮鱸魚低溫慢蒸，保留細嫩口感，搭配自製香檸醬，清爽滑嫩。※ 含香菜。', en: 'Fresh sea bass slow-steamed with a house lemon sauce. *Contains coriander.', ja: '新鮮なスズキを低温でじっくり蒸し、自家製レモンソースで。※パクチー入り。' }, price: 'NT$230' },
            { name: { zh: '黑胡椒骰牛', en: 'Black-pepper diced beef', ja: '黒胡椒サイコロ牛' }, img: 'assets/img/dish-14.webp', desc: { zh: '選用美國 Choice 板腱舒肥，骰子牛撒上特選粗黑胡椒鹽。', en: 'US Choice flat-iron sous-vide, diced and dusted with coarse black-pepper salt.', ja: 'アメリカ産Choice板腱のスービエをサイコロ状に。粗挽き黒胡椒塩で。' }, price: 'NT$240' },
            { name: { zh: '老饕嫩牛', en: 'Gourmet tender beef', ja: '老饕嫩牛' }, img: 'assets/img/dish-15.webp', desc: { zh: '精選嫩牛肉，口感軟嫩，專為懂吃的客人準備。', en: 'Selected tender beef, soft and rich — for those who know.', ja: '厳選した嫩牛肉。柔らかく、味わい深く。' }, price: 'NT$240' },
            { name: { zh: '海南雞拼骰牛', en: 'Hainan chicken & diced beef', ja: '海南雞拼骰牛' }, img: 'assets/img/dish-16.webp', desc: { zh: '招牌蔥油海南雞配上一整份美國 Choice 板腱舒肥骰子牛，一次滿足想吃雞與牛的慾望。', en: 'Signature Hainan chicken plus a full portion of diced beef.', ja: '看板の海南チキンとサイコロ牛の盛り合わせ。' }, price: 'NT$280' },
            { name: { zh: '海南雞拼義式蝦', en: 'Hainan chicken & Italian prawns', ja: '海南雞拼義式蝦' }, img: 'assets/img/dish-17.webp', desc: { zh: '蔥油海南雞＋義式香料蝦，雞肉與海鮮一次滿足。', en: 'Hainan chicken + Italian-spiced prawns.', ja: '海南チキン＋イタリアンスパイス海老。' }, price: 'NT$280' },
            { name: { zh: '口水雞拼骰牛', en: 'Mouth-watering chicken & diced beef', ja: '口水雞拼骰牛' }, img: 'assets/img/dish-18.webp', desc: { zh: '獨門香辣口水雞，配上一整份美國 Choice 板腱骰子牛。', en: 'Spicy mouth-watering chicken + diced beef.', ja: '香辣よだれ鶏＋サイコロ牛。' }, price: 'NT$280' },
            { name: { zh: '口水雞拼義式蝦', en: 'Mouth-watering chicken & Italian prawns', ja: '口水雞拼義式蝦' }, img: 'assets/img/dish-19.webp', desc: { zh: '香辣口水雞＋義式香料蝦，香辣與鮮甜。', en: 'Spicy chicken + Italian-spiced prawns.', ja: '香辣よだれ鶏＋イタリアンスパイス海老。' }, price: 'NT$280' },
            { name: { zh: '爐烤雞拼骰牛', en: 'Roast chicken & diced beef', ja: '爐烤雞拼骰牛' }, img: 'assets/img/dish-20.webp', desc: { zh: '義式香料爐烤雞＋骰子牛。', en: 'Italian roast chicken + diced beef.', ja: 'イタリアンローストチキン＋サイコロ牛。' }, price: 'NT$280' },
            { name: { zh: '爐烤雞拼義式蝦', en: 'Roast chicken & Italian prawns', ja: '爐烤雞拼義式蝦' }, img: 'assets/img/dish-21.webp', desc: { zh: '義式香料爐烤雞＋義式香料蝦。', en: 'Italian roast chicken + Italian-spiced prawns.', ja: 'イタリアンローストチキン＋イタリアンスパイス海老。' }, price: 'NT$280' },
            { name: { zh: '香蒜雞拼骰牛', en: 'Garlic chicken & diced beef', ja: '香蒜雞拼骰牛' }, img: 'assets/img/dish-22.webp', desc: { zh: '香蒜雞腿排＋骰子牛，蒜香與肉香。', en: 'Garlic chicken + diced beef.', ja: 'ガーリックチキン＋サイコロ牛。' }, price: 'NT$280' },
            { name: { zh: '香蒜雞拼義式蝦', en: 'Garlic chicken & Italian prawns', ja: '香蒜雞拼義式蝦' }, img: 'assets/img/dish-23.webp', desc: { zh: '香蒜雞腿排＋義式香料蝦。', en: 'Garlic chicken + Italian-spiced prawns.', ja: 'ガーリックチキン＋イタリアンスパイス海老。' }, price: 'NT$280' },
            { name: { zh: '義式蝦拼骰牛', en: 'Italian prawns & diced beef', ja: '義式蝦拼骰牛' }, img: 'assets/img/dish-24.webp', desc: { zh: '義式香料蝦＋骰子牛，海陸雙拼。', en: 'Italian-spiced prawns + diced beef — surf and turf.', ja: 'イタリアンスパイス海老＋サイコロ牛の海陸盛り。' }, price: 'NT$300' },
            { name: { zh: '檸檬鮭魚拼義式蝦', en: 'Lemon salmon & Italian prawns', ja: '檸檬鮭魚拼義式蝦' }, img: 'assets/img/dish-25.webp', desc: { zh: '檸檬椒鹽鮭魚＋義式香料蝦，海鮮雙拼。', en: 'Lemon salmon + Italian-spiced prawns — a seafood duo.', ja: 'レモンサーモン＋イタリアンスパイス海老の海鮮盛り。' }, price: 'NT$300' },
            { name: { zh: '檸檬鮭魚拼骰牛', en: 'Lemon salmon & diced beef', ja: '檸檬鮭魚拼骰牛' }, img: 'assets/img/dish-26.webp', desc: { zh: '一整份檸檬椒鹽鮭魚配上美國 Choice 板腱牛，豪華享受，營養和蛋白質爆表。', en: 'A whole lemon salmon with US Choice beef — the deluxe choice.', ja: 'レモンサーモンと板腱牛の豪華な盛り合わせ。' }, price: 'NT$320' }
          ] },
          { key: 'set', label: { zh: '套餐服務', en: 'Set services', ja: 'セットサービス' }, items: [
            { img: 'assets/img/dish-27.webp', imgs: ['assets/img/dish-27.webp', 'assets/img/dish-27b.webp', 'assets/img/dish-27c.webp'], name: { zh: '畫盤', en: 'Plate drawing', ja: 'お皿アート' }, desc: { zh: '在學院的餐盤上，用巧克力醬為你畫圖；送兩塊英國餅乾，並為你鋪好桌墊。', en: 'A drawing in chocolate sauce on an academy plate; includes two British biscuits, and we lay your table mat.', ja: '学院のお皿にチョコレートソースで絵を描きます。イギリスのビスケット2枚付き、テーブルマットも敷きます。' }, price: 'NT$150' },
            { img: 'assets/img/dish-28.webp', name: { zh: '施魔法', en: 'Magic spell', ja: 'おまじない' }, desc: { zh: '為你鋪好桌墊，再為食物施上變好吃的魔法。', en: 'We lay your table mat, then cast the make-it-delicious spell on your food.', ja: 'テーブルマットを敷いて、お持ち込みの料理に「おいしくなるおまじない」をかけます。' }, price: 'NT$50' }
          ] },
          { key: 'drink', label: { zh: '飲料', en: 'Drinks', ja: 'ドリンク' }, items: [
            { img: 'assets/img/dish-29.webp', name: { zh: '可樂', en: 'Cola', ja: 'コーラ' }, desc: { zh: '學院贈送。', en: 'On the academy.', ja: '学院からの贈り物。' }, price: { zh: '免費', en: 'Free', ja: '無料' } },
            { img: 'assets/img/dish-30.webp', name: { zh: '雪碧', en: 'Sprite', ja: 'スプライト' }, desc: { zh: '學院贈送。', en: 'On the academy.', ja: '学院からの贈り物。' }, price: { zh: '免費', en: 'Free', ja: '無料' } },
            { img: 'assets/img/dish-31.webp', name: { zh: '咖啡', en: 'Coffee', ja: 'コーヒー' }, desc: { zh: '學院贈送。', en: 'On the academy.', ja: '学院からの贈り物。' }, price: { zh: '免費', en: 'Free', ja: '無料' } },
            { img: 'assets/img/dish-32.webp', name: { zh: '果汁', en: 'Juice', ja: 'ジュース' }, desc: { zh: '學院贈送。', en: 'On the academy.', ja: '学院からの贈り物。' }, price: { zh: '免費', en: 'Free', ja: '無料' } },
            { img: 'assets/img/dish-33.webp', name: { zh: '黃金蕎麥茶', en: 'Golden buckwheat tea', ja: '黄金そば茶' }, desc: { zh: '黃金蕎麥茶，茶香清爽、回甘順口。', en: 'Golden buckwheat tea — fragrant, with a clean, smooth finish.', ja: '黄金そば茶。香ばしく、すっきりした後味。' }, price: 'NT$45' },
            { img: 'assets/img/dish-34.webp', name: { zh: '玫瑰烏龍茶', en: 'Rose oolong tea', ja: 'ローズ烏龍茶' }, desc: { zh: '玫瑰烏龍茶，烏龍茶香裡帶著淡淡玫瑰氣息。', en: 'Rose oolong tea — oolong with a whisper of rose.', ja: 'ローズ烏龍茶。烏龍の香りにバラの気配。' }, price: 'NT$50' }
          ] }
        ]
      },
      spots: [
        { id: 'table_l', r: [175, 590, 425, 215], label: { zh: '左邊長桌：套餐服務', en: 'Left table: set services', ja: '左の長机：セットサービス' }, primary: true, panel: { type: 'menu', tab: 'set' } },
        { id: 'table_m', r: [660, 590, 350, 220], label: { zh: '中間長桌：主餐菜單', en: 'Middle table: mains', ja: '中央の長机：メイン' }, panel: { type: 'menu', tab: 'main' } },
        { id: 'table_r', r: [1075, 590, 430, 215], label: { zh: '右邊長桌：飲料', en: 'Right table: drinks', ja: '右の長机：ドリンク' }, panel: { type: 'menu', tab: 'drink' } },
        { id: 'fireplace', bare: true, nodot: true, r: [65, 415, 230, 250], label: { zh: '壁爐', en: 'Fireplace', ja: '暖炉' }, panel: { type: 'fire' } }
      ]
    },

     
    club: {
      tourSpots: ['table_r', 'table_l', 'window'],   // 學院導覽「這裡可以看」
      building: 'club', base: [1671, 941],
      chars: [{ src: 'assets/img/maid_curtsy.webp', ar: 0.557, x: 735, y: 905, h: 563, from: 'l',
        line: { zh: '歡迎回來，主人。放學後辛苦了。', en: 'Welcome home, Master. You must be tired after school.', ja: 'お帰りなさいませ、ご主人様・お嬢様。放課後おつかれさまです。' },
        actions: [{ label: { zh: '店舖資訊', en: 'Shop info', ja: '店舗情報' }, spot: 'shopinfo' }, { label: { zh: '預約方案', en: 'Plans & booking', ja: 'ご利用プラン' }, spot: 'table_r' }] }],
      info: [{ zh: '學院會有很多女僕表演、音樂演出，還有學院風的活動，歡迎來玩。', en: 'The academy has plenty of maid performances, music shows and academy-style events. Come and join us.', ja: '学院では、メイドのパフォーマンスや音楽の演奏、学院らしいイベントがたくさんあります。ぜひ遊びに来てください。' }],
      panels: {
        shopinfo: { type: 'doc', title: { zh: '店舖資訊', en: 'Shop info', ja: '店舗情報' },
          list: [{ zh: '地址：台中市北區博館路88號6樓之3（科博館對面）', en: 'Address: 6F-3, No. 88 Boguan Rd., North Dist., Taichung (opposite the National Museum of Natural Science)', ja: '住所：台中市北区博館路88号6楼之3（国立自然科学博物館の向かい）' }, { zh: '營業時間：每日 13:00–22:00', en: 'Hours: 13:00–22:00, every day', ja: '営業時間：毎日 13:00–22:00' }, { zh: '公休日：無，週一至週日皆營業', en: 'Closed: none — open seven days a week', ja: '定休日：なし（月曜から日曜まで毎日営業）' }] }
      },
      spots: [
        { id: 'window', r: [130, 60, 420, 300], label: { zh: '窗戶：室外花園', en: 'Windows: the garden', ja: '窓：庭園' },
          panel: { type: 'doc', title: { zh: '室外花園', en: 'The garden', ja: '庭園' },
            body: [{ zh: '窗外是學院的玫瑰花園。這張地圖還沒有開放到花園——等玫瑰開的時候，再一起去散步吧。', en: 'Outside the window is the academy rose garden. This map does not reach the garden yet — when the roses bloom, let us take a walk together.', ja: '窓の外は学院のバラ園です。このマップはまだ庭園まで開いていません——バラの咲くころ、一緒にお散歩しましょう。' }] } },
        { id: 'table_r', r: [1095, 490, 525, 330], label: { zh: '前方茶桌：預約方案', en: 'Front table: plans & booking', ja: '手前のテーブル：ご利用プラン' },
          panel: { type: 'doc', title: { zh: '預約方案', en: 'Plans & booking', ja: 'ご利用プランとご予約' },
            list: [{ zh: '一般座位 NT$200（每次入座 90 分鐘）', en: 'Regular seat NT$200 (90 minutes per seating)', ja: '通常席 NT$200（1回90分）' }, { zh: '女僕套餐 NT$520（每次入座 90 分鐘，含入場、拍立得 1 張、畫盤、施魔法）', en: 'Maid set NT$520 (90 minutes per seating; includes entry, 1 polaroid, plate drawing and a magic spell)', ja: 'メイドセット NT$520（1回90分、入場・チェキ1枚・お皿アート・おまじない付き）' }, { zh: '拍立得加拍另計', en: 'Extra polaroids are charged separately', ja: 'チェキの追加は別料金' }, { hd: 1, zh: '訂位方式：', en: 'How to book:', ja: 'ご予約方法：' }, { sub: 1, zh: '學院官方App', en: 'The official Academy App', ja: '学院公式アプリ' }, { sub: 1, zh: 'Instagram 私訊（@sci.maid）', en: 'Instagram DM (@sci.maid)', ja: 'Instagram（@sci.maid）のDM' }, { sub: 1, zh: '希恩絲學院 LINE 官方帳號（@sci-maid）', en: 'Science Academy LINE official account (@sci-maid)', ja: '希恩絲学院のLINE公式アカウント（@sci-maid）' }, { sub: 1, zh: '官方網站（下方連結）', en: 'The official website (link below)', ja: '公式サイト（下のリンク）' }],
            actions: [{ label: { zh: '線上訂位', en: 'Book online', ja: 'オンライン予約' }, url: 'https://sci-maid.moe/reservation' }] } },
        { id: 'table_l', r: [125, 440, 400, 300], label: { zh: '左邊茶桌：菜單介紹', en: 'Left table: the menu', ja: '左のテーブル：メニュー紹介' },
          panel: { type: 'doc', title: { zh: '菜單介紹', en: 'About the menu', ja: 'メニューについて' },
            body: [{ zh: '咖啡廳的餐點在學生食堂：主餐、套餐服務與飲料都整理在食堂的菜單裡。學院沒有廚房，是用一點神奇的方法，把好吃的餐點送到你面前。', en: 'The café’s food lives in the Student Canteen: mains, set services and drinks are all on the canteen menu. The academy has no kitchen — your meal arrives by a slightly magical method.', ja: 'カフェのお食事は学生食堂で。メイン、セットサービス、ドリンクは食堂のメニューにまとめてあります。学院に厨房はありません——お料理は、ちょっと不思議な方法であなたの前に届きます。' }],
            actions: [{ label: { zh: '去學生食堂看菜單', en: 'See the canteen menu', ja: '学生食堂のメニューへ' }, go: 'canteen' }] } },
      ]
    },

     
    events: {
      tourSpots: ['calendar', 'stage', 'piano', 'chairs'],   // 學院導覽「這裡可以看」
      building: 'events', base: [1672, 941],
      chars: [{ src: 'assets/img/maid_run.webp', ar: 0.604, x: 820, y: 897, h: 520, from: 'r',
        line: { zh: '活動快開始了！要看看今年的行程嗎？', en: 'The event is about to start! Want to see this year’s schedule?', ja: 'もうすぐイベント！今年の予定、見てみる？' },
        actions: [{ label: { zh: '看年曆', en: 'See the calendar', ja: '年間予定を見る' }, spot: 'calendar' }] }],
      info: [{ zh: '學院一整年的活動都在這裡。音樂會、表演、節日活動，先來看今年的行程。', en: 'A whole year of academy events lives here — concerts, performances and seasonal celebrations. Come and see this year’s schedule.', ja: '学院の一年分のイベントは、すべてここにあります。音楽会、パフォーマンス、季節の行事。今年の予定を、まず見てみてください。' }],
      spots: [
        { id: 'calendar', r: [1105, 175, 550, 290], label: { zh: '年曆', en: 'Year calendar', ja: '年間予定' }, primary: true,
          panel: { type: 'calendar', title: { zh: '學院一年活動', en: 'The academy year', ja: '学院の一年' },
            months: [
              { img: 'assets/img/cal-01.webp', zh: '新年茶會', en: 'New Year tea party', ja: '新春お茶会' }, { img: 'assets/img/cal-02.webp', zh: '情人節', en: 'Valentine’s Day', ja: 'バレンタイン' },
              { img: 'assets/img/cal-03.webp', zh: '春日音樂會', en: 'Spring concert', ja: '春の音楽会' }, { img: 'assets/img/cal-04.webp', zh: '入學式・櫻花祭', en: 'Entrance ceremony & cherry blossoms', ja: '入学式・桜まつり' },
              { img: 'assets/img/cal-05.webp', zh: '社團招新週', en: 'Club recruitment week', ja: '部活勧誘週間' }, { img: 'assets/img/cal-06.webp', zh: '新娘服活動', en: 'Bridal outfit event', ja: '花嫁衣装イベント' },
              { img: 'assets/img/cal-07.webp', zh: '夏日祭', en: 'Summer festival', ja: '夏祭り' }, { img: 'assets/img/cal-08.webp', zh: '浴衣週', en: 'Yukata week', ja: '浴衣ウィーク' },
              { img: 'assets/img/cal-09.webp', zh: '學園祭準備', en: 'Festival prep', ja: '学園祭準備' }, { img: 'assets/img/cal-10.webp', zh: '學園祭・萬聖節', en: 'School festival & Halloween', ja: '学園祭・ハロウィン' },
              { img: 'assets/img/cal-11.webp', zh: '秋日讀書會', en: 'Autumn reading club', ja: '秋の読書会' }, { img: 'assets/img/cal-12.webp', zh: '聖誕晚會', en: 'Christmas party', ja: 'クリスマス会' }
            ],
            } },
        { id: 'stage', r: [500, 195, 600, 360], label: { zh: '舞台', en: 'Stage', ja: 'ステージ' },
          panel: { type: 'doc', title: { zh: '表演歌單', en: 'Performance setlist', ja: '演目リスト' },
            body: [{ zh: '女僕們的表演都在這個舞台上，她們的表演歌單未來會公布在這裡。', en: 'This is the stage where the maids perform — their setlists will be posted here.', ja: 'メイドたちの公演はこのステージで。演目リストは今後ここに掲載します。' }] } },
        { id: 'piano', r: [560, 338, 155, 145], label: { zh: '平台鋼琴', en: 'Grand piano', ja: 'グランドピアノ' },
          panel: { type: 'player', title: { zh: '學院主題曲', en: 'Academy theme songs', ja: '学院テーマソング' },
            intro: { zh: '學院的主題曲都收在這裡。點一首，就把它換成現在的背景音樂。', en: 'The academy’s theme songs live here. Pick one to make it the background music.', ja: '学院のテーマソングはここに。選ぶと、その曲がBGMになります。' },
            tracks: [{ src: 'assets/audio/bgm.mp3', title: { zh: '學院的背景音樂', en: 'Academy background music', ja: '学院のBGM' } }, { src: 'assets/audio/bgm-3.mp3', title: { zh: '學院的背景音樂（純音樂）', en: 'Academy background music (Instrumental)', ja: '学院のBGM（インストゥルメンタル）' } }, { src: 'assets/audio/bgm-2.mp3', title: { zh: '學院的背景音樂（鋼琴版）', en: 'Academy background music (Piano version)', ja: '学院のBGM（ピアノ版）' } }] } },
        { id: 'chairs', r: [130, 515, 545, 300], label: { zh: '觀眾席：活動報名', en: 'Seats: sign up', ja: '客席：参加申し込み' },
          panel: { type: 'doc', title: { zh: '活動報名', en: 'Sign up', ja: '参加申し込み' },
            body: [{ zh: '學院試營運開幕日開放預約囉！', en: 'Bookings for the academy trial opening day are now open!', ja: '学院の試営業オープン日、ご予約の受付を開始しました！' }],
            actions: [{ label: { zh: '我要報名', en: 'Sign up', ja: '申し込む' }, url: 'https://sci-maid.moe/event' }] } }
      ]
    },

     
    lounge: {
      tourSpots: ['frames_l', 'chess', 'piano'],   // 學院導覽「這裡可以看」
      building: 'lounge', base: [1675, 939],
      chars: [{ src: 'assets/img/maid_teatray.webp', ar: 0.454, x: 1198, y: 926, h: 540, from: 'r',
        line: { zh: '茶泡好了。要不要先認識一下學院的大家？', en: 'The tea is ready. Shall we meet everyone in the academy?', ja: 'お茶が入ったよ。学院のみんなを紹介しようか。' },
        actions: [{ label: { zh: '看人物介紹', en: 'Meet the characters', ja: 'キャラクターを見る' }, spot: 'frames_l' }] }],
      info: [{ zh: '大家放學後聊天、休息的地方。圍著爐火坐下來，慢慢認識學院的大家。', en: 'Where everyone chats and rests after school. Sit down by the fire, and take your time getting to know everyone.', ja: 'みんなが放課後におしゃべりして、くつろぐ場所です。暖炉を囲んで座って、学院のみんなとゆっくり知り合ってください。' }],
      spots: [
        { id: 'frames_l', r: [228, 272, 180, 105], label: { zh: '左邊的橢圓相框：人物介紹', en: 'Oval frames: characters', ja: '楕円の額縁：キャラクター' }, primary: true, panel: { type: 'profiles', note: false } },
        { id: 'fireplace', bare: true, nodot: true, r: [410, 370, 325, 250], label: { zh: '壁爐', en: 'Fireplace', ja: '暖炉' }, panel: { type: 'fire' } },
        { id: 'chess', r: [668, 585, 160, 50], label: { zh: '下到一半的西洋棋', en: 'Unfinished chess game', ja: '指しかけのチェス' }, panel: { type: 'chess', title: { zh: '和小希下西洋棋', en: 'Chess with Kisa-chan', ja: 'きさちゃんとチェス' } } },
        { id: 'piano', r: [20, 462, 250, 235], label: { zh: '直立鋼琴', en: 'Upright piano', ja: 'アップライトピアノ' },
          panel: { type: 'player', title: { zh: '學院主題曲', en: 'Academy theme songs', ja: '学院テーマソング' },
            intro: { zh: '學院的主題曲都收在這裡。點一首，就把它換成現在的背景音樂。', en: 'The academy’s theme songs live here. Pick one to make it the background music.', ja: '学院のテーマソングはここに。選ぶと、その曲がBGMになります。' },
            tracks: [{ src: 'assets/audio/bgm.mp3', title: { zh: '學院的背景音樂', en: 'Academy background music', ja: '学院のBGM' } }, { src: 'assets/audio/bgm-3.mp3', title: { zh: '學院的背景音樂（純音樂）', en: 'Academy background music (Instrumental)', ja: '学院のBGM（インストゥルメンタル）' } }, { src: 'assets/audio/bgm-2.mp3', title: { zh: '學院的背景音樂（鋼琴版）', en: 'Academy background music (Piano version)', ja: '学院のBGM（ピアノ版）' } }] } },
      ],
      profiles: [
        { img: 'xiaoxi', name: { zh: '小希', en: 'Kisa-chan', ja: 'きさちゃん' }, role: { zh: '學院看板娘・2D 虛擬女僕', en: 'Academy mascot — 2D virtual maid', ja: '学院の看板娘・2Dバーチャルメイド' }, desc: { zh: '住在學院裡的看板娘。幸運物：小星星、月亮胸針；幸運色：月光金。', en: 'The academy mascot who lives right here in the academy. Lucky items: little stars and a moon brooch; lucky colour: moonlight gold.', ja: '学院に住む看板娘。ラッキーアイテム：小さな星と月のブローチ。ラッキーカラー：月光ゴールド。' } },
        { img: 'assets/img/maid_coco.jpg', ig: 'sci.maid.coco', name: { zh: 'ここ（coco）', en: 'Coco', ja: 'ここ（coco）' }, role: { zh: '女僕長', en: 'Head maid', ja: 'メイド長' } },
        { img: 'assets/img/maid_yaki.jpg', ig: 'sci.maid.yaki', name: { zh: 'やき（yaki）', en: 'Yaki', ja: 'やき（yaki）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'あゆ（ayu）', en: 'Ayu', ja: 'あゆ（ayu）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'りんね（rinne）', en: 'Rinne', ja: 'りんね（rinne）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'かえで（kaede）', en: 'Kaede', ja: 'かえで（kaede）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'のみ（nomi）', en: 'Nomi', ja: 'のみ（nomi）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { img: 'assets/img/maid_miyu.jpg', ig: 'sci.maid.miyu', name: { zh: 'みゆ（miyu）', en: 'Miyu', ja: 'みゆ（miyu）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { img: 'assets/img/maid_mio.jpg', ig: 'sci.maid.mio', name: { zh: 'みお（mio）', en: 'Mio', ja: 'みお（mio）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { img: 'assets/img/maid_hina.jpg', ig: 'sci.maid.hina', name: { zh: 'ひな（hina）', en: 'Hina', ja: 'ひな（hina）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'えみり（emiri）', en: 'Emiri', ja: 'えみり（emiri）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'るな（runa）', en: 'Runa', ja: 'るな（runa）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { img: 'assets/img/maid_noa.jpg', ig: 'sci.maid.noa', name: { zh: 'のあ（noa）', en: 'Noa', ja: 'のあ（noa）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'れい（rei）', en: 'Rei', ja: 'れい（rei）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'りりか（ririka）', en: 'Ririka', ja: 'りりか（ririka）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'るり（ruri）', en: 'Ruri', ja: 'るり（ruri）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { img: 'assets/img/maid_ayane.jpg', ig: 'sci.maid.ayane', name: { zh: 'あやね（ayane）', en: 'Ayane', ja: 'あやね（ayane）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'れいな（reina）', en: 'Reina', ja: 'れいな（reina）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'あやみ（ayami）', en: 'Ayami', ja: 'あやみ（ayami）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { img: 'assets/img/maid_izumi.jpg', ig: 'sci.maid.izumi', name: { zh: 'いずみ（izumi）', en: 'Izumi', ja: 'いずみ（izumi）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'りお（rio）', en: 'Rio', ja: 'りお（rio）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'はか（haka）', en: 'Haka', ja: 'はか（haka）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'みねっと（minetto）', en: 'Minetto', ja: 'みねっと（minetto）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'れん（ren）', en: 'Ren', ja: 'れん（ren）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'しぐれ（shigure）', en: 'Shigure', ja: 'しぐれ（shigure）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
        { name: { zh: 'ゆい（yui）', en: 'Yui', ja: 'ゆい（yui）' }, role: { zh: '實習女僕', en: 'Trainee maid', ja: '見習いメイド' } },
      ]
    },

     
    maidlab: {
      building: 'clubhouse', base: [1125, 634],
      chars: [{ src: 'assets/img/maid_heart.webp', ar: 0.5, x: 300, y: 600, h: 400, from: 'l',
        line: { zh: '主人，歡迎來到女僕研究社！這份心意，請收下。', en: 'Welcome to the Maid Research Club, Master! This heart is for you.', ja: 'ご主人様、メイド研究会へようこそ！この気持ち、受け取ってください。' },
        actions: [{ spot: 'shop', label: { zh: '買線上拍立得', en: 'Buy online Polaroids', ja: 'オンラインチェキを買う' } }] }],
      scene: { src: 'assets/img/room_maidlab.webp', srcLarge: 'assets/img/room_maidlab.webp', width: 1125, height: 634,
        alt: { zh: '放課後女僕研究社的社團教室：木課桌椅、講台、黑板與甜點推車', en: 'The Maid Research Club room: wooden desks, a podium, a blackboard and a dessert cart', ja: '放課後メイド研究会の部室：木の机と椅子、演台、黒板とデザートワゴン' } },
      name: { zh: '放課後女僕研究社', en: 'After-School Maid Research Club', ja: '放課後メイド研究会' },
      role: { zh: '社團教室', en: 'Club room', ja: '部室' },
      lead: { zh: '放課後，女僕們在這裡研究怎麼把服務做得更好。', en: 'After school, the maids gather here to study how to serve even better.', ja: '放課後、メイドたちがここで、もっと良いおもてなしを研究しています。' },
      info: [{ zh: '放課後，女僕們在這裡研究怎麼把服務做得更好——泡茶的溫度、端盤子的姿勢、迎接主人的第一句話，都在這間教室裡反覆練習。', en: 'After school, the maids study here how to serve even better — the temperature of the tea, how to carry a tray, the first words of welcome — all practised again and again in this room.', ja: '放課後、メイドたちはここで、もっと良いおもてなしを研究しています。お茶の温度、トレイの持ち方、ご主人様への最初のひとこと——すべてこの教室で繰り返し練習しています。' },
        { zh: '桌上的拍立得相機是社團的小舖，會員可以在這裡買線上拍立得和小道具。', en: 'The instant camera on the desk is our Polaroid Shop. Members can buy online Polaroids and little extras here.', ja: '机の上のチェキカメラが、部のチェキのお店です。会員の方はここでオンラインチェキや小物を買えます。' },
        { zh: '另一張桌上的畫盤可以線上訂餐。入座的會員用 LINE 登入，餐點就會送到自己的桌上。', en: 'The drawing plate on the other desk is for ordering food online. Seated members sign in with LINE, and the meal comes straight to their table.', ja: 'もうひとつの机にあるお絵描きプレートから、オンラインで注文できます。ご着席の会員の方がLINEでログインすると、お食事をお席までお届けします。' }],
      spots: [
        { id: 'shop', nodot: true, r: [593, 376, 64, 58], art: { src: 'maidlab_desk', r: [518.34, 363.77, 159.79, 68.38] }, label: { zh: '買線上拍立得', en: 'Buy online Polaroids', ja: 'オンラインチェキを買う' }, panel: { type: 'shop', title: { zh: '拍立得小舖', en: 'Polaroid Shop', ja: 'チェキのお店' } } },
        { id: 'order', nodot: true, r: [750, 350, 112, 46], art: { src: 'maidlab_plate', r: [744, 336, 124, 64] }, label: { zh: '線上訂餐', en: 'Order online', ja: 'オンライン注文' }, panel: { type: 'order', title: { zh: '線上訂餐', en: 'Order online', ja: 'オンライン注文' } } },
        { id: 'podium', r: [701, 264, 74, 68], label: { zh: '講台：社團介紹', en: 'Podium: about the club', ja: '演台：部の紹介' }, primary: true,
          panel: { type: 'doc', title: { zh: '放課後女僕研究社', en: 'After-School Maid Research Club', ja: '放課後メイド研究会' },
            body: [
              { zh: '這裡是放課後女僕研究社的社團教室。學院的女僕咖啡廳，就是這個社團的放課後活動——研究泡茶、甜點與待客之道，把每一次服務都做到最好。', en: 'This is the club room of the After-School Maid Research Club. The academy’s maid café is this club’s after-school activity — studying tea, desserts and the art of hospitality, so that every service is the best it can be.', ja: 'ここは放課後メイド研究会の部室です。学院のメイド喫茶は、この部の放課後活動——お茶とデザート、そしておもてなしを研究して、ひとつひとつのサービスを最高のものにしています。' },
            ] } },
        { id: 'blackboard', r: [821, 165, 273, 133], label: { zh: '黑板：今日的研究課題', en: 'Blackboard: today’s topic', ja: '黒板：今日の研究テーマ' },
          panel: { type: 'doc', title: { zh: '今日的研究課題', en: 'Today’s research topic', ja: '今日の研究テーマ' },
            body: [{ zh: '黑板上寫著今天的研究課題：怎麼在主人進門的第一眼，就讓他覺得「回來了」。答案還在討論中——茶先泡好，笑容也是。', en: 'On the blackboard is today’s research topic: how to make a master feel “I’m home” the moment he walks in. The answer is still under discussion — start with the tea, and have the smile ready too.', ja: '黒板には今日の研究テーマが書かれています。ご主人様が扉を開けた瞬間に「ただいま」と感じてもらうには、どうすればいいか。答えはまだ議論中——まずはお茶を入れて、笑顔も準備しておくこと。' }] } },
        { id: 'cart', r: [1002, 300, 110, 83], label: { zh: '甜點推車', en: 'Dessert cart', ja: 'デザートワゴン' },
          panel: { type: 'doc', title: { zh: '茶具與甜點推車', en: 'Tea set and dessert cart', ja: 'お茶とデザートのワゴン' },
            body: [{ zh: '推車上是練習用的茶具與甜點塔。泡壞的茶不端出去，練習用的甜點，倒是常常被大家自己吃掉。', en: 'The cart holds the practice tea set and a tower of desserts. Tea that didn’t turn out never gets served — the practice desserts, though, have a habit of being eaten by the club itself.', ja: 'ワゴンには練習用のお茶道具とデザートタワーが載っています。失敗したお茶は決して出しませんが、練習用のデザートは、なぜかみんなのお腹に消えていきます。' }] } }
      ]
    },

     
    keion: {
      building: 'clubhouse', base: [1125, 633],
      chars: [{ src: 'assets/img/maid_mic.webp', ar: 0.5, x: 505, y: 580, h: 380, from: 'l',
        line: { zh: '剛唱完一首！要聽我再唱一首嗎？', en: 'Just finished a song! Want to hear one more?', ja: '一曲歌い終わったところです！もう一曲、聞いてくれますか？' } }],
      scene: { src: 'assets/img/room_keion.webp', srcLarge: 'assets/img/room_keion.webp', width: 1125, height: 633,
        alt: { zh: '輕音部的部室：爵士鼓、電吉他、電子鋼琴與譜架', en: 'The Light Music Club room: drums, electric guitars, an electric piano and music stands', ja: '軽音部の部室：ドラム、エレキギター、電子ピアノと譜面台' } },
      name: { zh: '輕音部', en: 'Light Music Club', ja: '軽音部' },
      role: { zh: '社團教室', en: 'Club room', ja: '部室' },
      lead: { zh: '放學後，鼓聲、琴聲和笑聲，會從這間部室的窗戶漏出去。', en: 'After school, drums, piano and laughter drift out of this room’s windows.', ja: '放課後、ドラムとピアノと笑い声が、この部室の窓から漏れてきます。' },
      info: [{ zh: '輕音部的部室。放學後，鼓聲、琴聲和笑聲會從窗戶漏出去。', en: 'The Light Music Club room. After school, drums, piano and laughter drift out of the windows.', ja: '軽音部の部室です。放課後、ドラムとピアノと笑い声が窓から漏れてきます。' }],
      spots: [
        { id: 'piano', r: [52, 342, 180, 140], label: { zh: '鋼琴：輕音部的歌', en: 'Piano: club songs', ja: 'ピアノ：軽音部のうた' }, primary: true,
          panel: { type: 'player', loop: true, title: { zh: '輕音部的歌（鋼琴版）', en: 'Songs of the Light Music Club (Piano versions)', ja: '軽音部のうた（ピアノ版）' },
            intro: { zh: '輕音部收著的歌，鋼琴版。點一首，就把它換成現在的背景音樂。', en: 'Songs kept by the Light Music Club, in piano versions. Pick one to make it the background music.', ja: '軽音部が持っている曲のピアノ版。選ぶと、その曲がBGMになります。' },
            tracks: [
              { src: 'assets/audio/lightmusic-01-bell-ga-hirari-natte-piano.mp3', title: { zh: '鈴聲輕響（鋼琴版）', en: 'Bell ga Hirari Natte (Piano version)', ja: 'ベルがひらり鳴って（ピアノ版）' } },
              { src: 'assets/audio/lightmusic-02-haneru-kokoro-de-piano.mp3', title: { zh: '雀躍的心（鋼琴版）', en: 'Haneru Kokoro de (Piano version)', ja: '跳ねる心で（ピアノ版）' } },
              { src: 'assets/audio/lightmusic-03-tobira-ga-hiraitara-piano.mp3', title: { zh: '當門扉開啟時（鋼琴版）', en: 'Tobira ga Hiraitara (Piano version)', ja: '扉が開いたら（ピアノ版）' } },
              { src: 'assets/audio/kirakira-monogatari-piano.mp3', title: { zh: '閃亮亮的故事（鋼琴版）', en: 'Kirakira Monogatari (Piano version)', ja: 'きらきら物語（ピアノ版）' } },
              { src: 'assets/audio/hirari-to-hibiku-chiisana-oto-piano.mp3', title: { zh: '輕輕響起的小聲音（鋼琴版）', en: 'Hirari to Hibiku Chiisana Oto (Piano version)', ja: 'ひらりと響く小さな音（ピアノ版）' } },
              { src: 'assets/audio/watashi-dake-no-boukentan-piano.mp3', title: { zh: '只屬於我的冒險譚（鋼琴版）', en: 'Watashi Dake no Boukentan (Piano version)', ja: '私だけの冒険譚（ピアノ版）' } },
              { src: 'assets/audio/lightmusic-07-gogo-no-akari-piano.mp3', title: { zh: '午後的燈光（鋼琴版）', en: 'Afternoon Light (Piano version)', ja: '午後の灯り（ピアノ版）' } },
              { src: 'assets/audio/bgm-2.mp3', title: { zh: '學院主題曲（鋼琴版）', en: 'Academy Theme (Piano version)', ja: '学院テーマソング（ピアノ版）' } }
            ] } },
        { id: 'drums', r: [295, 250, 160, 250], label: { zh: '爵士鼓：輕音部的歌', en: 'Drums: club songs', ja: 'ドラム：軽音部のうた' },
          panel: { type: 'player', loop: true, title: { zh: '輕音部的歌', en: 'Songs of the Light Music Club', ja: '軽音部のうた' },
            intro: { zh: '鼓是輕音部的心跳。這裡收的是帶人聲的版本。點一首，就把它換成現在的背景音樂。', en: 'The drums are the Light Music Club’s heartbeat. These are the versions with vocals. Pick one to make it the background music.', ja: 'ドラムは軽音部の心臓の音。ここにはボーカル入りの版を収めています。選ぶと、その曲がBGMになります。' },
            tracks: [
              { src: 'assets/audio/lightmusic-01-bell-ga-hirari-natte.mp3', title: { zh: '鈴聲輕響', en: 'Bell ga Hirari Natte', ja: 'ベルがひらり鳴って' } },
              { src: 'assets/audio/lightmusic-02-haneru-kokoro-de.mp3', title: { zh: '雀躍的心', en: 'Haneru Kokoro de', ja: '跳ねる心で' } },
              { src: 'assets/audio/lightmusic-03-tobira-ga-hiraitara.mp3', title: { zh: '當門扉開啟時', en: 'Tobira ga Hiraitara', ja: '扉が開いたら' } },
              { src: 'assets/audio/lightmusic-04-kirakira-monogatari.mp3', title: { zh: '閃亮亮的故事', en: 'Kirakira Monogatari', ja: 'きらきら物語' } },
              { src: 'assets/audio/lightmusic-05-hirari-to-hibiku-chiisana-oto.mp3', title: { zh: '輕輕響起的小聲音', en: 'Hirari to Hibiku Chiisana Oto', ja: 'ひらりと響く小さな音' } },
              { src: 'assets/audio/yume-no-hane.mp3', title: { zh: '夢的羽翼', en: 'Yume no Hane', ja: '夢の羽根' } },
              { src: 'assets/audio/watashi-dake-no-boukentan.mp3', title: { zh: '只屬於我的冒險譚', en: 'Watashi Dake no Boukentan', ja: '私だけの冒険譚' } },
              { src: 'assets/audio/lightmusic-06-yosomi-kinshi.mp3', title: { zh: '不准東張西望', en: 'No Looking Away', ja: 'よそ見禁止です' } },
              { src: 'assets/audio/lightmusic-07-gogo-no-akari.mp3', title: { zh: '午後的燈光', en: 'Afternoon Light', ja: '午後の灯り' } },
              { src: 'assets/audio/lightmusic-08-madamada-oyasumi-shinaide.mp3', title: { zh: '還不要說晚安', en: 'Don\'t Say Goodnight Yet', ja: 'まだまだおやすみしないで' } },
              { src: 'assets/audio/lightmusic-09-pocket-ni-nokoru-haru.mp3', title: { zh: '留在口袋裡的春天', en: 'Spring Left in My Pocket', ja: 'ポケットに残る春' } },
              { src: 'assets/audio/lightmusic-10-tamatama-desu.mp3', title: { zh: '只是剛好而已', en: 'Just a Coincidence', ja: 'たまたまです' } },
              { src: 'assets/audio/bgm.mp3', title: { zh: '學院主題曲', en: 'Academy Theme', ja: '学院テーマソング' } }
            ] } },
        { id: 'guitars', r: [709, 307, 104, 164], label: { zh: '電吉他：輕音部的歌', en: 'Electric guitars: club songs', ja: 'エレキギター：軽音部のうた' },
          panel: { type: 'player', loop: true, title: { zh: '輕音部的歌（純音樂版）', en: 'Songs of the Light Music Club (Instrumental versions)', ja: '軽音部のうた（インストゥルメンタル版）' },
            intro: { zh: '兩把電吉他和牆邊的木吉他。這裡收的是純音樂版。點一首，就把它換成現在的背景音樂。', en: 'Two electric guitars and an acoustic by the wall. These are the instrumental versions. Pick one to make it the background music.', ja: 'エレキギターが2本と、壁際のアコースティックギター。ここにはインストゥルメンタル版を収めています。選ぶと、その曲がBGMになります。' },
            tracks: [
              { src: 'assets/audio/lightmusic-01-bell-ga-hirari-natte-violin.mp3', title: { zh: '鈴聲輕響（純音樂）', en: 'Bell ga Hirari Natte (Instrumental)', ja: 'ベルがひらり鳴って（インストゥルメンタル）' } },
              { src: 'assets/audio/lightmusic-02-haneru-kokoro-de-violin.mp3', title: { zh: '雀躍的心（純音樂）', en: 'Haneru Kokoro de (Instrumental)', ja: '跳ねる心で（インストゥルメンタル）' } },
              { src: 'assets/audio/lightmusic-03-tobira-ga-hiraitara-violin.mp3', title: { zh: '當門扉開啟時（純音樂）', en: 'Tobira ga Hiraitara (Instrumental)', ja: '扉が開いたら（インストゥルメンタル）' } },
              { src: 'assets/audio/lightmusic-04-kirakira-monogatari-violin.mp3', title: { zh: '閃亮亮的故事（純音樂）', en: 'Kirakira Monogatari (Instrumental)', ja: 'きらきら物語（インストゥルメンタル）' } },
              { src: 'assets/audio/lightmusic-05-hirari-to-hibiku-chiisana-oto-violin.mp3', title: { zh: '輕輕響起的小聲音（純音樂）', en: 'Hirari to Hibiku Chiisana Oto (Instrumental)', ja: 'ひらりと響く小さな音（インストゥルメンタル）' } },
              { src: 'assets/audio/yume-no-hane-violin.mp3', title: { zh: '夢的羽翼（純音樂）', en: 'Yume no Hane (Instrumental)', ja: '夢の羽根（インストゥルメンタル）' } },
              { src: 'assets/audio/watashi-dake-no-boukentan-violin.mp3', title: { zh: '只屬於我的冒險譚（純音樂）', en: 'Watashi Dake no Boukentan (Instrumental)', ja: '私だけの冒険譚（インストゥルメンタル）' } },
              { src: 'assets/audio/lightmusic-07-gogo-no-akari-violin.mp3', title: { zh: '午後的燈光（純音樂）', en: 'Afternoon Light (Instrumental)', ja: '午後の灯り（インストゥルメンタル）' } },
              { src: 'assets/audio/bgm-3.mp3', title: { zh: '學院主題曲（純音樂）', en: 'Academy Theme (Instrumental)', ja: '学院テーマソング（インストゥルメンタル）' } }
            ] } },
        { id: 'stand', r: [618, 330, 90, 200], label: { zh: '譜架：輕音部的歌詞', en: 'Music stand: song lyrics', ja: '譜面台：軽音部の歌詞' },
          panel: { type: 'lyrics', title: { zh: '輕音部的歌詞', en: 'Light Music Club Lyrics', ja: '軽音部の歌詞' },
            intro: { zh: '譜架上放著輕音部的歌詞本。點一首歌，看它的歌詞，也可以直接播放。', en: 'The club’s lyric book sits on the stand. Pick a song to read its lyrics — or play it right away.', ja: '譜面台には軽音部の歌詞ノートが置いてあります。曲を選ぶと歌詞が見られて、そのまま再生もできます。' },
            songs: [
              { src: 'assets/audio/lightmusic-01-bell-ga-hirari-natte.mp3', title: { zh: '鈴聲輕響', en: 'Bell ga Hirari Natte', ja: 'ベルがひらり鳴って' }, lyrics: { ja: "風が窓から来て\n穏やかな笑顔咲かせる\nスコーンの香りが\nふわりと広がるよ\n\nベルがひらり鳴って\n幸せが舞い降りる\n楽しいこといっぱい\n今日も待ってるよ\n\nひとつひとつの瞬間\n大切にしたいの\n\n朝の光が差して\n友達と歩く道\n小さな夢抱いて\nどこまでも行こうよ\n\n風がそっと囁く\n未来はきらきらと\n心配なんていらない\n笑って進もうね\n\nいつまでもこのまま\n無邪気な気持ちで", zh: "風從窗邊吹來\n讓溫柔的笑容綻放\n司康的香氣\n輕輕地飄散開來\n\n鈴聲輕輕響起\n幸福翩然降臨\n滿滿開心的事\n今天也在等著你\n\n一個一個的瞬間\n都想好好珍惜\n\n晨光灑落下來\n和朋友一起走的路\n懷抱小小的夢\n一起走到天涯海角\n\n風輕輕地低語\n未來閃閃發亮\n什麼都不用擔心\n笑著向前走吧\n\n願一直像這樣\n懷著天真的心情", en: "The wind comes through the window\nbringing gentle smiles into bloom\nthe scent of scones\ndrifts softly through the air\n\nThe bell rings with a flutter\nand happiness comes dancing down\nso many joyful things\nare waiting for you today\n\nEvery single moment\nI want to hold it dear\n\nMorning light pours in\non the road I walk with friends\nholding a small dream close\nlet's go as far as we can\n\nThe wind whispers softly\nthe future sparkles bright\nthere's nothing to worry about\nlet's walk on with a smile\n\nJust like this, forever\nwith an innocent heart" } },
              { src: 'assets/audio/lightmusic-02-haneru-kokoro-de.mp3', title: { zh: '雀躍的心', en: 'Haneru Kokoro de', ja: '跳ねる心で' }, lyrics: { ja: "朝の窓を開けたら\n風が頬をくすぐった\n昨日の迷いは置いて\n新しいページをめくる\n\n小さな一歩でも\nちゃんと前へ進む\n君が笑うその瞬間\n世界が弾むよ\n\n跳ねる心で　今日を走ろう\n君と見つけた　青い空へ\n転んだっていい　また笑えたら\nこの瞬間が宝物\n跳ねる心で　夢を追いかけて\n遠回りだって　悪くないね\n君の隣で　歌っている\n明日もきっと　輝くから\n\n駅までの道すがら\n知らない花が咲いてた\n何気ない会話にも\n宝物が隠れてる\n\n急がなくていい\n自分の歩幅で\n君と歩いたこの道が\n答えになるよ\n\n跳ねる心で　今日を走ろう\n君と見つけた　青い空へ\n転んだっていい　また笑えたら\nこの瞬間が宝物\n跳ねる心で　夢を追いかけて\n遠回りだって　悪くないね\n君の隣で　歌っている\n明日もきっと　輝くから\n\nもしも雨の日が来ても\n傘を分け合えばいい\n君がくれた勇気が\n私を前へ導く\n\n跳ねる心で　今日を走ろう\n君と見つけた　青い空へ\n転んだっていい　また笑えたら\nこの瞬間が宝物\n跳ねる心で　夢を追いかけて\n遠回りだって　悪くないね\n君の隣で　歌っている\n明日もきっと　輝くから\n\n明日もきっと　輝くから", zh: "打開早晨的窗\n風輕撫我的臉頰\n把昨日的迷惘放下\n翻開新的一頁\n\n就算只是一小步\n也確實在向前走\n你笑的那一瞬間\n世界都雀躍起來\n\n用雀躍的心 奔向今天\n朝著與你找到的 那片藍天\n跌倒也沒關係 只要能再笑出來\n這一瞬間就是寶物\n用雀躍的心 追逐夢想\n繞點遠路 也不壞呢\n在你身邊 唱著歌\n明天一定 也會閃閃發亮\n\n去車站的路上\n開著不知名的花\n就連平凡的對話裡\n也藏著寶物\n\n不用著急\n用自己的步調\n和你一起走過的這條路\n就會成為答案\n\n用雀躍的心 奔向今天\n朝著與你找到的 那片藍天\n跌倒也沒關係 只要能再笑出來\n這一瞬間就是寶物\n用雀躍的心 追逐夢想\n繞點遠路 也不壞呢\n在你身邊 唱著歌\n明天一定 也會閃閃發亮\n\n就算雨天來臨\n共撐一把傘就好\n你給我的勇氣\n引領我向前\n\n用雀躍的心 奔向今天\n朝著與你找到的 那片藍天\n跌倒也沒關係 只要能再笑出來\n這一瞬間就是寶物\n用雀躍的心 追逐夢想\n繞點遠路 也不壞呢\n在你身邊 唱著歌\n明天一定 也會閃閃發亮\n\n明天一定 也會閃閃發亮", en: "When I open the morning window\nthe wind tickles my cheeks\nI leave yesterday's doubts behind\nand turn to a brand-new page\n\nEven a tiny step\nis still moving forward\nthe moment you smile\nthe whole world leaps with joy\n\nWith a leaping heart, let's run into today\ntoward the blue sky we found together\nit's fine to fall, as long as we can laugh again\nthis moment is a treasure\nWith a leaping heart, chase our dreams\na detour now and then isn't so bad\nsinging here beside you\ntomorrow will surely shine too\n\nOn the way to the station\nan unknown flower was blooming\neven in the smallest conversations\ntreasures are hiding\n\nNo need to hurry\nat my own pace\nthis road I walked with you\nwill become the answer\n\nWith a leaping heart, let's run into today\ntoward the blue sky we found together\nit's fine to fall, as long as we can laugh again\nthis moment is a treasure\nWith a leaping heart, chase our dreams\na detour now and then isn't so bad\nsinging here beside you\ntomorrow will surely shine too\n\nEven if a rainy day comes\nwe can share one umbrella\nthe courage you gave me\nleads me onward\n\nWith a leaping heart, let's run into today\ntoward the blue sky we found together\nit's fine to fall, as long as we can laugh again\nthis moment is a treasure\nWith a leaping heart, chase our dreams\na detour now and then isn't so bad\nsinging here beside you\ntomorrow will surely shine too\n\nTomorrow will surely shine too" } },
              { src: 'assets/audio/lightmusic-03-tobira-ga-hiraitara.mp3', title: { zh: '當門扉開啟時', en: 'Tobira ga Hiraitara', ja: '扉が開いたら' }, lyrics: { ja: "扉が開いたら\n笑顔でお迎えしよう\n湯気のカフェオレ\n甘い香り踊る\n\nベルが鳴るたびに\n嬉しさ広がってく\n賑やかなひととき\n一緒に楽しもう\n\nトレイ運びながら\n小さな幸せ届ける\n\n陽射しが降り注ぐ\n友達と笑い合う\n小さな夢抱えて\n穏やかに進んでく\n\n風がそっと誘うよ\nきらきらした日々\n悩みは吹き飛ばして\nずっと笑っていよう\n\nこの幸せの音\nずっと忘れないで\n優しい気持ちのまま\n歩いていこう", zh: "當門扉開啟時\n用笑容迎接你\n熱氣蒸騰的咖啡歐蕾\n甜美的香氣舞動\n\n每當鈴聲響起\n喜悅就蔓延開來\n熱鬧的時光\n一起來享受吧\n\n一邊端著托盤\n一邊送上小小的幸福\n\n陽光灑落\n和朋友相視而笑\n懷抱小小的夢\n平穩地向前走\n\n風輕輕地邀請\n閃閃發亮的日子\n把煩惱都吹走\n一直笑著吧\n\n這幸福的聲音\n永遠不要忘記\n懷著溫柔的心情\n走下去吧", en: "When the door opens\nI'll greet you with a smile\nsteaming café au lait\nits sweet scent dancing\n\nEvery time the bell rings\njoy keeps spreading\na lively little moment\nlet's enjoy it together\n\nCarrying the tray\ndelivering small happiness\n\nSunlight pours down\nlaughing with friends\nholding a small dream\nwalking on, calmly\n\nThe wind gently invites us\nto sparkling days\nblow all worries away\nlet's keep on smiling\n\nThis sound of happiness\nplease never forget it\nwith a gentle heart\nlet's walk on" } },
              { src: 'assets/audio/lightmusic-04-kirakira-monogatari.mp3', title: { zh: '閃亮亮的故事', en: 'Kirakira Monogatari', ja: 'きらきら物語' }, lyrics: { ja: "朝の風が 呼んでいる\nわくわくした 気持ち\n色んな夢 集めよう\nきっと叶うはずだよ\n\nきらきらと 輝いてる\n私だけの 物語\n笑い声 響かせて\n楽しい日 続けよう\n\n少しの勇気 持ったら\n何でもできる 気がする\n遠い未来 目指して\n一歩ずつ進もう\n\nきらきらと 輝いてる\n風に乗って 進んで\n私だけの 物語\n笑い声 響かせて\n楽しい日 続けよう\n\n甘い願い 乗せて\nふわり 飛んでいく\n\n足取り軽く 進んでく\n胸の中は いっぱいだ\n素敵なこと 待ってる\n今日もはじまるよ\n\nリズムに乗って 踊ろう\n自由な気持ち そのまま\nどんな時も 笑顔で\n夢を追いかけよう\n\n雨が降っても 大丈夫\n晴れる日が 来るから\n綺麗な虹 見つけたら\n願いをかけてみよう\n\nきらきらと 踊ろう\n自由な気持ち そのまま\nどんな時も 笑顔で\n夢を追いかけよう\n\n新しい 毎日が\n待っているよ", zh: "晨風在呼喚\n雀躍的心情\n把各式各樣的夢收集起來\n一定會實現的\n\n閃閃發亮\n只屬於我的故事\n讓笑聲響起\n讓快樂的日子繼續\n\n只要有一點勇氣\n就覺得什麼都做得到\n朝著遙遠的未來\n一步一步向前走\n\n閃閃發亮\n乘著風向前進\n只屬於我的故事\n讓笑聲響起\n讓快樂的日子繼續\n\n乘著甜蜜的願望\n輕輕飛起來\n\n腳步輕快地向前\n心中滿滿的\n美好的事在等著\n今天也開始了\n\n跟著節奏跳舞吧\n就帶著自由的心情\n無論何時都笑著\n追逐夢想吧\n\n就算下雨也沒關係\n因為放晴的日子會來\n找到美麗的彩虹時\n試著許個願吧\n\n閃閃地跳舞吧\n就帶著自由的心情\n無論何時都笑著\n追逐夢想吧\n\n新的每一天\n在等著你", en: "The morning wind is calling\na heart full of excitement\nlet's gather all kinds of dreams\nthey'll surely come true\n\nSparkling and shining\na story all my own\nlet laughter ring out\nlet the happy days go on\n\nWith just a little courage\nI feel I can do anything\ntoward the far-off future\nstep by step, let's go\n\nSparkling and shining\nriding the wind, moving on\na story all my own\nlet laughter ring out\nlet the happy days go on\n\nRiding a sweet wish\nfloating gently into the sky\n\nWalking on with light steps\nmy heart is full\nwonderful things are waiting\ntoday begins again\n\nLet's dance to the rhythm\nwith a free heart, just as we are\nsmiling whatever comes\nlet's chase our dreams\n\nEven if it rains, it's all right\nsunny days will come\nwhen you find a beautiful rainbow\ntry making a wish\n\nLet's dance, sparkling\nwith a free heart, just as we are\nsmiling whatever comes\nlet's chase our dreams\n\nBrand-new days\nare waiting for you" } },
              { src: 'assets/audio/lightmusic-05-hirari-to-hibiku-chiisana-oto.mp3', title: { zh: '輕輕響起的小聲音', en: 'Hirari to Hibiku Chiisana Oto', ja: 'ひらりと響く小さな音' }, lyrics: { ja: "風がそっと 通り過ぎて\n光の粒 揺れている\n遠くの雲 ゆっくりと\n夜の夢 運んでく\n\nひらりと響く 小さな音\n心の奥 照らしていく\n歩いていこう このままで\n柔らかな 時の中で\n\n葉が揺れる 静かな午後\n手を伸ばせば 届きそう\n迷いもいつか 溶けてゆく\n穏やかな 音色になる\n\nひらりと響く 小さな音\n心の奥 照らしていく\n歩いていこう このままで\n柔らかな 時の中で\n\n風は続く どこまでも\n優しく 響いている", zh: "風輕輕吹過\n光的粒子搖曳著\n遠方的雲 緩緩地\n載著夜的夢\n\n輕輕響起的小聲音\n照亮內心深處\n就這樣走下去吧\n在柔和的時光裡\n\n葉子搖曳的寧靜午後\n伸出手彷彿就能夠到\n迷惘總有一天會融化\n化作平穩的音色\n\n輕輕響起的小聲音\n照亮內心深處\n就這樣走下去吧\n在柔和的時光裡\n\n風會一直吹向遠方\n溫柔地迴響著", en: "The wind passes softly by\ngrains of light are swaying\ndistant clouds, slowly\ncarry the night's dreams\n\nA small sound, ringing softly\nlighting up the depths of my heart\nlet's keep walking, just like this\nin the gentle flow of time\n\nA quiet afternoon, leaves swaying\nreach out, and it almost touches\neven doubts will melt someday\ninto a calm, gentle tone\n\nA small sound, ringing softly\nlighting up the depths of my heart\nlet's keep walking, just like this\nin the gentle flow of time\n\nThe wind goes on, to the ends of the earth\nechoing tenderly" } },
              { src: 'assets/audio/yume-no-hane.mp3', title: { zh: '夢的羽翼', en: 'Yume no Hane', ja: '夢の羽根' }, lyrics: { ja: "青い空に 手を伸ばし\n小さな願い 浮かべて\n風に乗って 歩き出す\n輝く日を待ってる\n\n夢の羽根 広げたら\nどこまでも 飛べるよ\nときめきを 抱きしめて\n明日へと 走ろう\n\n道の花が 笑ってる\n不安なんて 吹き飛ばし\n自分らしく 進んでく\n新しい景色へ\n\n夢の羽根 広げたら\nどこまでも 飛べるよ\nときめきを 抱きしめて\n明日へと 走ろう\n\nずっと ずっと\n光の方へ", zh: "向藍天伸出手\n讓小小的願望漂浮\n乘著風邁出腳步\n等待閃耀的日子\n\n展開夢的羽翼\n就能飛向任何地方\n抱緊心動的感覺\n向明天奔去吧\n\n路邊的花在笑\n把不安都吹走\n做自己地向前走\n走向新的景色\n\n展開夢的羽翼\n就能飛向任何地方\n抱緊心動的感覺\n向明天奔去吧\n\n一直 一直\n朝著光的方向", en: "Reaching out to the blue sky\nletting a small wish float up\nriding the wind, I step out\nwaiting for a shining day\n\nSpread the wings of dreams\nand we can fly anywhere\nholding this fluttering feeling close\nlet's run toward tomorrow\n\nThe flowers by the road are smiling\nblowing all anxiety away\nbeing myself, moving forward\ntoward a brand-new view\n\nSpread the wings of dreams\nand we can fly anywhere\nholding this fluttering feeling close\nlet's run toward tomorrow\n\nOn and on\ntoward the light" } },
              { src: 'assets/audio/watashi-dake-no-boukentan.mp3', title: { zh: '只屬於我的冒險譚', en: 'Watashi Dake no Boukentan', ja: '私だけの冒険譚' }, lyrics: { ja: "青い空に 手を伸ばし\n穏やかな 願いを\n小さな夢 拾っては\n胸に抱いていくよ\n\n光へ 向かっていく\n私だけの 冒険譚\n風の声 響かせて\n輝く日 続けよう\n\n少し迷う ときでも\n勇気出して 進もう\n遠い未来 待ってる\n光の方へ行こう\n\n光へ 向かっていく\n私だけの 冒険譚\n風の声 響かせて\n輝く日 続けよう\n\n雲を抜けて 走り出す\n歩みはもう 止まらない\nどんな夢も 叶えて\n明日へと向かってく\n\n光へ 向かっていく\n私だけの 冒険譚\n風の声 響かせて\n輝く日 続けよう\n\n光へ 向かっていく\n光の中へ", zh: "向藍天伸出手\n溫柔的願望\n拾起小小的夢\n抱在胸前走下去\n\n朝著光前進\n只屬於我的冒險譚\n讓風的聲音響起\n讓閃耀的日子繼續\n\n就算有點迷路的時候\n鼓起勇氣向前走\n遙遠的未來在等待\n朝著光的方向去吧\n\n朝著光前進\n只屬於我的冒險譚\n讓風的聲音響起\n讓閃耀的日子繼續\n\n穿過雲層奔跑而出\n腳步已經停不下來\n實現所有的夢\n朝著明天前進\n\n朝著光前進\n只屬於我的冒險譚\n讓風的聲音響起\n讓閃耀的日子繼續\n\n朝著光前進\n走進光裡", en: "Reaching out to the blue sky\na gentle wish\npicking up small dreams\nholding them to my heart as I go\n\nHeading toward the light\nmy very own adventure tale\nlet the voice of the wind ring out\nlet the shining days go on\n\nEven when I lose my way a little\nI'll find courage and go on\nthe far future is waiting\nlet's head toward the light\n\nHeading toward the light\nmy very own adventure tale\nlet the voice of the wind ring out\nlet the shining days go on\n\nBreaking through the clouds, running out\nmy steps can't be stopped anymore\nmake every dream come true\nheading into tomorrow\n\nHeading toward the light\nmy very own adventure tale\nlet the voice of the wind ring out\nlet the shining days go on\n\nHeading toward the light\ninto the light" } },
              { src: 'assets/audio/lightmusic-06-yosomi-kinshi.mp3', title: { zh: '不准東張西望', en: 'No Looking Away', ja: 'よそ見禁止です' }, lyrics: { ja: "ねぇ　ねぇ\n聞いてる？\nねぇ　ねぇ\nこっち向いて！\n\n新しい髪型なのに\n気づいてくれないの？\nさっきからそのスマホと\nにらめっこばかり\nわざと大きなため息\nついてみたりするけど\nどうしたのって聞かれても\n別に何でもない！\n\n一回　二回　三回\n呼んでも知らんぷり\nそろそろ怒っちゃうぞ\n\nねぇ　ねぇ　こっち向いて\nよそ見は禁止です\n今だけは私のこと\nちゃんと見ていてよ\nねぇ　ねぇ　もっともっと\n褒めてもいいんだよ\n可愛いって言われたら\n許してあげるかもね\n\nちらっ　ちらっ\nまだかな？\nちらっ　ちらっ\nもう知らない！\n\n楽しみにしてたプリン\n最後のひとつなのに\n半分ちょうだいだなんて\nずいぶん大胆ね\n仕方ないから今回は\n特別にあげちゃうけど\n嬉しそうな顔するの\nちょっとずるいよね\n\n一秒　二秒　三秒\n見つめ返されたら\nなんだか照れちゃうな\n\nねぇ　ねぇ　こっち向いて\nよそ見は禁止です\n今だけは私のこと\nちゃんと見ていてよ\nねぇ　ねぇ　もっともっと\n褒めてもいいんだよ\n可愛いって言われたら\n許してあげるかもね\n\nちらっ　ちらっ\nまだかな？\nちらっ　ちらっ\nもう知らない！\n\n本当はね\nほんのちょっとだけ\n寂しかったなんて\n絶対言わないから\n\nえっ？\n聞こえてたの？\n\nねぇ　ねぇ　こっち向いて\nよそ見は禁止です\n今だけじゃ足りないから\nずっと見ていてよ\nねぇ　ねぇ　もっともっと\n近づいてもいいよ\n私から言うのは\nなんだか悔しいけど\n\nねぇ　ねぇ\nこっち向いて\n一回だけだよ\n大好き！", zh: "欸　欸\n你有在聽嗎？\n欸　欸\n看向我這邊！\n\n明明換了新髮型\n你卻沒有發現？\n從剛才起就一直\n只顧著盯著手機看\n我故意大聲地\n嘆了口氣給你看\n就算你問我怎麼了\n我也只會說沒什麼！\n\n一次　兩次　三次\n叫你你也裝沒聽見\n我差不多要生氣了喔\n\n欸　欸　看向我這邊\n不准東張西望\n只有現在 請你\n好好地看著我\n欸　欸　再多一點也沒關係\n你可以多誇誇我喔\n如果你說我可愛的話\n說不定就原諒你了呢\n\n瞄一眼　瞄一眼\n還沒好嗎？\n瞄一眼　瞄一眼\n我不管你了！\n\n我期待已久的布丁\n明明是最後一個\n你居然說要分一半\n還真大膽呢\n沒辦法 這次就\n特別分給你吧\n但你那開心的表情\n有點狡猾呢\n\n一秒　兩秒　三秒\n被你回望的時候\n總覺得有點害羞呢\n\n欸　欸　看向我這邊\n不准東張西望\n只有現在 請你\n好好地看著我\n欸　欸　再多一點也沒關係\n你可以多誇誇我喔\n如果你說我可愛的話\n說不定就原諒你了呢\n\n瞄一眼　瞄一眼\n還沒好嗎？\n瞄一眼　瞄一眼\n我不管你了！\n\n其實啊\n我只是有一點點\n覺得寂寞而已\n但我絕對不會說出口\n\n欸？\n你都聽到了？\n\n欸　欸　看向我這邊\n不准東張西望\n只有現在還不夠\n要一直看著我喔\n欸　欸　再多一點\n可以再靠近一點喔\n要我自己開口說\n總覺得有點不甘心\n\n欸　欸\n看向我這邊\n只有這一次喔\n最喜歡你了！", en: "Hey, hey\nAre you listening?\nHey, hey\nLook my way!\n\nI got a new hairstyle\nand you didn't even notice?\nYou've been staring\nat your phone this whole time\nI let out a big sigh\non purpose, but\neven if you ask what's wrong\nI'll just say \"nothing!\"\n\nOnce, twice, three times\nyou still ignore me\nI'm about to get mad\n\nHey, hey, look my way\nNo looking away\nFor now, please\nkeep your eyes on me\nHey, hey, more and more\nyou can praise me more, you know\nIf you tell me I'm cute\nI might just forgive you\n\nPeek, peek\nIs it time yet?\nPeek, peek\nI won't care anymore!\n\nThe pudding I was saving\nit was the very last one\nand you ask for half of it\nhow bold of you\nOh well, just this once\nI'll share it with you, specially\nbut that happy face you make\nis kind of unfair\n\nOne second, two, three\nwhen you look back at me\nI get a little shy\n\nHey, hey, look my way\nNo looking away\nFor now, please\nkeep your eyes on me\nHey, hey, more and more\nyou can praise me more, you know\nIf you tell me I'm cute\nI might just forgive you\n\nPeek, peek\nIs it time yet?\nPeek, peek\nI won't care anymore!\n\nThe truth is\nI was just a little\nlonely, that's all\nbut I'll never say it\n\nHuh?\nYou heard that?\n\nHey, hey, look my way\nNo looking away\nJust now isn't enough\nkeep looking at me, always\nHey, hey, more and more\nyou can come closer\nIt feels frustrating\nto have to say it myself, but\n\nHey, hey\nLook my way\nJust this once\nI love you!" } },
              { src: 'assets/audio/lightmusic-07-gogo-no-akari.mp3', title: { zh: '午後的燈光', en: 'Afternoon Light', ja: '午後の灯り' }, lyrics: { ja: "雨上がりの 石畳\n濡れた窓に 映る空\nポットの湯気 ゆらゆらと\n午後の始まり 告げてる\n\nひと息つこう あわてずに\nここでは時間が 味方だよ\n\nひとくち飲めば 心がほどける\nもうひとくちで 笑顔になれる\nこの小さな店の隅で\n今日も誰かが 笑ってる\n\n棚の奥の 古い本\nページの端 折られたまま\n知らない誰かの 物語\nそっとめくって 読みふける\n\n言葉にならない 気持ちも\nここなら そっと置いていける\n\nひとくち飲めば 心がほどける\nもうひとくちで 笑顔になれる\nこの小さな店の隅で\n今日も誰かが 笑ってる\n\n角砂糖 二つ落として\n回るスプーン 音が鳴る\n甘さよりも この静けさ\n心にしみて あたたかい\n\nひとくち飲めば 心がほどける\nもうひとくちで 笑顔になれる\nこの小さな店の隅で\n今日も誰かが 笑ってる\n\n帰り道 振り返れば\n窓明かり まだ見えてる\nまた明日ね おやすみなさい", zh: "雨停後的 石板路\n濕潤的窗上 映著天空\n茶壺的蒸氣 裊裊升起\n宣告著 午後的開始\n\n喘口氣吧 不要慌張\n在這裡 時間是站在我們這邊的\n\n喝一口 心就鬆開了\n再一口 就能露出笑容\n在這間小店的角落\n今天也有人 在微笑著\n\n架子深處的 舊書\n書頁的邊角 還折著\n是某個陌生人的 故事\n輕輕翻開 沉浸其中\n\n說不出口的 心情\n在這裡 就能輕輕放下\n\n喝一口 心就鬆開了\n再一口 就能露出笑容\n在這間小店的角落\n今天也有人 在微笑著\n\n放進兩顆 方糖\n旋轉的湯匙 發出聲響\n比起甜味 這份寧靜\n滲進心裡 暖暖的\n\n喝一口 心就鬆開了\n再一口 就能露出笑容\n在這間小店的角落\n今天也有人 在微笑著\n\n回家的路上 回頭一望\n窗邊的燈光 還看得見\n明天見 晚安", en: "After the rain, the stone pavement\nthe sky reflected on the wet window\nsteam from the pot drifts and sways\ntelling us the afternoon has begun\n\nLet's take a breath, no need to hurry\nhere, time is on our side\n\nOne sip, and your heart unwinds\none more sip, and you'll smile\nin the corner of this little shop\nsomeone is smiling again today\n\nAn old book deep on the shelf\nits page corner still folded\na story of someone I don't know\nI turn the pages and lose myself in it\n\nFeelings that can't be put into words\ncan be gently left behind here\n\nOne sip, and your heart unwinds\none more sip, and you'll smile\nin the corner of this little shop\nsomeone is smiling again today\n\nTwo sugar cubes dropped in\nthe spoon stirs with a soft sound\nmore than the sweetness, this quiet\nseeps into my heart and warms it\n\nOne sip, and your heart unwinds\none more sip, and you'll smile\nin the corner of this little shop\nsomeone is smiling again today\n\nOn the way home, I look back\nthe window light is still there\nSee you tomorrow — good night" } },
              { src: 'assets/audio/lightmusic-08-madamada-oyasumi-shinaide.mp3', title: { zh: '還不要說晚安', en: 'Don\'t Say Goodnight Yet', ja: 'まだまだおやすみしないで' }, lyrics: { ja: "おそろいのパジャマで\nベッドに飛び込んだ\n枕をふたつ並べて\n今夜は眠らない\n\nカーテンを少し開けて\nお月様も仲間入り\n\nまだまだ おやすみしないで\n夜はこれからだもん\nこそこそ 内緒のお話\n星も耳をすませてる\nまだまだ おやすみしないで\nあとひとつ聞かせてよ\n\n冷蔵庫からこっそり\n持ち出したプリンを\nスプーンでつつきながら\n好きな人の話\n\n名前を言うその前に\n赤いほっぺでバレちゃった\n\nまだまだ おやすみしないで\n夜はこれからだもん\nこそこそ 内緒のお話\n星も耳をすませてる\nまだまだ おやすみしないで\nあとひとつ聞かせてよ\n\n先に眠った君の\n寝言がおかしくて\n声を押さえながら\n毛布をかけてあげた\n\nそろそろ おやすみしようか\n続きは夢の中で", zh: "穿著成套的睡衣\n撲進床裡\n並排著兩個枕頭\n今晚不睡覺\n\n把窗簾打開一點\n月亮也加入我們\n\n還不要 說晚安\n夜晚才正要開始呢\n悄悄地 說著秘密的話\n星星也豎起耳朵在聽\n還不要 說晚安\n再講一個給我聽嘛\n\n從冰箱裡 偷偷地\n拿出來的布丁\n一邊用湯匙戳著\n一邊聊著 喜歡的人\n\n在說出名字之前\n紅紅的臉頰 就露餡了\n\n還不要 說晚安\n夜晚才正要開始呢\n悄悄地 說著秘密的話\n星星也豎起耳朵在聽\n還不要 說晚安\n再講一個給我聽嘛\n\n先睡著的你\n說的夢話太好笑\n我忍住笑聲\n幫你蓋上了毯子\n\n差不多 該說晚安了吧\n續集 就在夢裡吧", en: "In our matching pajamas\nwe dive into bed\ntwo pillows side by side\nwe won't sleep tonight\n\nOpen the curtain a little\nand the moon joins in\n\nDon't say goodnight yet\nthe night is just beginning\nwhispering secret stories\neven the stars are listening\nDon't say goodnight yet\ntell me just one more\n\nSneaked out of the fridge\nthe pudding we took\npoking it with a spoon\nwe talk about the one we like\n\nBefore the name was even said\nmy red cheeks gave it away\n\nDon't say goodnight yet\nthe night is just beginning\nwhispering secret stories\neven the stars are listening\nDon't say goodnight yet\ntell me just one more\n\nYou fell asleep first\nyour sleep-talking was so funny\nholding back my laughter\nI tucked the blanket over you\n\nMaybe it's time to say goodnight\nto be continued, in our dreams" } },
              { src: 'assets/audio/lightmusic-09-pocket-ni-nokoru-haru.mp3', title: { zh: '留在口袋裡的春天', en: 'Spring Left in My Pocket', ja: 'ポケットに残る春' }, lyrics: { ja: "黄色いワンピース\n麦わら帽子かぶって\n小鳥の歌声に\n足並みを合わせる\n\n君のせいだよ 春のせいだよ\nこんなに胸が弾むわけだね\n不意に目が合う 桜の下で\nなんだか恋がしたくなるんだ\n\n小さな幸せは\nすぐそばにあるの\n\n花びらの絨毯\n木漏れ日の坂道\n両手に抱えきれない\nたくさんの春の色\n\n君のせいだよ 春のせいだよ\nこんなに胸が弾むわけだね\n不意に目が合う 桜の下で\nなんだか恋がしたくなるんだ\n\n少しずつ集めた\n温もりをあげる\n\n君のせいだよ 春のせいだよ\nこんなに胸が弾むわけだね\n不意に目が合う 桜の下で\nなんだか恋がしたくなるんだ\n\nポケットの中には\nまだ春が残ってる", zh: "穿著黃色連身裙\n戴上草帽\n隨著小鳥的歌聲\n踏著一致的步伐\n\n都怪你 也怪春天\n我的心才會跳得這麼快\n在櫻花樹下不經意對上眼\n就莫名地好想談戀愛\n\n小小的幸福\n就在身邊而已\n\n花瓣鋪成的地毯\n灑落陽光的坡道\n雙手抱也抱不完\n好多好多春天的色彩\n\n都怪你 也怪春天\n我的心才會跳得這麼快\n在櫻花樹下不經意對上眼\n就莫名地好想談戀愛\n\n把一點一滴收集的\n溫暖都送給你\n\n都怪你 也怪春天\n我的心才會跳得這麼快\n在櫻花樹下不經意對上眼\n就莫名地好想談戀愛\n\n口袋裡面\n還留著春天呢", en: "In a yellow dress\nWearing a straw hat\nTo the little birds' singing\nI match my steps\n\nIt's your fault, it's spring's fault\nThat's why my heart is bouncing so\nOur eyes suddenly meet beneath the cherry blossoms\nAnd somehow I want to fall in love\n\nSmall happiness\nIs right beside me\n\nA carpet of petals\nA slope dappled with sunlight\nMore than both arms can hold\nSo many colors of spring\n\nIt's your fault, it's spring's fault\nThat's why my heart is bouncing so\nOur eyes suddenly meet beneath the cherry blossoms\nAnd somehow I want to fall in love\n\nThe warmth I gathered little by little\nI'll give it all to you\n\nIt's your fault, it's spring's fault\nThat's why my heart is bouncing so\nOur eyes suddenly meet beneath the cherry blossoms\nAnd somehow I want to fall in love\n\nInside my pocket\nSpring still remains" } },
              { src: 'assets/audio/lightmusic-10-tamatama-desu.mp3', title: { zh: '只是剛好而已', en: 'Just a Coincidence', ja: 'たまたまです' }, lyrics: { ja: "べっ！\nべつに！\n待ってませんからね！\n\n開店前からそわそわと\n時計を見たのは偶然です\n入り口ばかり気にしてる？\n気のせいですよ ご主人様\nいつものお席は空いてます\nたまたま誰も座らなくて\nお気に入りのあのカップも\nたまたま出しておいただけ！\n\n勘違いしないで\n期待もしないで\n特別扱いなんて\nしてませんから！\n\nべっ べっ べつに！\nべっ べっ べつに！\nあなたのためじゃありません！\nたまたま たまたま\nたまたまです！\n偶然ですから！\nずっと待ってた？\n待ってません！\n会いたかった？\nまさかまさか！\nそんなに嬉しそうな顔で\nこっちを見ないでください！\n\nだって だって だって！\n知らない 知らない！\nだって だって だって！\n恥ずかしいんだもん！\n\n苦いコーヒーは苦手で\nミルクは多めがお好みで\nいちごのヘタは先に取る\n理由も全部覚えてます\n前回話した映画の\n続きを調べてきたことも\nあなたが好きなあの曲を\n毎晩聴いてることも\n\n深い意味はないの\nただの好奇心\nメイドのお仕事です\nそれだけですから！\n\nべっ べっ べつに！\nべっ べっ べつに！\nあなたのためじゃありません！\nたまたま たまたま\nたまたまです！\n偶然ですから！\nずっと待ってた？\n待ってません！\n会いたかった？\nまさかまさか！\nそんなに嬉しそうな顔で\nこっちを見ないでください！\n\nだって だって だって！\n知らない 知らない！\nだって だって だって！\n恥ずかしいんだもん！\n\n先週は来なかったでしょ\n先々週も忙しいって\nいつもの席が空いたまま\nなんだか調子が出なかった\n\nえっ？\n今の聞いてたんですか！？\n\nもうっ！\n\nべっ べっ べつに！\nべっ べっ べつに！\n寂しかったわけじゃないけど！\nちょっぴり ちょっぴり\nちょっぴりだけ！\n顔が見たかっただけなんです！\nずっと待ってた？\n少しだけ！\n会いたかった？\n少しだけ！\n本当はどれくらいかって？\n両手じゃ足りないくらいです！\n\nだって だって だって！\n仕方ないでしょ！\nだって だって だって！\n大好きなんだもん！\n\nお帰りなさいませ\nご主人様！\n次はいつですか？\n明日？\n明後日？\n……毎日でもいいですよ！", zh: "哼！\n才、才沒有！\n我才沒有在等你呢！\n\n開店前就坐立不安\n看時鐘只是剛好而已\n一直盯著入口看？\n是你多心了啦 主人\n你平常的座位空著喔\n只是剛好沒人坐而已\n你最喜歡的那個杯子\n也只是剛好先拿出來了而已！\n\n不要誤會了\n也不要有所期待\n特別待遇什麼的\n我才沒有做呢！\n\n才、才、才沒有！\n才、才、才沒有！\n才不是為了你呢！\n剛好 剛好\n只是剛好而已！\n是巧合啦！\n一直在等你？\n我才沒有等！\n很想見你？\n怎麼可能怎麼可能！\n不要用那麼開心的表情\n看著我啦！\n\n因為 因為 因為！\n不知道 不知道！\n因為 因為 因為！\n人家會害羞嘛！\n\n你不擅長喝苦咖啡\n喜歡牛奶加多一點\n草莓的蒂要先摘掉\n這些理由我全都記得\n上次聊到的那部電影\n我還去查了後續發展\n還有你喜歡的那首歌\n我每天晚上都在聽\n\n沒有什麼深意喔\n只是好奇心而已\n這是女僕的工作\n就只是這樣而已！\n\n才、才、才沒有！\n才、才、才沒有！\n才不是為了你呢！\n剛好 剛好\n只是剛好而已！\n是巧合啦！\n一直在等你？\n我才沒有等！\n很想見你？\n怎麼可能怎麼可能！\n不要用那麼開心的表情\n看著我啦！\n\n因為 因為 因為！\n不知道 不知道！\n因為 因為 因為！\n人家會害羞嘛！\n\n你上週沒有來對吧\n上上週也說很忙\n你平常的座位一直空著\n我總覺得提不起勁\n\n欸？\n剛才的你都聽到了嗎！？\n\n真是的！\n\n才、才、才沒有！\n才、才、才沒有！\n我才不是覺得寂寞呢！\n只有一點點 一點點\n只有一點點而已！\n只是想見你而已嘛！\n一直在等你？\n只有一點點！\n很想見你？\n只有一點點！\n你問到底有多想？\n雙手都抱不完那麼多！\n\n因為 因為 因為！\n這也是沒辦法的嘛！\n因為 因為 因為！\n人家最喜歡你了嘛！\n\n歡迎回來\n主人！\n下次是什麼時候？\n明天？\n後天？\n……每天來也可以喔！", en: "Hmph!\nI-It's not like that!\nI wasn't waiting for you!\n\nFidgeting since before opening\nGlancing at the clock was just a coincidence\nStaring at the entrance?\nYou're imagining it, Master\nYour usual seat is free\nIt just happened that no one sat there\nAnd that cup you love\nI just happened to set it out!\n\nDon't get the wrong idea\nDon't get your hopes up either\nSpecial treatment?\nI'm not doing anything like that!\n\nI-I-It's not like that!\nI-I-It's not like that!\nIt's not for you or anything!\nJust happened, just happened\nIt's just a coincidence!\nPure chance, I tell you!\nWaiting for you all this time?\nI was NOT waiting!\nYou missed me?\nAs if, as if!\nDon't look at me\nWith such a happy face!\n\nBecause, because, because!\nI don't know, I don't know!\nBecause, because, because!\nIt's embarrassing, that's why!\n\nYou can't handle bitter coffee\nYou like lots of milk\nYou pick the strawberry stems off first\nI remember every little reason\nThat movie we talked about last time\nI even looked up what happens next\nAnd that song you love\nI listen to it every night\n\nThere's no deep meaning\nJust curiosity\nIt's a maid's job\nThat's all it is!\n\nI-I-It's not like that!\nI-I-It's not like that!\nIt's not for you or anything!\nJust happened, just happened\nIt's just a coincidence!\nPure chance, I tell you!\nWaiting for you all this time?\nI was NOT waiting!\nYou missed me?\nAs if, as if!\nDon't look at me\nWith such a happy face!\n\nBecause, because, because!\nI don't know, I don't know!\nBecause, because, because!\nIt's embarrassing, that's why!\n\nYou didn't come last week, did you\nAnd the week before you said you were busy\nYour usual seat stayed empty\nAnd I just couldn't get into it\n\nEh?\nYou heard all that just now!?\n\nGeez!\n\nI-I-It's not like that!\nI-I-It's not like that!\nIt's not like I was lonely!\nJust a tiny, tiny\nTiny little bit!\nI just wanted to see your face!\nWaiting for you all this time?\nJust a little!\nYou missed me?\nJust a little!\nHow much, you ask?\nMore than both arms could ever hold!\n\nBecause, because, because!\nI can't help it, can I!\nBecause, because, because!\nI love you, that's why!\n\nWelcome home\nMaster!\nWhen will you come next?\nTomorrow?\nThe day after?\n...Every day would be fine too!" } },
              { src: 'assets/audio/bgm.mp3', title: { zh: '學院主題曲', en: 'Academy Theme', ja: '学院テーマソング' }, lyrics: { ja: "カフェの扉 鈴が鳴る\nほわり光る 午後の風\n甘い紅茶 湯気揺れる\n小さな夢 始まる\n\nほほ笑みで 迎えるよ\n一瞬だけ 魔法かける\n\nベルが鳴る 優しい音\nときめきが 溢れてく\nこの場所で 出会えたひと\n幸せ届けたい\n\nケーキの香 空に漂\nささやきの 穏やかな時\n手を振るよ また来てね\n忘れないでこのひととき\n\nベルが鳴る 優しい音\nときめきが 溢れてく\nこの場所で 出会えたひと\n幸せ届けたい\n\n鈴の音 遠くなる\nまた明日 会おうね", zh: "咖啡館的門 鈴兒響\n柔和發光的 午後微風\n香甜紅茶 熱氣搖曳\n小小的夢 開始了\n\n用微笑迎接你\n只在一瞬間 施展魔法\n\n鈴兒響起 溫柔的聲音\n心動滿溢而出\n在這裡相遇的人\n想把幸福送給你\n\n蛋糕的香氣 飄向天空\n輕聲細語的 平穩時光\n向你揮手 再來喔\n不要忘記這一刻\n\n鈴兒響起 溫柔的聲音\n心動滿溢而出\n在這裡相遇的人\n想把幸福送給你\n\n鈴聲漸遠\n明天再見吧", en: "At the café door, the bell rings\na softly glowing afternoon breeze\nsweet black tea, steam swaying\na small dream begins\n\nI'll greet you with a smile\nand cast a spell, just for a moment\n\nThe bell rings, a gentle sound\nmy heart overflows with flutter\nto the one I met in this place\nI want to deliver happiness\n\nThe scent of cake drifts to the sky\na calm time of whispers\nwaving to you — come again\ndon't forget this moment\n\nThe bell rings, a gentle sound\nmy heart overflows with flutter\nto the one I met in this place\nI want to deliver happiness\n\nThe bell's sound fades into the distance\nsee you tomorrow" } }
            ] } }
      ]
    }
  }
};


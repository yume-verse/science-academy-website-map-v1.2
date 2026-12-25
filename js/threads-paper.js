/* 新聞室的 Threads 報紙。
   貼文用 Threads 官方嵌入（www.threads.com/embed.js，免權杖），內容只在畫面上顯示，不下載、不儲存。
   要換貼文：改 data/rooms.js 裡 news 的 paper.posts（新的放最前面，最多 6 則）。 */
(function(){
'use strict';
const EMBED='https://www.threads.com/embed.js',LIMIT=15000,GIVEUP=60000;
const TXT={
  name:{zh:'希恩絲學院新聞',en:'Science Academy News',ja:'希恩絲学院新聞'},
  ed:{zh:'Threads 版',en:'Threads edition',ja:'Threads 版'},
  wait:{zh:'貼文印刷中……',en:'Printing this post…',ja:'印刷中です……'},
  fail:{zh:'這則貼文沒有載入，可以直接到 Threads 看。',en:'This post didn’t load. You can read it on Threads.',ja:'この投稿は読み込めませんでした。Threadsでご覧ください。'},
  read:{zh:'在 Threads 看這則',en:'Read this post on Threads',ja:'Threadsでこの投稿を見る'},
  frame:{zh:'Threads 貼文',en:'Threads post',ja:'Threadsの投稿'}
};
let round=0;
window.ThreadsPaper=function(root,panel){
  const{T,esc}=window.SA,t=k=>esc(T(TXT[k])),me=++round;
  const posts=(panel.posts||[]).filter(p=>/^[\w-]+$/.test(p.code)).slice(0,6);
  const handle=/^[A-Za-z0-9._]+$/.test(panel.handle||'')?panel.handle:'';
  const url=p=>'https://www.threads.com/@'+handle+'/post/'+p.code;
  root.innerHTML=`<header class="th-mast"><span class="th-name">${t('name')}</span><span class="th-line"><time>${esc((posts[0]||{}).date||'')}</time><span>${t('ed')}</span><span>@${esc(handle)}</span></span></header>
    <div class="th-cols">${posts.map(p=>`<article class="th-art"><h3>${esc(T(p.t))}</h3><time>${esc(p.date)}</time><div class="th-slot"><blockquote class="text-post-media" data-text-post-permalink="${esc(url(p))}" data-text-post-version="0" data-theme="light" id="ig-tp-${esc(p.code)}"><p class="th-msg" role="status">${t('wait')}</p><a class="btn ghost" href="${esc(url(p))}" target="_blank" rel="noopener">${t('read')} ↗</a></blockquote></div></article>`).join('')}</div>`;
  const arts=[...root.querySelectorAll('.th-art')],t0=Date.now();
  const fail=a=>{if(a.classList.contains('ok')||a.classList.contains('no'))return;a.classList.add('no');const m=a.querySelector('.th-msg');if(m)m.textContent=T(TXT.fail)};
  // Threads 把高度傳回來，嵌入才算出現；沒出現就留著上面的連結
  const tick=()=>{
    if(me!==round||!root.isConnected)return;
    let left=0;
    arts.forEach((a,i)=>{
      const f=a.querySelector('iframe');
      if(f&&!f.title)f.title=T(TXT.frame)+'：'+T(posts[i].t);
      if(f&&f.offsetHeight>60){a.classList.remove('no');a.classList.add('ok')}
      if(!a.classList.contains('ok'))left++;
    });
    const dt=Date.now()-t0;
    if(dt>LIMIT)arts.forEach(fail);
    if(left&&dt<GIVEUP)setTimeout(tick,300);
  };
  // embed.js 只載一次；之後每次打開都請它重新找貼文（官方的 process）
  const again=window.instgrm&&window.instgrm.Embeds&&window.instgrm.Embeds.process;
  if(again)again();
  else{
    document.querySelectorAll('script[data-threads-embed]').forEach(s=>s.remove());
    const s=document.createElement('script');s.async=true;s.src=EMBED;s.dataset.threadsEmbed='1';
    s.onerror=()=>{if(me===round)arts.forEach(fail)};document.head.append(s);
  }
  tick();
};
})();

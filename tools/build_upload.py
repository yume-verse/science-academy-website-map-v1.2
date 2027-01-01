#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把「製作版」（assets/ 裡是實體圖檔與音樂）轉成放上 GitHub 的「上傳版」。

  python3 tools/build_upload.py <製作版資料夾> <輸出資料夾> [--site-url https://正式網址/] [--max-kb 2600]

上傳版的做法：
  ‧圖片與音樂轉成文字（Base64），依用途包成 data/pack-*.js，每個檔案不超過 --max-kb；太大的檔案（音樂）自動拆成幾段。
  ‧index.html 裡只放一份清單（window.SITE_PACKS：哪個檔案在哪一包）和開場要用的校徽（window.SITE_INLINE）。
    網頁用到某個檔案時才去載它那一包，所以開場不用等全部的圖和音樂。
  ‧小圖（room_xxx-1280.webp）不另外打包，直接指到原圖：滿版顯示時手機也需要原圖的解析度。
  ‧分享預覽圖 assets/og.jpg 一定要是實體檔（LINE、Facebook 不接受內嵌圖），照原樣複製；它是上傳版裡唯一的圖檔。
  ‧程式檔（data/site.js、data/rooms.js、js/*.js）照原樣複製，index.html 引用時網址後面加上內容指紋（?v=…），改版後訪客不會拿到舊檔。
  ‧--site-url：把 index.html 裡分享預覽用的網址換成新的（搬到正式網域時用）。

不需要安裝任何套件（只用 Python 標準函式庫）。產生完會把每一包解回來跟原檔逐位元組比對。
"""
import sys, os, re, json, base64, hashlib, shutil, argparse

# ── 發布去指紋（2026-12-08）：只清「上傳版」的註解與 generator meta，製作版原檔不動。
# 清理後的 JS 一律先過 node --check（找得到 node 才驗），驗不過就退回原樣並印警告。
import subprocess as _sp
_REGEX_PREV_CHARS = set('([{,;:!&|?+-*%~^<>=') 
_REGEX_PREV_WORDS = {'return', 'typeof', 'case', 'in', 'of', 'new', 'delete',
                     'void', 'instanceof', 'do', 'else', 'yield', 'await', 'throw'}

def strip_js_comments(src):
    out = []
    i, n = 0, len(src)
    prev_sig = ''
    cur_word = ''
    last_word = ''
    removed = 0
    while i < n:
        c = src[i]
        two = src[i:i + 2]
        if two == '//':
            j = src.find('\n', i)
            removed += 1
            if j == -1:
                break
            i = j
            continue
        if two == '/*':
            j = src.find('*/', i + 2)
            removed += 1
            if j == -1:
                break
            out.append(' ')
            i = j + 2
            prev_sig = ' '
            continue
        if c in '"\'':
            j = i + 1
            while j < n:
                if src[j] == '\\':
                    j += 2
                    continue
                if src[j] == c or src[j] == '\n':
                    break
                j += 1
            out.append(src[i:j + 1])
            i = j + 1
            prev_sig = c
            cur_word = ''
            continue
        if c == '`':
            j = i + 1
            depth = 0
            while j < n:
                ch = src[j]
                if ch == '\\':
                    j += 2
                    continue
                if depth == 0 and ch == '`':
                    break
                if ch == '$' and j + 1 < n and src[j + 1] == '{':
                    depth += 1
                    j += 2
                    continue
                if depth > 0 and ch == '{':
                    depth += 1
                elif depth > 0 and ch == '}':
                    depth -= 1
                j += 1
            out.append(src[i:j + 1])
            i = j + 1
            prev_sig = '`'
            cur_word = ''
            continue
        if c == '/':
            if prev_sig == '' or prev_sig in _REGEX_PREV_CHARS or last_word in _REGEX_PREV_WORDS:
                j = i + 1
                in_class = False
                ok = False
                while j < n:
                    ch = src[j]
                    if ch == '\\':
                        j += 2
                        continue
                    if ch == '[':
                        in_class = True
                    elif ch == ']':
                        in_class = False
                    elif ch == '/' and not in_class:
                        ok = True
                        break
                    elif ch == '\n':
                        break
                    j += 1
                if ok:
                    out.append(src[i:j + 1])
                    i = j + 1
                    prev_sig = '/'
                    cur_word = ''
                    continue
            out.append(c)
            prev_sig = c
            cur_word = ''
            i += 1
            continue
        out.append(c)
        if c.isalnum() or c in '_$':
            cur_word += c
        else:
            if cur_word:
                last_word = cur_word
                cur_word = ''
            if not c.isspace():
                prev_sig = c
        i += 1
    return ''.join(out), removed

def strip_css_comments(src):
    out = []
    i, n = 0, len(src)
    removed = 0
    while i < n:
        c = src[i]
        if src[i:i + 2] == '/*':
            j = src.find('*/', i + 2)
            removed += 1
            if j == -1:
                break
            out.append(' ')
            i = j + 2
            continue
        if c in '"\'':
            j = i + 1
            while j < n:
                if src[j] == '\\':
                    j += 2
                    continue
                if src[j] == c or src[j] == '\n':
                    break
                j += 1
            out.append(src[i:j + 1])
            i = j + 1
            continue
        out.append(c)
        i += 1
    return ''.join(out), removed

_SCRIPT_RE = re.compile(r'<script\b([^>]*)>(.*?)</script\s*>', re.S | re.I)
_STYLE_RE = re.compile(r'<style\b([^>]*)>(.*?)</style\s*>', re.S | re.I)

def clean_html(text):
    """Strip HTML comments + generator meta; also strip comments inside
    inline <script>/<style> blocks. Returns (cleaned, stats dict)."""
    stats = {'html_comments': 0, 'generator_meta': 0, 'js_comments': 0, 'css_comments': 0}
    holders = []

    def hold(kind, attrs, body):
        holders.append((kind, attrs, body))
        return '\x00HOLD%d\x00' % (len(holders) - 1)

    def sub_script(m):
        attrs, body = m.group(1), m.group(2)
        if 'src=' in attrs.lower():
            return m.group(0)
        t = re.search(r'type\s*=\s*["\']([^"\']+)', attrs, re.I)
        if t and 'javascript' not in t.group(1).lower() and t.group(1).lower() != 'module':
            return m.group(0)
        return hold('script', attrs, body)

    def sub_style(m):
        return hold('style', m.group(1), m.group(2))

    text = _SCRIPT_RE.sub(sub_script, text)
    text = _STYLE_RE.sub(sub_style, text)
    text, stats['generator_meta'] = re.subn(
        r'<meta[^>]*\bname\s*=\s*["\']generator["\'][^>]*>', '', text, flags=re.I)
    text, stats['html_comments'] = re.subn(r'<!--(?!\[if).*?-->', '', text, flags=re.S)
    for idx, (kind, attrs, body) in enumerate(holders):
        if kind == 'script':
            cleaned, cnt = strip_js_comments(body)
            stats['js_comments'] += cnt
            tag = '<script%s>%s</script>' % (attrs, cleaned)
        else:
            cleaned, cnt = strip_css_comments(body)
            stats['css_comments'] += cnt
            tag = '<style%s>%s</style>' % (attrs, cleaned)
        text = text.replace('\x00HOLD%d\x00' % idx, tag)
    return text, stats

def extract_inline_scripts(text):
    """All inline (no-src) classic script bodies, for node --check."""
    bodies = []
    for m in _SCRIPT_RE.finditer(text):
        attrs, body = m.group(1), m.group(2)
        if 'src=' in attrs.lower():
            continue
        t = re.search(r'type\s*=\s*["\']([^"\']+)', attrs, re.I)
        if t and 'javascript' not in t.group(1).lower() and t.group(1).lower() != 'module':
            continue
        bodies.append(body)
    return bodies

def _js_ok(code):
    try:
        import tempfile as _tf
        with _tf.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as f:
            f.write(code)
            p = f.name
        r = _sp.run(['node', '--check', p], capture_output=True, text=True, timeout=120)
        os.unlink(p)
        return r.returncode == 0
    except Exception:
        return True  # 沒有 node 可驗時照常清理（清理器已在本機全檔驗證過）

def _cleaned_js_file(path):
    """回傳去註解後的文字；沒變或驗不過回傳 None（用原樣複製）。"""
    raw = open(path, encoding='utf8').read()
    cleaned, cnt = strip_js_comments(raw)
    if cleaned == raw:
        return None
    if not _js_ok(cleaned):
        print('警告：%s 去註解後語法檢查失敗，改用原樣複製' % os.path.basename(path))
        return None
    print('去指紋：%s 移除 %d 段註解' % (os.path.basename(path), cnt))
    return cleaned


MIME = {'.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml'}
DEFAULT_SITE_URL = 'https://sci-maid.moe/'

# 開場馬上要用、直接內嵌在 index.html 的檔案
# 首屏圖改實體檔（2026-12-26 效能優化）：校徽、大門與全景圖不再內嵌/打包，
# 改放實體檔並列進 manifest 的 filesDirect；index.html 的 asset()/nightPath() 已對應處理
# （認 filesDirect 清單、直接回傳路徑）。重建上傳版時必須用含該邏輯的製作版 index.html。
INLINE = []
FILE_DIRECT = ['assets/img/crest-emblem.webp', 'assets/img/crest-name.webp', 'assets/img/crest-en.webp',
    'assets/img/gate_open_bg.webp', 'assets/img/gate_open_bg-night.webp', 'assets/img/gate_leaf_l.webp', 'assets/img/gate_leaf_r.webp',
    'assets/img/gate_leaf_l-night.webp', 'assets/img/gate_leaf_r-night.webp', 'assets/img/gate_main_l.webp', 'assets/img/gate_main_r.webp',
    'assets/img/gate_main_l-night.webp', 'assets/img/gate_main_r-night.webp', 'assets/img/gate_fold_l.webp', 'assets/img/gate_fold_r.webp',
    'assets/img/gate_fold_l-night.webp', 'assets/img/gate_fold_r-night.webp',
    'assets/img/map-2560.webp', 'assets/img/map-2560-night.webp']
# 固定分包（其餘依檔名自動歸類，見 pack_of）
FIXED = {
    'assets/img/gate_open_bg.webp': 'gate', 'assets/img/gate_open_bg-night.webp': 'gate', 'assets/img/gate_leaf_l.webp': 'gate', 'assets/img/gate_leaf_r.webp': 'gate',
    'assets/img/gate_leaf_l-night.webp': 'gate', 'assets/img/gate_leaf_r-night.webp': 'gate',
    'assets/img/gate_main_l.webp': 'gate', 'assets/img/gate_fold_l.webp': 'gate', 'assets/img/gate_main_r.webp': 'gate', 'assets/img/gate_fold_r.webp': 'gate',
    'assets/img/gate_main_l-night.webp': 'gate', 'assets/img/gate_fold_l-night.webp': 'gate', 'assets/img/gate_main_r-night.webp': 'gate', 'assets/img/gate_fold_r-night.webp': 'gate',
    'assets/img/map-2560.webp': 'map', 'assets/img/map-5120.webp': 'map-hd',
    'assets/img/plan.webp': 'plan', 'assets/img/plan-night.webp': 'plan',
    'assets/img/map-2560-night.webp': 'map', 'assets/img/map-5120-night.webp': 'map-hd',
    'assets/audio/bgm.mp3': 'bgm', 'assets/audio/bgm-2.mp3': 'bgm2', 'assets/audio/bgm-3.mp3': 'bgm3',
    'assets/img/map-club.webp': 'clubmap', 'assets/img/map-club-night.webp': 'clubmap',
    'assets/audio/lightmusic-01-bell-ga-hirari-natte.mp3': 'song1', 'assets/audio/lightmusic-02-haneru-kokoro-de.mp3': 'song2',
    'assets/audio/lightmusic-03-tobira-ga-hiraitara.mp3': 'song3', 'assets/audio/theme-instrumental.mp3': 'theme',
    'assets/audio/lightmusic-04-kirakira-monogatari.mp3': 'song4',
    'assets/audio/lightmusic-05-hirari-to-hibiku-chiisana-oto.mp3': 'song5',
    'assets/audio/yume-no-hane.mp3': 'song6',
    'assets/audio/watashi-dake-no-boukentan.mp3': 'song7',
    'assets/audio/lightmusic-06-yosomi-kinshi.mp3': 'song8',
    'assets/audio/lightmusic-07-gogo-no-akari.mp3': 'song9',
    'assets/audio/lightmusic-08-madamada-oyasumi-shinaide.mp3': 'song10',
    'assets/audio/watashi-dake-no-boukentan-piano.mp3': 'song7p', 'assets/audio/watashi-dake-no-boukentan-violin.mp3': 'song7v',
    'assets/audio/lightmusic-07-gogo-no-akari-piano.mp3': 'song9p', 'assets/audio/lightmusic-07-gogo-no-akari-violin.mp3': 'song9v',
    'assets/audio/lightmusic-01-bell-ga-hirari-natte-piano.mp3': 'song1p', 'assets/audio/lightmusic-02-haneru-kokoro-de-piano.mp3': 'song2p',
    'assets/audio/lightmusic-03-tobira-ga-hiraitara-piano.mp3': 'song3p',
    'assets/audio/kirakira-monogatari-piano.mp3': 'song4p', 'assets/audio/hirari-to-hibiku-chiisana-oto-piano.mp3': 'song5p',
    'assets/audio/lightmusic-01-bell-ga-hirari-natte-violin.mp3': 'song1v', 'assets/audio/lightmusic-02-haneru-kokoro-de-violin.mp3': 'song2v',
    'assets/audio/lightmusic-03-tobira-ga-hiraitara-violin.mp3': 'song3v',
    'assets/audio/lightmusic-04-kirakira-monogatari-violin.mp3': 'song4v', 'assets/audio/lightmusic-05-hirari-to-hibiku-chiisana-oto-violin.mp3': 'song5v',
    'assets/audio/yume-no-hane-violin.mp3': 'song6v',
    'assets/img/xiaoxi.webp': 'room-lounge',      # 交誼廳「人物介紹」用的立繪
}
# 不打包的檔案：favicon 內嵌在 <link>；og.jpg 保持實體檔
SKIP = {'assets/img/favicon.png', 'assets/og.jpg'}


def data_uri(path):
    ext = os.path.splitext(path)[1].lower()
    return 'data:%s;base64,%s' % (MIME.get(ext, 'application/octet-stream'), base64.b64encode(open(path, 'rb').read()).decode('ascii'))


def room_refs(src_dir):
    """從 data/rooms.js 找出每個房間用到哪些圖（女僕立繪等），讓它們跟那一間的場景圖放同一包。"""
    refs = {}
    p = os.path.join(src_dir, 'data', 'rooms.js')
    if not os.path.isfile(p):
        return refs
    txt = open(p, encoding='utf8').read()
    heads = [(m.start(), m.group(1)) for m in re.finditer(r'^\s{4}(\w+):\s*\{\s*\n?\s*building:', txt, flags=re.M)]
    for i, (pos, rid) in enumerate(heads):
        block = txt[pos:heads[i + 1][0] if i + 1 < len(heads) else len(txt)]
        for f in re.findall(r"assets/[\w./-]+\.(?:webp|png|jpg|jpeg)", block):
            refs.setdefault(f, 'room-' + rid)
    return refs


def main():
    ap = argparse.ArgumentParser(description='製作版 → 上傳版')
    ap.add_argument('src'); ap.add_argument('out')
    ap.add_argument('--site-url', default=None, help='分享預覽用的完整網址（結尾要有 /）')
    ap.add_argument('--max-kb', type=int, default=2600, help='每個 pack 檔的大小上限（KB）')
    a = ap.parse_args()
    SRC, OUT, LIMIT = os.path.abspath(a.src), os.path.abspath(a.out), a.max_kb * 1024
    if os.path.exists(OUT):
        shutil.rmtree(OUT)
    os.makedirs(os.path.join(OUT, 'data'))

    # ── 1. 盤點素材 ──
    files = []
    for root, _, names in os.walk(os.path.join(SRC, 'assets')):
        for n in sorted(names):
            rel = os.path.relpath(os.path.join(root, n), SRC).replace(os.sep, '/')
            if os.path.splitext(n)[1].lower() in MIME:
                files.append(rel)
    files.sort()
    refs = room_refs(SRC)
    alias, packs = {}, {}

    def pack_of(rel):
        if rel in FIXED: return FIXED[rel]
        base = os.path.basename(rel)
        m = re.match(r'room_([A-Za-z0-9]+)(?:-lit|-tiltl|-tiltr)?(?:-night)?\.webp$', base)
        if m: return 'room-' + m.group(1)
        if rel in refs: return refs[rel]
        return 'misc'

    for rel in files:
        if rel in SKIP or rel in INLINE or rel in FILE_DIRECT:
            continue
        m = re.match(r'(.*/room_[A-Za-z0-9]+(?:-lit|-tiltl|-tiltr)?)-1280\.webp$', rel)
        if m and (m.group(1) + '.webp') in files:      # 小圖 → 指到原圖
            alias[rel] = m.group(1) + '.webp'
            continue
        packs.setdefault(pack_of(rel), []).append(rel)

    # ── 2. 產生 pack 檔 ──
    manifest = {'packs': {}, 'files': {}, 'alias': alias,
                'filesDirect': sorted(r for r in FILE_DIRECT if os.path.isfile(os.path.join(SRC, r)))}
    report, check = [], {}
    for name in sorted(packs):
        segs = []                                         # (路徑, 一段文字)
        for rel in packs[name]:
            uri = data_uri(os.path.join(SRC, rel))
            check[rel] = hashlib.sha256(open(os.path.join(SRC, rel), 'rb').read()).hexdigest()
            manifest['files'][rel] = name
            room = LIMIT - 400
            for i in range(0, len(uri), room):
                segs.append((rel, uri[i:i + room]))
        parts, cur, size = [], {}, 0
        for rel, chunk in segs:
            if cur and (size + len(chunk) + len(rel) + 8 > LIMIT - 200 or rel in cur):
                parts.append(cur); cur, size = {}, 0
            cur[rel] = chunk; size += len(chunk) + len(rel) + 8
        if cur: parts.append(cur)
        urls = []
        for i, part in enumerate(parts):
            fn = 'data/pack-%s%s.js' % (name, '' if len(parts) == 1 else '-%d' % (i + 1))
            body = 'SITE_PACK(%s,%d,%d,%s);\n' % (
                json.dumps(name), i, len(parts), json.dumps(part, ensure_ascii=False, separators=(',', ':')))
            open(os.path.join(OUT, fn), 'w', encoding='utf8', newline='\n').write(body)
            urls.append('%s?v=%s' % (fn, hashlib.sha256(body.encode('utf8')).hexdigest()[:8]))
            report.append((fn, len(body.encode('utf8')), ', '.join(os.path.basename(k) for k in part)))
        manifest['packs'][name] = urls

    # ── 3. index.html：清單、開場用的校徽、favicon、分享網址 ──
    html = open(os.path.join(SRC, 'index.html'), encoding='utf8').read()
    # 程式檔的網址後面加上內容指紋（?v=…）：檔案內容一變網址就變，訪客不會拿到瀏覽器存的舊檔
    CLEANED = {}
    for _rel in ['data/site.js', 'data/rooms.js', 'data/sfx.js', 'js/tour.js']:
        _p = os.path.join(SRC, _rel)
        if os.path.isfile(_p):
            _c = _cleaned_js_file(_p)
            if _c is not None:
                CLEANED[_rel] = _c
    def stamp(rel):
        p = os.path.join(SRC, rel)
        if rel in CLEANED:
            return '%s?v=%s' % (rel, hashlib.sha256(CLEANED[rel].encode('utf8')).hexdigest()[:8])
        return '%s?v=%s' % (rel, hashlib.sha256(open(p, 'rb').read()).hexdigest()[:8]) if os.path.isfile(p) else rel
    for rel in ['js/gsap.min.js', 'data/site.js', 'data/rooms.js']:
        tag = '<script src="%s"></script>' % rel
        assert html.count(tag) == 1, 'index.html 裡找不到 ' + tag
        html = html.replace(tag, '<script src="%s"></script>' % stamp(rel))
    _stag = '<script src="data/sfx.js" defer></script>'
    assert html.count(_stag) == 1, 'index.html 裡找不到 data/sfx.js 標籤'
    html = html.replace(_stag, '<script src="%s" defer></script>' % stamp('data/sfx.js'))
    manifest['tour'] = stamp('js/tour.js')
    inline = {rel: data_uri(os.path.join(SRC, rel)) for rel in INLINE if os.path.isfile(os.path.join(SRC, rel))}
    block = ('<script>window.SITE_PACKS=%s;\nwindow.SITE_INLINE=%s;\n</script>' % (
                 json.dumps(manifest, ensure_ascii=False, separators=(',', ':')), json.dumps(inline, ensure_ascii=False, separators=(',', ':'))))
    assert html.count('<!--SITE_PACKS-->') == 1, 'index.html 裡找不到 <!--SITE_PACKS--> 記號'
    html = html.replace('<!--SITE_PACKS-->', block)
    fav = os.path.join(SRC, 'assets/img/favicon.png')
    if os.path.isfile(fav):
        html = html.replace('<link rel="icon" href="assets/img/favicon.png">', '<link rel="icon" href="%s">' % data_uri(fav))
    if a.site_url:
        url = a.site_url if a.site_url.endswith('/') else a.site_url + '/'
        n = html.count(DEFAULT_SITE_URL); html = html.replace(DEFAULT_SITE_URL, url)
        print('分享預覽網址：已換成 %s（%d 處）' % (url, n))
    _chtml, _hstats = clean_html(html)
    if _chtml != html and all(_js_ok(b) for b in extract_inline_scripts(_chtml)):
        html = _chtml
        print('去指紋：index.html', _hstats)
    elif _chtml != html:
        print('警告：index.html 去註解後語法檢查失敗，改用原樣')
    open(os.path.join(OUT, 'index.html'), 'w', encoding='utf8', newline='\n').write(html)
    report.insert(0, ('index.html', len(html.encode('utf8')), '網頁本體＋素材清單'))

    # ── 4. 其餘檔案照原樣複製 ──
    for rel in ['data/site.js', 'data/rooms.js', 'data/sfx.js', 'README.md', '.nojekyll', 'assets/og.jpg'] + manifest['filesDirect']:
        p = os.path.join(SRC, rel)
        if os.path.isfile(p):
            os.makedirs(os.path.dirname(os.path.join(OUT, rel)), exist_ok=True)
            if rel in CLEANED:
                open(os.path.join(OUT, rel), 'w', encoding='utf8', newline='\n').write(CLEANED[rel])
                report.append((rel, len(CLEANED[rel].encode('utf8')), '去註解後複製'))
            else:
                shutil.copy2(p, os.path.join(OUT, rel)); report.append((rel, os.path.getsize(p), '照原樣複製' + ('（實體圖檔，分享預覽用）' if rel.endswith('og.jpg') else '')))
    for d in ['js', 'tools']:
        if os.path.isdir(os.path.join(SRC, d)):
            for n in sorted(os.listdir(os.path.join(SRC, d))):
                if n.endswith(('.js', '.py')):
                    os.makedirs(os.path.join(OUT, d), exist_ok=True)
                    _rel = '%s/%s' % (d, n)
                    if _rel in CLEANED:
                        open(os.path.join(OUT, d, n), 'w', encoding='utf8', newline='\n').write(CLEANED[_rel])
                        report.append((_rel, len(CLEANED[_rel].encode('utf8')), '去註解後複製'))
                    else:
                        shutil.copy2(os.path.join(SRC, d, n), os.path.join(OUT, d, n)); report.append(('%s/%s' % (d, n), os.path.getsize(os.path.join(SRC, d, n)), '照原樣複製'))

    # ── 5. 自我檢查：把每一包解回來，跟原檔逐位元組比對 ──
    got = {}
    for name, urls in manifest['packs'].items():
        merged = {}
        for u in urls:
            txt = open(os.path.join(OUT, u.split('?')[0]), encoding='utf8').read()
            obj = json.loads(txt[txt.index('{', txt.index('SITE_PACK(')):txt.rindex(')')])
            for k, v in obj.items(): merged[k] = merged.get(k, '') + v
        got.update(merged)
    bad = [rel for rel, h in check.items() if hashlib.sha256(base64.b64decode(got[rel].split(',', 1)[1])).hexdigest() != h]
    over = [r for r in report if r[0].startswith('data/pack-') and r[1] > LIMIT]

    total = sum(r[1] for r in report)
    print('\n%-28s %10s  %s' % ('檔案', '大小', '內容'))
    for fn, size, what in report:
        print('%-28s %8.1f KB  %s' % (fn, size / 1024, what))
    print('%-28s %8.2f MB  共 %d 個檔案' % ('合計', total / 1048576, len(report)))
    print('小圖指到原圖：%d 張；解回比對：%s；超過上限的檔案：%s' % (len(alias), '全部相同' if not bad else '不相同 → ' + ', '.join(bad), '沒有' if not over else ', '.join(r[0] for r in over)))
    if bad or over:
        sys.exit(1)


if __name__ == '__main__':
    main()

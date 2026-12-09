/* global hexo */
'use strict';

/**
 * 讓文章「只要貼 YouTube 網址」就自動變成滿版 16:9 影片：
 *   1. 文章開頭欄位 youtube: https://www.youtube.com/watch?v=xxxx  → 影片放在文章最上方
 *   2. 內文中「單獨一行」貼 YouTube 網址（純文字、Markdown 連結或後台自動產生的超連結都可以）
 *   3. 舊寫法 {% youtube 影片ID或網址 %} 也一樣會變成大影片
 * 程式碼區塊（``` ... ```）裡的內容不會被轉換。
 */

const ID_RE = /^[A-Za-z0-9_-]{11}$/;

function decode(s) {
  return String(s).trim().replace(/&amp;/g, '&');
}

function toSeconds(t) {
  if (!t) return 0;
  if (/^\d+$/.test(t)) return parseInt(t, 10);
  const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(t);
  if (!m) return 0;
  return (+(m[1] || 0)) * 3600 + (+(m[2] || 0)) * 60 + (+(m[3] || 0));
}

function parseYouTube(input) {
  const s = decode(input);
  if (ID_RE.test(s)) return { id: s, start: 0 };
  let u;
  try { u = new URL(s); } catch (e) { return null; }
  const host = u.hostname.replace(/^(www\.|m\.|music\.)/, '');
  let id = null;
  if (host === 'youtu.be') {
    id = u.pathname.split('/')[1];
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (u.pathname === '/watch') id = u.searchParams.get('v');
    else {
      const m = /^\/(?:embed|shorts|live|v)\/([^/?#]+)/.exec(u.pathname);
      if (m) id = m[1];
    }
  }
  if (!id || !ID_RE.test(id)) return null;
  const start = toSeconds(u.searchParams.get('t') || u.searchParams.get('start'));
  return { id, start };
}

function embed(v) {
  const src = 'https://www.youtube.com/embed/' + v.id + (v.start ? '?start=' + v.start : '');
  return '\n\n<div class="yt-embed" style="position:relative;width:100%;padding-top:56.25%;margin:1.5rem 0;border-radius:10px;overflow:hidden;background:#000;">' +
    '<iframe src="' + src + '" title="YouTube 影片" loading="lazy" ' +
    'style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" ' +
    'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
    'referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>\n\n';
}

function swap(match, url) {
  const v = parseYouTube(url);
  return v ? embed(v) : match;
}

function transform(text) {
  return text
    // {% youtube 影片ID或網址 %}
    .replace(/\{%\s*youtube\s+(\S+)\s*%\}/g, swap)
    // 後台 HTML：<p><a href="...">網址</a></p> 或 <p>網址</p>
    .replace(/<p>\s*(?:<a\b[^>]*>)?\s*(https?:\/\/[^\s<"]+)\s*(?:<\/a>)?\s*<\/p>/gi, swap)
    // Markdown：單獨一行的 網址、<網址>、[文字](網址)
    .replace(/^[ \t]*(?:<(https?:\/\/[^\s>]+)>|\[[^\]\n]*\]\((https?:\/\/[^)\s]+)\)|(https?:\/\/\S+))[ \t]*$/gm,
      (m, a, b, c) => swap(m, a || b || c));
}

hexo.extend.filter.register('before_post_render', function (data) {
  if (typeof data.content !== 'string') return data;

  // 只轉換程式碼區塊以外的部分
  const parts = data.content.split(/(```[\s\S]*?```|~~~[\s\S]*?~~~)/);
  data.content = parts.map((p, i) => (i % 2 ? p : transform(p))).join('');

  // 文章開頭欄位 youtube:
  if (data.youtube) {
    const v = parseYouTube(data.youtube);
    if (v) data.content = embed(v) + data.content;
  }
  return data;
}, 5);

import { drawBowl } from '../src/bowl.mjs';
import { digest } from '../src/data.mjs';

const $ = (id) => document.getElementById(id);
const WORDS = {
  en: { star: 'Star on GitHub', h1: 'Your year, as a tea bowl', lead: 'Every long rest becomes a crack, and every crack is mended in gold. Type a GitHub name to see the bowl.', label: 'GitHub name', go: 'Make the bowl', png: 'Save as PNG', share: 'Copy a link to this bowl', copied: 'Copied', seam: 'A break is', seam2: 'quiet days or more', read: 'How to read a bowl', r1: 'Gold seams', r1t: 'A run of quiet days breaks the bowl. The longer the rest, the longer the crack. Each one is numbered and dated, and sits where it happened in the year, from left to right.', r2: 'Glaze', r2t: 'Your most used language picks the glaze, each one named after a real one: gosu blue for TypeScript, iron red for Rust, celadon for Python. Your second language is poured over one side.', r3: 'Shape', r3t: 'Many languages make it wider. A long unbroken run makes it deeper.', r4: 'Fine cracks and steam', r4t: 'Rests of a few days only craze the glaze. If you worked today or yesterday, the tea is still warm.', put: 'Put it on your profile', s1: 'Add the workflow', s1b: 'Open it on GitHub, filled in', s0b: 'Create the repository', again: 'Check again', s2: 'Paste this into your README', copy: 'Copy', more: "Other people's years", foot: 'The name is sent to GitHub and to github-contributions-api.jogruber.de, a public service that reads public contribution counts, and to nobody else. The bowl is drawn in your browser. Only public activity is read.',
    s1t: (u) => `It goes in your profile repository, ${u}/${u}, and mends the bowl once a day.`, s0t: (u) => `Your profile README lives in a public repository with your own name, ${u}/${u}, and there is none yet. Create it with a README, then come back and press "Check again".`, busy: (u) => `Throwing a bowl for ${u}...`, none: (u) => `There is no GitHub user called "${u}". Check the spelling.`, bad: 'A GitHub name has only letters, digits and single hyphens.', down: 'GitHub could not be read just now. Try again in a minute.', limit: 'GitHub allows only a few lookups an hour from one place, so the glaze was picked without your languages. The seams are right.', alt: (u) => `The tea bowl of ${u}` },
  ja: { star: 'スターを付ける', h1: 'あなたの1年を、茶碗に', lead: '長く休んだ期間は、ひびになります。そのひびは、すべて金で継がれます。GitHubの名前を入れてください。', label: 'GitHubの名前', go: '茶碗を作る', png: '画像で保存', share: 'この茶碗のリンクをコピー', copied: 'コピーしました', seam: '休みとみなすのは', seam2: '日以上の静かな日', read: '茶碗の読み方', r1: '金の継ぎ目', r1t: '静かな日が続くと、茶碗にひびが入ります。休みが長いほど、ひびも長くなります。番号と日付が付き、1年の中で起きた位置に、左から右へ並びます。', r2: '釉薬', r2t: 'いちばん使っている言語で釉薬が決まります。TypeScriptは呉須の青、Rustは鉄釉、Pythonは青磁。どれも本物の釉薬の名前です。2番目の言語は、片側に掛け分けられます。', r3: 'かたち', r3t: '使う言語が多いほど広く、途切れずに続けた日が長いほど深くなります。', r4: '細かいひびと湯気', r4t: '数日の休みは、釉薬に細かい貫入が入るだけです。今日か昨日に手を動かしていれば、お茶はまだ温かいままです。', put: 'プロフィールに置く', s1: 'ワークフローを追加する', s1b: '入力済みの画面をGitHubで開く', s0b: 'リポジトリを作る', again: 'もう一度確認', s2: 'READMEに貼る', copy: 'コピー', more: 'ほかの人の1年', foot: '名前は、GitHubと、公開の貢献数を読む公開サービス github-contributions-api.jogruber.de にだけ送られます。茶碗はあなたのブラウザの中で描かれます。読むのは公開の活動だけです。',
    s1t: (u) => `プロフィール用リポジトリ ${u}/${u} に入り、1日1回、茶碗を継ぎ直します。`, s0t: (u) => `プロフィールのREADMEは、自分と同じ名前の公開リポジトリ ${u}/${u} に置きます。まだ無いので、README付きで作ってから「もう一度確認」を押してください。`, busy: (u) => `${u} さんの茶碗を挽いています…`, none: (u) => `「${u}」というGitHubユーザーは見つかりません。つづりを確認してください。`, bad: 'GitHubの名前に使えるのは、英数字と、連続しないハイフンだけです。', down: 'いまGitHubを読めませんでした。1分ほどしてからもう一度試してください。', limit: 'GitHubは同じ場所からの問い合わせを1時間に数回までしか受け付けないため、釉薬は言語を見ずに選びました。継ぎ目は正確です。', alt: (u) => `${u}の茶碗` },
};
const url = new URL(location.href); let lang = url.searchParams.get('lang') ?? (navigator.language?.startsWith('ja') ? 'ja' : 'en'), raw = null, user = '', branch = 'main', svg = '', last = null;
if (!WORDS[lang]) lang = 'en'; const w = () => WORDS[lang], L = (a, b) => (lang === 'ja' ? b : a);
if (['7', '14', '30', '60'].includes(url.searchParams.get('seam'))) $('seam').value = url.searchParams.get('seam');
const still = (s) => s.replace('</style>', '*{animation:none!important}</style>');
function link() { const u = new URL(location.pathname, location.origin); if (user) u.searchParams.set('user', user); if ($('seam').value !== '14') u.searchParams.set('seam', $('seam').value); if (lang === 'ja') u.searchParams.set('lang', 'ja'); history.replaceState(null, '', u); return u.href; }
function build() {
  document.documentElement.lang = lang; for (const e of document.querySelectorAll('[data-t]')) e.textContent = w()[e.dataset.t]; $('lang').textContent = lang === 'ja' ? 'English' : '日本語'; $('lang').lang = lang === 'ja' ? 'en' : 'ja';
  $('shelf').replaceChildren(...['octo-crafter', 'kettle', 'night-owl', 'yuzu', 'teapot-dev', 'ja'].map((n) => { const i = new Image(); i.loading = 'lazy'; i.width = 1000; i.height = 560; i.alt = n === 'ja' ? '日本語の茶碗' : `A sample bowl: ${n}`; i.src = `gallery/${n}.svg`; return i; }));
  $('acts').hidden = $('use').hidden = !user; if (!raw) { $('stage').src = lang === 'ja' ? 'gallery/ja.svg' : 'gallery/moss-fern.svg'; return; }
  svg = drawBowl(digest(raw), { seam: +$('seam').value, L }); if (last) URL.revokeObjectURL(last); last = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); $('stage').src = last; $('stage').alt = w().alt(user);
  const seam = $('seam').value === '14' ? '' : `\n          seam: ${$('seam').value}`, flow = `name: kintsugi\non:\n  schedule: [{ cron: "23 4 * * *" }]\n  workflow_dispatch:\n  push: { paths: [.github/workflows/kintsugi.yml] }\npermissions:\n  contents: write\njobs:\n  mend:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: adabana-saki/git-kintsugi@v1\n        with:\n          lang: ${lang}${seam}\n`;
  $('s1t').textContent = branch ? w().s1t(user) : w().s0t(user); $('add').textContent = branch ? w().s1b : w().s0b; $('again').hidden = !!branch;
  $('add').href = branch ? `https://github.com/${user}/${user}/new/${encodeURIComponent(branch)}?filename=.github/workflows/kintsugi.yml&value=${encodeURIComponent(flow)}` : `https://github.com/new?name=${user}`;
  $('code').textContent = `[![${L('My year as a tea bowl, mended in gold', '金で継いだ、私の1年の茶碗')}](https://raw.githubusercontent.com/${user}/${user}/kintsugi/kintsugi.svg)](https://adabana-saki.github.io/git-kintsugi/?user=${user})`;
}
const gh = async (p) => { const r = await fetch('https://api.github.com' + p); if (!r.ok) throw Object.assign(new Error(r.status), { status: r.status }); return r.json(); };
const profile = async (n) => { try { return (await gh(`/repos/${n}/${n}`)).default_branch; } catch (e) { return e.status === 404 ? null : 'main'; } };
async function make(name) {
  name = name.trim().replace(/^@|^(https?:\/\/)?(www\.)?github\.com\//gi, '').replace(/\/.*$/, ''); $('user').value = name;
  if (!/^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(name)) { $('note').textContent = w().bad; return; }
  const go = document.querySelector('#ask button'); go.disabled = true; $('note').textContent = w().busy(name);
  try {
    const [res, repos, home] = await Promise.all([fetch(`https://github-contributions-api.jogruber.de/v4/${name}?y=last`), gh(`/users/${name}/repos?per_page=100&sort=pushed`).catch((e) => (e.status === 404 ? [] : null)), profile(name)]);
    if (res.status === 404) { $('note').textContent = w().none(name); return; } if (!res.ok) throw new Error(res.status);
    const days = (await res.json()).contributions; if (!days?.length) throw new Error('empty');
    const own = (repos ?? []).filter((r) => !r.fork && !r.private), real = own[0]?.owner.login ?? name;
    raw = { user: real, now: new Date().toISOString(), days: days.map((d) => ({ date: d.date, count: d.count })), repos: own.map((r) => ({ name: r.name, lang: r.language, stars: 0, pushed: r.pushed_at, created: r.created_at })) };
    user = real; branch = home; $('note').textContent = repos === null ? w().limit : ''; link(); build();
  } catch (e) { console.warn(e); $('note').textContent = w().down; } finally { go.disabled = false; }
}
async function png() {
  const img = new Image(), u = URL.createObjectURL(new Blob([still(svg).replace('width="1000" height="560"', 'width="2000" height="1120"')], { type: 'image/svg+xml' })); img.src = u; await img.decode(); const c = document.createElement('canvas'); c.width = 2000; c.height = 1120; c.getContext('2d').drawImage(img, 0, 0, 2000, 1120); URL.revokeObjectURL(u);
  c.toBlob((b) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `${user}-kintsugi.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, 'image/png');
}
const copy = async (b, text) => { try { await navigator.clipboard.writeText(text); } catch { return; } const t = b.dataset.t; b.textContent = w().copied; setTimeout(() => { b.textContent = w()[t]; }, 1600); };
$('ask').onsubmit = (e) => { e.preventDefault(); make($('user').value); }; $('lang').onclick = () => { lang = lang === 'ja' ? 'en' : 'ja'; link(); build(); }; $('seam').onchange = () => { link(); build(); }; $('png').onclick = png; $('share').onclick = (e) => copy(e.currentTarget, link()); $('copy').onclick = (e) => copy(e.currentTarget, $('code').textContent); $('again').onclick = async () => { branch = await profile(user); build(); };
build(); if (url.searchParams.get('user')) make(url.searchParams.get('user'));

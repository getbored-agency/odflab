/*
 * Site gate — Vercel Edge Middleware in front of every route (installed by scripts/site-lock.mjs).
 *
 * While SITE_PASSWORD is set, visitors get a holding screen: brand, a Telegram button and a
 * password field. The right password sets a cookie (a hash, never the password itself) and the
 * site opens. Delete the variable in Vercel and redeploy to launch.
 */
const TELEGRAM = 'https://t.me/odflab';
const COOKIE = 'odf_access';
const LOGO = `<svg viewBox="0 0 44 44" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M35.6473 17.6026C36.029 17.6026 36.2223 18.0626 35.9509 18.334L27.9614 26.2774C27.69 26.5488 27.2254 26.3557 27.2254 25.9739V18.0304H27.23C27.23 17.7958 27.4232 17.6026 27.6578 17.6026H35.6473Z"/><path d="M25.6207 17.6026C26.0668 17.6026 26.4256 17.9613 26.4256 18.4028V25.6013C26.4256 26.0429 26.0668 26.4016 25.6207 26.4016H18.381C17.9348 26.4016 17.576 26.0429 17.576 25.6013V18.4028C17.576 17.9613 17.9348 17.6026 18.381 17.6026H25.6207Z"/><path d="M12.3448 17.5979C14.7872 17.5979 16.7696 19.5665 16.7696 21.9997C16.7696 24.4283 14.7872 26.4015 12.3448 26.4015C9.90243 26.4014 7.9201 24.4329 7.92008 21.9997C7.92008 19.5666 9.90242 17.5979 12.3448 17.5979Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M22 0C34.1522 0 44 9.8524 44 22C44 34.1476 34.1476 44 22 44C9.8524 44 0 34.1522 0 22C9.51011e-07 9.8478 9.8524 9.51173e-07 22 0ZM22 4.40188C12.281 4.40188 4.3972 12.281 4.39718 22.0046C4.39718 31.7282 12.2764 39.6074 22 39.6074C31.7236 39.6074 39.6028 31.7282 39.6028 22.0046C39.6028 12.281 31.7236 4.40188 22 4.40188Z"/></svg>`;

const COPY = {
  en: {
    label: '(site under construction)',
    title: 'Made to be worn',
    text: 'The new ODF Lab site opens soon. Need merch now? Write to us in Telegram — we answer fast.',
    telegram: 'Write in Telegram',
    have: 'Have a password?',
    placeholder: 'Password',
    enter: 'Enter',
    wrong: 'Wrong password — try again.',
  },
  uk: {
    label: '(сайт у розробці)',
    title: 'Зроблено, щоб носити',
    text: 'Новий сайт ODF Lab скоро відкриється. Потрібен мерч уже зараз? Напишіть нам у Telegram — відповідаємо швидко.',
    telegram: 'Написати в Telegram',
    have: 'Маєте пароль?',
    placeholder: 'Пароль',
    enter: 'Увійти',
    wrong: 'Невірний пароль — спробуйте ще раз.',
  },
  ru: {
    label: '(сайт в разработке)',
    title: 'Сделано, чтобы носить',
    text: 'Новый сайт ODF Lab скоро откроется. Нужен мерч уже сейчас? Напишите нам в Telegram — отвечаем быстро.',
    telegram: 'Написать в Telegram',
    have: 'Есть пароль?',
    placeholder: 'Пароль',
    enter: 'Войти',
    wrong: 'Неверный пароль — попробуйте ещё раз.',
  },
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function localeOf(request, url) {
  const seg = url.pathname.split('/')[1];
  if (seg === 'uk' || seg === 'ru') return seg;
  const al = (request.headers.get('accept-language') || '').slice(0, 2).toLowerCase();
  return url.pathname === '/' && (al === 'uk' || al === 'ru') ? al : 'en';
}

// only same-site paths may be used as the return address
const safeNext = (v) => (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') && !v.startsWith('/__') ? v : '/');

async function tokenFor(password) {
  const data = new TextEncoder().encode('odf-gate:' + password);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function page(locale, next, wrong) {
  const t = COPY[locale];
  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>ODF Lab</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
@font-face{font-family:'Sofia Sans';font-weight:500;font-display:swap;src:url(/fonts/sofia-sans-latin-500.woff2) format('woff2');unicode-range:U+0000-00FF,U+2013-2014,U+2018-201D,U+2026}
@font-face{font-family:'Sofia Sans';font-weight:500;font-display:swap;src:url(/fonts/sofia-sans-cyrillic-500.woff2) format('woff2');unicode-range:U+0400-045F,U+0490-0491}
@font-face{font-family:'Sofia Sans Condensed';font-weight:600;font-display:swap;src:url(/fonts/sofia-sans-condensed-latin-600.woff2) format('woff2');unicode-range:U+0000-00FF,U+2013-2014,U+2018-201D,U+2026}
@font-face{font-family:'Sofia Sans Condensed';font-weight:600;font-display:swap;src:url(/fonts/sofia-sans-condensed-cyrillic-600.woff2) format('woff2');unicode-range:U+0400-045F,U+0490-0491}
:root{--dark:#222e3b;--light:#f9fafa;--line:rgb(249 250 250 / .15);--muted:rgb(249 250 250 / .6);--field:rgb(249 250 250 / .1)}
*{box-sizing:border-box;margin:0}
html{font-size:16px;-webkit-font-smoothing:antialiased}
body{min-height:100svh;display:flex;flex-direction:column;justify-content:space-between;gap:3rem;padding:1rem;background:var(--dark);color:var(--light);font:500 1rem/1.3 'Sofia Sans','Helvetica Neue',Arial,sans-serif;
  background-image:linear-gradient(rgb(249 250 250 / .04) 1px,transparent 1px),linear-gradient(90deg,rgb(249 250 250 / .04) 1px,transparent 1px);background-size:4rem 4rem}
.label{font-size:.75rem;line-height:1.2;letter-spacing:.01em;text-transform:uppercase}
.muted{color:var(--muted)}
.top{display:flex;justify-content:space-between;align-items:center}
.logo{display:block;width:2.375rem;height:2.375rem;color:var(--light)}
.bottom{display:grid;grid-template-columns:2fr 1fr;gap:3rem .5rem;align-items:end}
h1{font:600 clamp(3.5rem,13.333vw,16rem)/.8 'Sofia Sans Condensed','Arial Narrow',sans-serif;letter-spacing:-.04em;text-transform:uppercase;text-wrap:balance}
.panel{display:flex;flex-direction:column;gap:1.5rem;max-width:26rem;padding-bottom:.5rem}
.panel p{max-width:34ch}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;min-height:2.375rem;padding:.75rem 1rem;border:0;border-radius:2px;font:inherit;font-size:.75rem;line-height:1.2;letter-spacing:.01em;text-transform:uppercase;text-decoration:none;cursor:pointer;transition:opacity .2s}
.btn:hover{opacity:.8}
.btn.is-primary{background:var(--light);color:var(--dark)}
.btn.is-secondary{background:var(--field);color:var(--light)}
.btn svg{width:1rem;height:1rem}
form{display:flex;flex-direction:column;gap:.5rem;padding-top:1.5rem;border-top:1px solid var(--line)}
.row{display:flex;gap:.5rem}
input{flex:1;min-width:0;min-height:2.375rem;padding:.75rem 1rem;border:0;border-radius:2px;background:var(--field);color:var(--light);font:inherit;font-size:.75rem;letter-spacing:.01em;outline-offset:2px}
input::placeholder{color:var(--muted);text-transform:uppercase}
input:focus-visible,.btn:focus-visible{outline:2px solid var(--light)}
.error{color:#ffb4a8}
@media (max-width:767px){.bottom{grid-template-columns:1fr}.panel{max-width:none}.btn.is-primary{width:100%}}
</style>
</head>
<body>
<header class="top">
  <span class="logo" aria-label="ODF Lab" role="img">${LOGO}</span>
  <span class="label muted">${esc(t.label)}</span>
</header>
<main class="bottom">
  <h1>${esc(t.title)}</h1>
  <div class="panel">
    <p>${esc(t.text)}</p>
    <a class="btn is-primary" href="${TELEGRAM}" target="_blank" rel="noopener">
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5.99992 8.9987L8.16592 10.4807L12.3333 13.332L13.9999 3.33203L1.33325 8.33203L5.99992 8.9987ZM13.9999 3.33203L5.99992 8.9987M5.99992 8.9987V12.6654L8.16592 10.4807" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg>
      ${esc(t.telegram)}
    </a>
    <form method="post" action="/__unlock">
      <label class="label muted" for="p">${esc(t.have)}</label>
      <input type="hidden" name="next" value="${esc(next)}">
      <div class="row">
        <input id="p" name="password" type="password" placeholder="${esc(t.placeholder)}" autocomplete="current-password" required${wrong ? ' aria-invalid="true" aria-describedby="e" autofocus' : ''}>
        <button class="btn is-secondary" type="submit">${esc(t.enter)}</button>
      </div>
      ${wrong ? `<p class="label error" id="e" role="alert">${esc(t.wrong)}</p>` : ''}
    </form>
  </div>
</main>
</body>
</html>`;
}

const gate = (locale, next, wrong) =>
  new Response(page(locale, next, wrong), {
    status: 401,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  });

export default async function middleware(request) {
  const password = process.env.SITE_PASSWORD;
  const pass = () => new Response(null, { headers: { 'x-middleware-next': '1' } });
  if (!password) return pass();

  const url = new URL(request.url);
  // what the holding screen itself needs
  if (url.pathname.startsWith('/fonts/') || url.pathname === '/favicon.svg') return pass();

  const token = await tokenFor(password);
  const cookies = request.headers.get('cookie') || '';
  const has = cookies.split(';').some((c) => c.trim() === COOKIE + '=' + token);

  if (url.pathname === '/__unlock') {
    if (request.method !== 'POST') return Response.redirect(new URL('/', url), 303);
    const form = await request.formData().catch(() => null);
    const next = safeNext(form && form.get('next'));
    const locale = localeOf(request, new URL(next, url));
    if (!form || form.get('password') !== password) return gate(locale, next, true);
    return new Response(null, {
      status: 303,
      headers: {
        Location: next,
        'Set-Cookie': COOKIE + '=' + token + '; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax',
        'Cache-Control': 'no-store',
      },
    });
  }

  if (has) return pass();
  return gate(localeOf(request, url), safeNext(url.pathname + url.search), false);
}

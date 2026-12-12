/*
 * POST /api/lead — sends a lead from site forms to the Telegram work chat.
 * Env (Vercel → Settings → Environment Variables): TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID
 * Body: JSON or form-data { name, contact, message, page, company (honeypot) }
 */
import type { APIRoute } from 'astro';

export const prerender = false;

const MAX = 2000;
const clean = (v: unknown) => String(v ?? '').trim().slice(0, MAX);
const escape = (s: string) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!);

export const POST: APIRoute = async ({ request }) => {
  const token = import.meta.env.TELEGRAM_BOT_TOKEN;
  const chatId = import.meta.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return json({ ok: false, error: 'not_configured' }, 500);
  }

  let data: Record<string, unknown> = {};
  const type = request.headers.get('content-type') ?? '';
  try {
    data = type.includes('application/json')
      ? await request.json()
      : Object.fromEntries((await request.formData()).entries());
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  // honeypot: bots fill hidden fields
  if (clean(data.company)) return json({ ok: true });

  const name = clean(data.name);
  const contact = clean(data.contact);
  const message = clean(data.message);
  const page = clean(data.page);
  if (!contact) return json({ ok: false, error: 'contact_required' }, 422);

  const text = [
    '<b>Нова заявка з сайту</b>',
    name && `Імʼя: ${escape(name)}`,
    `Контакт: ${escape(contact)}`,
    message && `\n${escape(message)}`,
    page && `\nСторінка: ${escape(page)}`,
  ]
    .filter(Boolean)
    .join('\n');

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }),
  });

  if (!res.ok) return json({ ok: false, error: 'telegram_failed' }, 502);
  return json({ ok: true });
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
}

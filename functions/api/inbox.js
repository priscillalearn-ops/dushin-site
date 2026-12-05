// Priscilla 專用收件匣：GET 列出、POST 更新狀態或刪除。需要 X-Inbox-Key。
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const STATUSES = ['new', 'read', 'written', 'archived'];

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
async function authorized(request, env) {
  const key = request.headers.get('x-inbox-key') || '';
  if (!key) return false;
  const row = await env.DB.prepare("SELECT v FROM config WHERE k = 'inbox_key_sha256'").first();
  return !!row && row.v === (await sha256(key));
}

export async function onRequestGet({ request, env }) {
  if (!(await authorized(request, env))) return json({ ok: false, error: '鑰匙不對' }, 401);
  const { results } = await env.DB.prepare("SELECT id, created_at, pen_name, category, body, contact, status FROM submissions WHERE kind = 'story' ORDER BY id DESC LIMIT 500").all();
  return json({ ok: true, items: results });
}

export async function onRequestPost({ request, env }) {
  if (!(await authorized(request, env))) return json({ ok: false, error: '鑰匙不對' }, 401);
  const { id, status, remove } = await request.json().catch(() => ({}));
  if (!Number.isInteger(id)) return json({ ok: false, error: 'id 不正確' }, 400);
  if (remove) await env.DB.prepare('DELETE FROM submissions WHERE id = ?').bind(id).run();
  else if (STATUSES.includes(status)) await env.DB.prepare('UPDATE submissions SET status = ? WHERE id = ?').bind(status, id).run();
  else return json({ ok: false, error: '狀態不正確' }, 400);
  return json({ ok: true });
}

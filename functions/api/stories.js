// 讀者寄故事：POST /api/stories
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8' } });
const clean = (v, max) => String(v ?? '').replace(/\r\n/g, '\n').trim().slice(0, max);

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ ok: false, error: '格式不正確' }, 400); }
  if (body.website) return json({ ok: true }); // 機器人陷阱欄位
  const story = clean(body.story, 3000);
  if (story.length < 10) return json({ ok: false, error: '故事好像太短了，再多說一點點吧。' }, 400);
  const name = clean(body.name, 40);
  const contact = clean(body.contact, 120);
  const consent = body.consent === 'public' ? 'public' : 'private';
  const ip = request.headers.get('cf-connecting-ip') || '';
  const ipHash = ip ? (await sha256(ip + 'dushin')).slice(0, 16) : '';
  if (ipHash) {
    const { n } = await env.DB.prepare("SELECT COUNT(*) AS n FROM submissions WHERE ip_hash = ? AND created_at > datetime('now', '-1 hour')").bind(ipHash).first();
    if (n >= 5) return json({ ok: false, error: '一小時內寄太多次了，晚一點再寄給我吧。' }, 429);
  }
  await env.DB.prepare('INSERT INTO submissions (kind, pen_name, category, body, contact, ip_hash) VALUES (?, ?, ?, ?, ?, ?)')
    .bind('story', name, consent, story, contact, ipHash).run();
  return json({ ok: true });
}

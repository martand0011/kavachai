// KavachAI — Family Scam Shield backend. Node 18+, zero dependencies.
// Paste a suspicious message -> 5 specialist AI agents debate -> Judge verdict.
// Works with whichever free-tier LLM key is set (Groq first). No key = the
// frontend's built-in on-device pattern engine still gives a full verdict,
// so the demo never breaks. Keys come from environment variables only.
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 3000;

const PROVIDERS = [
  { id: 'groq', label: 'Groq', base: 'https://api.groq.com/openai/v1', env: 'GROQ_API_KEY', model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b' },
  { id: 'gemini', label: 'Gemini', base: 'https://generativelanguage.googleapis.com/v1beta/openai/', env: 'GEMINI_API_KEY', model: process.env.GEMINI_MODEL || 'gemini-2.5-flash' },
  { id: 'openrouter', label: 'OpenRouter', base: 'https://openrouter.ai/api/v1', env: 'OPENROUTER_API_KEY', model: process.env.OPENROUTER_MODEL || 'openrouter/free' },
  { id: 'mistral', label: 'Mistral', base: 'https://api.mistral.ai/v1', env: 'MISTRAL_API_KEY', model: process.env.MISTRAL_MODEL || 'mistral-small-latest' },
  { id: 'cerebras', label: 'Cerebras', base: 'https://api.cerebras.ai/v1', env: 'CEREBRAS_API_KEY', model: process.env.CEREBRAS_MODEL || 'gpt-oss-120b' }
];
const forced = (process.env.PROVIDER || '').toLowerCase();
const ACTIVE = PROVIDERS.find(p => p.id === forced && process.env[p.env]) || PROVIDERS.find(p => process.env[p.env]) || null;

const AGENTS = [
  { id: 'url', name: 'URL / QR Agent', role: 'links, domains, shortened URLs, lookalike sites, QR traps' },
  { id: 'urgency', name: 'Urgency-Language Agent', role: 'threats, deadlines, fear and pressure language' },
  { id: 'imp', name: 'Impersonation Agent', role: 'fake banks, fake officers, fake companies, sender identity' },
  { id: 'pay', name: 'Payment-Risk Agent', role: 'UPI IDs, fees, OTP demands, money movement risk' },
  { id: 'pattern', name: 'Pattern-Match Agent', role: 'known Indian scam scripts: digital arrest, KYC block, parcel fee, job fee, guaranteed returns' }
];

async function llm(messages, maxTokens) {
  const r = await fetch(ACTIVE.base + '/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + process.env[ACTIVE.env] },
    body: JSON.stringify({ model: ACTIVE.model, messages, max_tokens: maxTokens, temperature: 0.4 })
  });
  if (!r.ok) throw new Error(ACTIVE.label + ' ' + r.status + ': ' + (await r.text()).slice(0, 200));
  const j = await r.json();
  return (j.choices?.[0]?.message?.content || '').trim();
}

function parseAgent(text) {
  const score = Math.max(0, Math.min(100, parseInt((text.match(/SCORE:\s*(\d+)/i) || [])[1] || '50', 10)));
  const finding = (text.match(/FINDING:\s*([\s\S]+)/i) || [])[1]?.trim() || text.slice(0, 240);
  return { score, finding };
}

async function analyze(message) {
  const agents = await Promise.all(AGENTS.map(async a => {
    const text = await llm([
      { role: 'system', content: `You are the ${a.name} in KavachAI, a scam-detection council for Indian families. Your lens: ${a.role}. Examine the message ONLY through your lens. Be specific, quote the suspicious part if any. Reply in EXACTLY this format:\nSCORE: <0-100 risk from your lens>\nFINDING: <max 45 words, plain language a parent would understand>` },
      { role: 'user', content: message }
    ], 180);
    return { id: a.id, name: a.name, ...parseAgent(text) };
  }));
  const judgeText = await llm([
    { role: 'system', content: 'You are the JUDGE of KavachAI. Weigh the five agents. Verdicts: SCAM, SUSPICIOUS, CANT_BE_SURE, LOOKS_SAFE. Never call something safe just because no script matched. Reply in EXACTLY this format:\nVERDICT: <one of the four>\nCONFIDENCE: <0-100>\nHEADLINE: <one plain sentence>\nTRICK_EN: <max 60 words explaining the trick>\nTRICK_HI: <same explanation in simple Roman Hindi>\nACTION: <max 30 words, what to do now; mention 1930/cybercrime.gov.in if money was sent>' },
    { role: 'user', content: `Message:\n${message}\n\nAgents:\n` + agents.map(a => `${a.name} (risk ${a.score}): ${a.finding}`).join('\n') }
  ], 500);
  const get = k => (judgeText.match(new RegExp(k + ':\\s*(.+)', 'i')) || [])[1]?.trim() || '';
  return {
    provider: ACTIVE.id, model: ACTIVE.model, agents,
    judge: {
      verdict: (get('VERDICT') || 'CANT_BE_SURE').toUpperCase().replace(/[^A-Z_]/g, ''),
      confidence: Math.max(0, Math.min(100, parseInt(get('CONFIDENCE') || '50', 10))),
      headline: get('HEADLINE'), trickEn: get('TRICK_EN'), trickHi: get('TRICK_HI'), action: get('ACTION')
    }
  };
}

http.createServer(async (req, res) => {
  const json = (code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };
  if (req.url === '/health') return json(200, { ok: true, app: 'kavachai', ai: !!ACTIVE, provider: ACTIVE ? ACTIVE.id : 'on-device-pattern-engine' });
  if (req.url === '/api/info') return json(200, { ai: !!ACTIVE, provider: ACTIVE ? ACTIVE.label : null, model: ACTIVE ? ACTIVE.model : null, fallback: 'on-device pattern engine (always available)' });
  if (req.method === 'POST' && req.url === '/api/analyze') {
    let b = ''; for await (const c of req) b += c;
    let message = '';
    try { message = (JSON.parse(b || '{}').message || '').slice(0, 4000); } catch {}
    if (!message.trim()) return json(400, { error: 'message required' });
    if (!ACTIVE) return json(503, { error: 'no AI key configured', fallback: 'on-device' });
    try { return json(200, await analyze(message)); }
    catch (e) { return json(502, { error: e.message, fallback: 'on-device' }); }
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(fs.readFileSync(path.join(__dirname, 'index.html')));
}).listen(PORT, () => console.log(`KavachAI on http://localhost:${PORT} — ${ACTIVE ? 'AI: ' + ACTIVE.label + ' / ' + ACTIVE.model : 'no AI key: on-device pattern engine only'}`));

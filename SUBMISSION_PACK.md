# Rack It Up — Submission Pack (DO NOT SUBMIT without Martand's approval)

Deadline: 13 Dec 2026, 18:00 IST · Team: APEX KERNEL (solo) · Martand Singh Baghel, SIRT Bhopal

## Project title
KavachAI — Family Scam Shield

## One-liner
Paste a suspicious message — 5 AI agents debate, a Judge gives the SCAM/Safe verdict, and the trick is explained in English and Hindi. Ask before you pay.

## Description (paste-ready)
India tracked 29.44 lakh cyber incidents in 2025 and ₹22,845 crore was reported lost to cyber fraud in 2024 — often from one panicked tap by a parent on a KYC link or a "digital arrest" video call.

KavachAI gives families a 10-second check before money moves. Paste any suspicious SMS, WhatsApp forward or payment request. Five specialist agents examine it through separate lenses — URL/QR traps, urgency language, impersonation, payment risk, and known Indian scam scripts (digital arrest, KYC block, parcel fee, job fee, guaranteed returns). A Judge then rules: SCAM, SUSPICIOUS, CAN'T BE SURE or LOOKS SAFE, with confidence and the exact red flags.

The trick is explained in plain English and Hindi, with "do this now" steps: verify on the official number, call 1930, report at cybercrime.gov.in. A one-tap WhatsApp verdict card warns the family group. For voice-clone emergency calls, the Family Safe-Word check uses a protocol no cloned voice can beat — a secret word only the family knows.

Architecture that never breaks: an on-device pattern engine gives an instant verdict offline with no API key; when a Groq key is configured (openai/gpt-oss-120b), five LLM agents debate in parallel and the Judge synthesises — with automatic fallback to the on-device verdict if the API is down. Zero-dependency Node server, keys via environment variables only.

Verified: KYC-block sample → SCAM 97%, digital-arrest → SCAM 97%, parcel-fee → SCAM 90%, genuine bank SMS → LOOKS SAFE 74%.

## Links to fill at submission
- Live demo: _PENDING deployment (see blockers)_
- GitHub repo: _PENDING creation: github.com/martand0011/kavachai (code ready, committed locally)_
- Demo video: demo/kavachai-demo.mp4 (61 seconds, under the 3-minute limit)

## Blockers needing Martand (exact steps)
1. **GitHub repo**: VM has no GitHub auth (`gh` not logged in, repo returns 404). In his Chrome (GitHub login saved): github.com/new → name `kavachai` → Public → Create. Then upload the prepared zip contents via "uploading an existing file", or give Muse a token/approve `gh auth login` in VM and it will push the ready commit.
2. **Live deployment**: Render (like Idea Council) — dashboard → New Web Service → connect the kavachai repo → start `node server.js` → set env `GROQ_API_KEY` (his existing Groq key from Idea Council) → deploy. `render.yaml` is already in the repo. Alternative: Azure for Students ($100 credit) App Service with the same start command + app setting. Without the key the site still works fully in on-device mode.
3. After deploy: paste live URL into README + this pack, then submit on Rack It Up **only after Martand approves**.

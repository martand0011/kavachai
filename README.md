# 🛡️ KavachAI — Family Scam Shield
## 🌐 Live Website: https://martand0011.github.io/kavachai/
## 🤖 Telegram Bot: https://t.me/kavachai_shield_bot

# KavachAI — Family Scam Shield 🛡️

**Ask before you pay.** Paste any suspicious SMS, WhatsApp forward or payment request — five specialist agents tear it apart, a Judge delivers the verdict, and the trick is explained in plain English **and Hindi**.

Built by **Team APEX KERNEL** — Martand Singh Baghel, B.Tech CSE (Cyber Security), SIRT Bhopal (RGPV).

![KavachAI home](docs/screenshot-home.png)

## Why

India tracked 29.44 lakh cyber incidents in 2025, with ₹22,845 crore reported lost to cyber fraud in 2024. The victims are often our parents — one panicked tap on a KYC link, one "digital arrest" video call. KavachAI gives families a 10-second check *before* money moves, in language they actually speak.

## How it works

1. **Paste the message** (or tap a sample: Bank KYC Block, Digital Arrest, Fake Parcel Fee, genuine bank SMS).
2. **Five agents debate**, each through one lens:
   - 🔗 **URL / QR Agent** — lookalike domains, shorteners, bad TLDs
   - ⏰ **Urgency-Language Agent** — threats, deadlines, fear pressure
   - 🎭 **Impersonation Agent** — fake banks, fake officers, sender identity
   - ₹ **Payment-Risk Agent** — UPI IDs, fees, OTP demands
   - ▦ **Pattern-Match Agent** — known Indian scam scripts (digital arrest, KYC block, parcel fee, job fee, guaranteed returns…)
3. **The Judge rules**: 🔴 SCAM · 🟠 SUSPICIOUS · 🟡 CAN'T BE SURE · 🟢 LOOKS SAFE, with a confidence score and the red flags that decided it.
4. **The trick, explained** in English/Hindi, plus **Do this now** steps — verify on the official number, call **1930**, report at **cybercrime.gov.in**.
5. **Share the verdict** as a WhatsApp-ready card (PNG) or copied text for the family group.

### Family Safe-Word check

Voice-clone scams fake a family member crying *"I'm in trouble, send money."* A detector can fail — a protocol can't. Agree on a secret word only your family knows; KavachAI lets you set it and simulate testing a caller. A cloned voice can copy a voice. It cannot know your family's word.

## Architecture — demo never breaks

```
Browser (index.html)
 ├─ On-device pattern engine (always on, works offline, no key needed)
 │    5 rule agents + Judge, Hindi/English trick library, safe-word, share card
 └─ POST /api/analyze ──► server.js (Node 18+, zero dependencies)
                           5 LLM agents in parallel ──► Judge (JSON verdict)
                           Provider priority: Groq (openai/gpt-oss-120b) →
                           Gemini → OpenRouter → Mistral → Cerebras
                           No key / API down ──► frontend falls back to
                           the on-device verdict automatically
```

Keys come from **environment variables only** (`.env.example`); nothing secret is committed.

## Run locally

```bash
node server.js                      # on-device mode, no key needed
GROQ_API_KEY=your_key node server.js  # + 5-agent AI debate
# open http://localhost:3000
```

## Deploy (free)

- **Render**: connect this repo, `render.yaml` is included; set `GROQ_API_KEY` in the dashboard. Start command: `node server.js`.
- **Azure for Students** ($100 credit): App Service / Container Apps, same start command, set the key as an app setting.

Live demo: _link added after deployment_

## Verified behaviour

| Sample | Verdict | Confidence |
|---|---|---|
| Bank KYC Block (sbi-kyc-update.xyz) | 🔴 SCAM | 97% |
| Digital Arrest (fake CBI) | 🔴 SCAM | 97% |
| Fake Parcel Fee (UPI ₹249) | 🔴 SCAM | 90% |
| Genuine SBI debit SMS | 🟢 LOOKS SAFE | 74% |

## Roadmap

- Screenshot/OCR input (forward the message image, not just text)
- Hindi voice verdict for elders
- WhatsApp bot entry point
- Community-reported script library with CERT-In advisories

## Disclaimer

KavachAI is a hackathon demo, not a guarantee. When it is unsure, it says so — and always tells you to verify on the official number printed on your bank card. Scammed already? Call **1930** immediately.

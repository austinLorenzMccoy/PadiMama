# PadiMama — Backend PRD (FastAPI + Groq) v2

**Version:** 2.0

**Author:** ChatGPT (for PadiMama team)

**Purpose:** This document is a robust, implementable backend Product Requirements Document (PRD) for *PadiMama* — an inclusive, voice-first, multilingual financial assistant for low‑literacy market users in Nigeria and similar Sub‑Saharan contexts. The PRD maps product goals to concrete technical design, APIs, data models, security, ML pipelines, deployment steps and a developer-friendly implementation plan for a hackathon MVP that scales.

---

## 1. Executive summary

PadiMama turns mobile phones into a trustworthy, culturally aware financial assistant that helps underserved users send/receive money, check balances, buy airtime/data, save and discover simple financial guidance — all via **voice, text and USSD/WhatsApp** fallback. The backend provides fast, secure services (FastAPI) and uses **Groq** (LLM inference) and **Whisper** (ASR) for multilingual NLU, with a lightweight anomaly detection pipeline (IsolationForest) for fraud prevention.

This PRD focuses on an MVP that is **low-cost**, **deployable**, and **demonstrable** within a hackathon while being production‑grade in design.

---

## 2. Goals & success metrics

### Goals

* Implement a secure backend that supports voice/text multimodal interactions in English + 2 local languages for the MVP (Yoruba + Pidgin).
* Provide wallet simulation and basic transaction flows (send/receive/airtime/save).
* Include voice enrollment / verification and time-based security (night-safe face auth flow mocked).
* Implement an anomaly detection pipeline to flag suspicious transactions.
* Expose standard REST endpoints consumed by PadiMama frontend (Next.js) and USSD/WhatsApp interfaces.

### Success metrics (MVP)

* End-to-end voice send-money flow working (ASR -> NLU -> wallet update -> audio confirmation).
* Language selection persisted and used in returned messages.
* Anomaly pipeline flags >80% of synthetic anomalies in a test set while keeping false positives low.
* Average backend request latency < 800ms for non-LLM calls; LLM calls handled asynchronously.

---

## 3. Assumptions & constraints

* Groq free tier will be used for prompt-based NLU & reply generation. If unavailable, fallback to a small open-source LLM is acceptable.
* Whisper (or whisper.cpp) will be used for ASR; lightweight models recommended for hackathon. Local transcription is preferred for latency/cost.
* Payment settlement will be simulated for hackathon; integrate sandbox APIs (Flutterwave/Moniepoint) for live pilots.
* USSD will be simulated or integrated via Africa’s Talking for advanced pilots.

---

## 4. Key personas & user stories

1. **Iya Bolanle (market trader)** wants to send money with voice in Yoruba because she cannot read long forms.
2. **Okon (farmer)** needs to receive cooperative payments via USSD and know when funds arrive.
3. **Chioma (student vendor)** wants quick airtime purchases via chat/voice in Pidgin.

**Representative user story (voice send):**

> Iya says in Yoruba: "PadiMama, ran ₦2,000 si Aisha." System processes, confirms in Yoruba and shows update.

---

## 5. Functional requirements

### Core features (MVP)

* **Auth & onboarding:** phone OTP + optional voice enrollment. Language selection persisted on profile.
* **Wallet:** create simulated wallet, deposit (agent simulated), transfer, airtime buy, balance check.
* **Multimodal NLU:** accept text & voice. ASR transcribes voice, Groq extracts intent/slots.
* **Voice verification:** enroll passphrase, create speaker embedding; verify for sensitive flows.
* **Anomaly detection:** IsolationForest scoring per transaction.
* **Notifications:** push notifications, SMS fallback (via Twilio/Africa’s Talking).
* **Admin panel (minimal):** view anomalies, resolve flags, inspect logs.

### Secondary features (optional/hackathon stretch)

* OCR for bill payment (Tesseract).
* WhatsApp bot proxy for chat interactions (Twilio API for WhatsApp or Facebook Business API).
* USSD menus (Africa’s Talking).

---

## 6. Non-functional requirements

* **Security:** TLS, JWT auth, rate limiting, device fingerprinting, audit logs.
* **Performance:** FastAPI async endpoints; background worker for heavy LLM/ASR tasks.
* **Scalability:** Modular microservices pattern (FastAPI + worker); Statestore via Postgres & Redis.
* **Observability:** Structured logs, Sentry for errors, Prometheus-compatible metrics.
* **Privacy:** Opt-in voice storage; only embeddings stored unless consented.

---

## 7. System architecture (component overview)

```
Clients: Mobile App (Next.js / React Native), WhatsApp, USSD
       |
       v
FastAPI Gateway (REST / Webhook endpoints)  --->  Auth (Supabase/Firebase)
       |                          \
       |                           --> Payment Sandbox (Flutterwave/Moniepoint)
       v
Background Worker (RQ/Celery) -- queues --> ASR (Whisper) / Groq (NLU) / Speaker Embedding (Resemblyzer)
       |
       v
Postgres (Supabase)  Redis (cache + queues)  S3 / Supabase Storage (audio)
       |
       v
Anomaly Service (IsolationForest) -> Admin alerts / Notifications
```

**Deployment targets:** Docker + docker-compose locally; Railway / Render / Fly / Supabase + Vercel for cloud deployment.

---

## 8. Data model (core tables)

Use UUIDs for PKs. Decimal amounts stored as integer (kobo). Minimal columns shown.

### users

* id (UUID)
* phone (text, unique)
* name (text)
* preferred_language (enum: en, yo, ig, ha, pidgin)
* voice_enrolled (bool)
* created_at, updated_at

### devices

* id (UUID)
* user_id (FK)
* fingerprint (text)
* last_seen (timestamp)
* is_trusted (bool)

### wallets

* id (UUID)
* user_id (FK)
* balance_minor (int)
* currency (text)
* updated_at

### transactions

* id (UUID)
* wallet_id (FK)
* type (enum: credit, debit)
* amount_minor (int)
* counterparty_phone (text)
* status (enum: pending, completed, failed)
* meta jsonb
* created_at

### voice_profiles

* id (UUID)
* user_id (FK)
* embedding (bytea or vector)
* sample_url (text)
* created_at

### savings_goals

* id (UUID)
* user_id (FK)
* name (text)
* target_minor (int)
* saved_minor (int)
* is_active (bool)

### anomaly_flags

* id (UUID)
* transaction_id (FK)
* score (float)
* rule (text)
* flagged_at
* resolved (bool)

### notifications

* id (UUID)
* user_id (FK)
* channel (enum: push, sms, email)
* message_template (text)
* language (text)
* sent_at

---

## 9. API specification (selected endpoints)

**Authentication**

* `POST /auth/otp/request` — body: { phone }
* `POST /auth/otp/verify` — body: { request_id, otp } -> returns JWT

**Voice enrollment**

* `POST /auth/voice/register` — multipart: audio_file (wav/ogg), passphrase

  * Response: { job_id }
* `POST /auth/voice/verify` — multipart: audio_file -> { verified: bool, score }

**Wallet & Transactions**

* `GET /wallet` — returns balance
* `POST /transactions/send` — { to_phone, amount_minor, note } -> { transaction_id, status }
* `GET /transactions/:id` — returns transaction object

**Savings**

* `POST /savings` — create goal
* `POST /savings/:id/topup` — top up goal

**Notifications & Support**

* `POST /support/voice_note` — upload voice note as ticket
* `POST /notifications/push` — admin only

**Admin / Anomaly**

* `GET /admin/anomalies` — list anomalies
* `POST /admin/anomalies/:id/resolve` — resolve action

**Notes:** Provide OpenAPI (FastAPI auto-generated) and Postman collection for the team.

---

## 10. Background jobs (worker functions)

* `transcribe_and_parse(job_id, audio_url, user_id)`

  1. Download audio (S3)
  2. Run Whisper (tiny/medium depending on infra)
  3. Send transcription to Groq prompt for intent/slots
  4. Store parsed JSON and enqueue business action or reply generation

* `create_voice_embedding(job_id, audio_url, user_id)`

  1. Compute speaker embedding (Resemblyzer / pyannote)
  2. Store embedding in voice_profiles

* `process_transaction(job_id, tx_id)`

  1. Compute transaction features
  2. Run anomaly score
  3. If ok -> simulate payment / call sandbox API
  4. Update tx status and notify user

* `notify_user(job_id, user_id, template)`

  1. Compose language specific message using template tokens
  2. Send push + fallback SMS if push fails

---

## 11. NLU & Groq Integration (Prompts + Patterns)

**Principles**

* Use short few-shot prompts per language with JSON output schema.
* Cache common intents locally for performance-critical commands (balance check).
* Keep Groq calls in background jobs to avoid blocking request latency.

**JSON schema expected from Groq:**

```
{
  "intent": "send_money" | "check_balance" | "buy_airtime" | "create_savings" | "unknown",
  "amount_minor":  integer | null,
  "currency": "NGN",
  "recipient": { "name": string | null, "phone": string | null },
  "confirm": boolean | null,
  "raw_text": string
}
```

**Prompt example (English few-shot)**

```
You are an NLU parser. Extract intent and slots from a user utterance. Output JSON.

Example:
"Send 2000 naira to Aisha" => {"intent":"send_money","amount_minor":200000,"currency":"NGN","recipient":{"name":"Aisha","phone":null}}

User: "{transcribed_text}"

Return JSON only.
```

**Prompt example (Yoruba few-shot)**

```
You are an NLU parser for Yoruba voice assistant. Extract intent and slots and output JSON.

Example:
"Ran owo ₦2000 si Aisha" => {"intent":"send_money","amount_minor":200000,"currency":"NGN","recipient":{"name":"Aisha","phone":null}}

User: "{transcribed_text}"

Return JSON only.
```

**Reply generation**

* Once intent resolved, use templated replies (localized) for confirmations. Groq can generate natural replies when templates insufficient.

---

## 12. Anomaly detection (design & model)

**Model:** IsolationForest (scikit-learn) — unsupervised, interpretable for prototype.

**Feature engineering per tx:**

* `amount_norm = amount / (avg_amount_30d + epsilon)`
* `hour_of_day` encoded as sin/cos
* `is_new_device` (bool)
* `tx_count_24h`
* `recipient_new` (bool)

**Thresholding & actions**

* Score < threshold => flag
* On flag: set tx.status = pending_review, send SMS/voice prompt to user: "We noticed an unusual transfer. Is this you?" (in preferred language).
* Admin receives flagged list for manual review.

**Model training**

* Train on synthetic transactions initially. Re-train weekly in pilot with new real data. Use incremental training if dataset large.

---

## 13. Security & privacy

**Authentication & sessions**

* Supabase/Firebase OTP-based auth for mobile phone. JWTs with refresh tokens.

**Data protection**

* TLS everywhere; secrets in env; encryption at rest for sensitive columns optionally.
* Store **embeddings** instead of raw voice by default; raw audio stored only with opt-in and auto-deleted after 90 days.

**Operational security**

* Rate-limit critical endpoints (`/auth/voice/verify`, `/transactions/send`).
* Device-binding & trusted device flow: require re-verification on new device.
* Night-safe mode: transactions between 10PM–5AM require additional face verification.

**Audit & logging**

* Log every transaction attempt with device, source language, and auth method used. Store structured logs for forensic review.

---

## 14. Step-by-step implementation plan (milestones + tasks)

> Assumes a small team (1 backend, 1 frontend, 1 ML/data, 1 product/PM). Duration estimates are for a focused hackathon sprint (10–14 days) to deliver MVP.

### M0 — Repo & infra scaffold (Day 0)

* Create repo, setup branch policy, add README.
* Create `docker-compose.yml` with Postgres + Redis + FastAPI app + worker.

### M1 — Auth, DB & Wallet basics (Days 1–2)

* Setup Supabase project or local Postgres.
* Implement user model and OTP endpoints (mock or Supabase).
* Implement wallet create / GET / balance endpoints.
* Add migration (Alembic).

### M2 — Transactions & worker processing (Days 2–4)

* Implement `POST /transactions/send` (create pending tx).
* Add worker pipeline `process_transaction` that simulates payment and completes tx.
* Add transaction history endpoint and simple dashboard data endpoint.

### M3 — Voice pipeline & NLU (Days 4–7)

* Add audio upload endpoint `/auth/voice/register`.
* Worker: run Whisper (tiny) to transcribe; store transcription.
* Implement Groq NLU background job to parse intents.
* Connect NLU output to business logic (auto-create tx for send_money intent with confirmation step).

### M4 — Speaker verification & security flows (Days 6–8)

* Implement `create_voice_embedding` worker and store embedding.
* Implement `auth/voice/verify` endpoint to compare embeddings.
* Implement trusted-device binding & night-safe toggle (UI + API).

### M5 — Anomaly detection & notifications (Days 7–9)

* Implement feature extraction for transactions and IsolationForest scoring in job.
* Add admin endpoints to view anomalies and resolve.
* Implement user notification flow on anomaly detection (voice & SMS).

### M6 — Localization, templates & demo glue (Days 9–11)

* Add language templates for en/yo/pidgin (confirmation templates).
* Integrate TTS on frontend or return text for client-side TTS.
* Add sample synthetic dataset and train initial anomaly model.

### M7 — Polish, tests & deploy (Day 11–14)

* Unit & integration tests for key flows.
* Deploy to Railway / Render & test with frontend stub.
* Record demo flows and prepare Postman collection + OpenAPI export.

---

## 15. Developer quickstart (commands & minimal code)

**Prereqs:** Docker, Python 3.10+, Node if frontend.

**Clone & start (example)**

```bash
git clone git@github.com:yourorg/padimama-backend.git
cd padimama-backend
cp .env.example .env  # fill in keys
docker-compose up --build
# or run locally
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**Example FastAPI endpoint (send)**

```python
# app/main.py (simplified)
from fastapi import FastAPI, Depends, HTTPException
from pydantic import BaseModel
from uuid import uuid4

app = FastAPI()

class SendReq(BaseModel):
    to_phone: str
    amount_minor: int
    note: str | None = None

@app.post('/transactions/send')
async def send(req: SendReq, user=Depends(get_current_user)):
    if req.amount_minor <= 0:
        raise HTTPException(400, 'Invalid amount')
    tx_id = str(uuid4())
    # store pending tx, enqueue worker
    enqueue_tx_worker(tx_id, user.id, req.dict())
    return {"transaction_id": tx_id, "status": "pending"}
```

**Worker stub (RQ)**

```python
# app/worker.py
from rq import Queue
from redis import Redis

redis_conn = Redis()
q = Queue(connection=redis_conn)

def enqueue_tx_worker(tx_id, user_id, payload):
    q.enqueue('app.jobs.process_transaction', tx_id, user_id, payload)
```

---

## 16. Testing & QA

* Unit tests for business logic (balance checks, threshold enforcement).
* Integration tests for voice registration -> transcription -> NLU -> send flow (can mock Groq).
* Load tests for worker queue (simulate many audio transcriptions).
* Security tests for device-binding & session expiry.

---

## 17. Monitoring & observability

* Sentry for exceptions; Loggly or plain JSON logs to STDOUT.
* Prometheus metrics endpoint (request latency, queue depth, LLM latency).
* Dashboard (Metabase) for user adoption and anomaly trends.

---

## 18. Demo script (2–3 minutes)

1. Landing page -> language select (Yoruba).
2. Onboard via OTP (mock) -> record voice passphrase.
3. Voice: "Ran ₦2,000 si Aisha" -> show ASR transcript & NLU JSON -> confirm -> show balance change and audio confirmation in Yoruba.
4. Trigger a synthetic suspicious transaction (high amount / new device) -> show anomaly flagged in admin panel and voice SMS to user asking to confirm.
5. Achieve savings milestone -> show cultural celebration animation and message in Yoruba.

---

## 19. Risks & mitigations

* **Noisy audio in markets**: require multiple voice samples; accept multi-sample enrollment; fallback OTP.
* **LLM latency/cost**: cache common intents locally; limit Groq calls to ambiguous utterances.
* **False positives (anomaly)**: conservative thresholds; agent manual override; notify rather than block initially.
* **Data privacy**: default do not store raw audio; show consent UI.

---

## 20. Deliverables (what we'll hand over)

1. Complete FastAPI codebase scaffold (Docker + docker-compose).
2. Background worker code (RQ/Celery) for ASR and NLU jobs.
3. IsolationForest notebook + serialized model.
4. Postman collection and OpenAPI spec.
5. Demo video and demo data (synthetic).
6. Admin panel basic UI (React/Next.js stub) for anomalies.

---

## Appendix A — Environment variables (example)

```
DATABASE_URL=postgresql://user:pass@postgres:5432/padimama
REDIS_URL=redis://redis:6379/0
GROQ_API_KEY=sk-xxx
S3_ENDPOINT=https://s3...
S3_BUCKET=padimama-audio
JWT_SECRET=supersecret
SUPABASE_URL=...
SUPABASE_KEY=...
TWILIO_SID=...
TWILIO_TOKEN=...
```

---

## Appendix B — Synthetic data generator (pseudocode)

```python
# generate user transaction rows
import random, uuid, datetime

def gen_tx(user_id):
    base = random.choice([2000,5000,10000,20000,50000])
    variance = int(base * random.uniform(0.5, 2.0))
    return {
        'id': str(uuid.uuid4()),
        'user_id': user_id,
        'amount_minor': variance * 100,
        'created_at': datetime.datetime.utcnow().isoformat(),
        'device_new': random.random() < 0.05
    }
```

---

## Appendix C — References & data sources (suggested)

* World Bank Global Findex
* GSMA Mobile Money Metrics
* Nigeria NBS datasets
* CBN consumer protection bulletins

---

**End of PRD v2**

If you want, I can now:

* scaffold the FastAPI repository (files + Dockerfile + docker-compose) and place it in the canvas, OR
* generate the Postman collection and OpenAPI YAML for the endpoints above, OR
* generate the IsolationForest training notebook and synthetic CSVs to download.

Pick one and I will create it immediately.

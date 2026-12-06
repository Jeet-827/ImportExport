# Trade Bot

A basic import-export chat API. It answers general trade questions using an
open-weight model hosted on Hugging Face.

> This is general guidance only. It does not search government sources yet,
> so do not treat its answers as current legal or customs advice.

## Requirements

- Node.js 18 or newer
- A Hugging Face token

## Setup

```bash
npm install
cp .env.example .env
```

Edit `.env` and set your values.

### OpenRouter (Free models)

Get a free API key from https://openrouter.ai/keys and set:

```env
AI_PROVIDER=openrouter
OPENROUTER_API_KEY=sk-or-v1-your_key_here
OPENROUTER_MODEL=openrouter/free
```

### Hugging Face

```env
AI_PROVIDER=hf
HF_TOKEN=hf_your_token_here
HF_MODEL=Qwen/Qwen3.5-9B
```

Check that the model supports chat completion on the provider you use.

## Run

```bash
npm start
```

For auto-restart while developing:

```bash
npm run dev
```

## API

### Health check

```bash
curl http://localhost:3000/api/health
```

### Trade lookup (country & port corridor)

```bash
curl -X POST http://localhost:3000/api/trade-intel \
  -H "Content-Type: application/json" \
  -d '{"originCountry":"India","originRegion":"Gujarat","originPort":"Mundra","destCountry":"Canada","destRegion":"Ontario","destPort":"Toronto","category":"Dry Fruits & Nuts","product":"Cashew Nuts"}'
```

### India state-wise top imports

```bash
curl -X POST http://localhost:3000/api/india-imports \
  -H "Content-Type: application/json" \
  -d '{"state":"Gujarat"}'
```

### Ask a question

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"question":"What documents does a company usually need to import goods into India?"}'
```

Response:

```json
{ "answer": "..." }
```

Errors return a JSON body with an `error` field.

## Project structure

```
trade-bot/
├── ai.js          # LLM calls (OpenRouter / Hugging Face)
├── server.js      # Express API & static frontend
├── public/        # Frontend (Home, Trade Lookup, India Imports, Trade Bot, Quote)
├── package.json
├── .env.example   # Config template (copy to .env)
├── .gitignore
└── README.md
```

## Security notes

- Keep `HF_TOKEN` on the server only. Never expose it to the browser.
- `.env` is ignored by git. Do not commit real tokens.
- Questions are limited to 2000 characters.

## Next steps

- Add government source search (DGFT, ICEGATE, CBIC)
- Add document storage
- Add a customs calculator

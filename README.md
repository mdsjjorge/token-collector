# Token Collector

This project is a TypeScript + Express API skeleton that simulates an LLM call and token billing for a client.

## What It Does

- Exposes an HTTP endpoint in a controller layer.
- Simulates communication with an LLM (mocked, no real integration).
- Calculates token usage and token charging through service and repository layers.
- Prints to terminal:
  - Total LLM tokens used
  - Total tokens charged
  - Charged amount in USD

## Architecture

- `src/controller`: Handles HTTP requests/responses.
- `src/service`: Business logic for LLM simulation and token billing.
- `src/repository`: Mocked data access for pricing and billing persistence.
- `src/routes`: Endpoint registration.

## Requirements

- Node.js 18+
- npm

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run in development mode:

```bash
npm run dev
```

The server starts at `http://localhost:3000`.

## API

### `POST /api/llm/complete`

Request body:

```json
{
  "clientId": "client-123",
  "prompt": "Explain token billing in simple words"
}
```

Example response:

```json
{
  "message": "LLM completion simulated successfully",
  "data": {
    "answer": "Mocked LLM answer: ...",
    "promptTokens": 6,
    "completionTokens": 8,
    "totalTokensUsed": 14,
    "totalTokensCharged": 16,
    "chargedAmount": 0.022
  }
}
```

## Build and Run Production

```bash
npm run build
npm start
```

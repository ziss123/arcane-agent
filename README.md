# Arcane Agent Stack 🤖

AI Agent infrastructure built on Circle Agent Stack — Agent Wallets, Nanopayments, and Agent Marketplace.

## Setup

```bash
npm install
cp .env.example .env
# Isi .env dengan CIRCLE_API_KEY dan CIRCLE_ENTITY_SECRET
```

## Buat Agent Wallet

```bash
npm run agent:wallet
# Copy AGENT_WALLET_ID dan AGENT_WALLET_ADDRESS ke .env
```

## Jalankan Server

```bash
npm run dev
```

## Test Nanopayment

```bash
npm run agent:pay
```

## Discover Services

```bash
npm run agent:marketplace
```

## Endpoints

| Method | URL | Deskripsi |
|--------|-----|-----------|
| GET | `/` | Health check |
| GET | `/agent/wallets` | List agent wallets |
| GET | `/agent/balance/:walletId` | Cek balance |
| POST | `/agent/pay` | Buat nanopayment |
| GET | `/agent/marketplace` | Browse services |
| GET | `/agent/service/data` | Demo seller endpoint (x402) |

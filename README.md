# 🌌 OrionPay Frontend

**Stellar-Powered AI Multi-Chain Payment Dashboard**

## Overview

OrionPay is a comprehensive payment platform built on the Stellar network, featuring AI-powered tools for modern crypto payments. Our platform leverages Stellar's fast, low-cost transactions to deliver a seamless payment experience.

- **Native Stellar Integration**: Complete wallet functionality for creating accounts, checking balances, and sending XLM payments
- Multi-chain support beyond Stellar (Ethereum, Polygon, Solana)
- Bulk payments & payroll automation
- AI fraud detection & risk scoring
- Voice-initiated transactions
- Modular marketplace for extended features

---

## Features

### 💸 Payments
- Send payments
- Payment links
- Transaction history
- Wallet management

### 📦 Bulk Payments
- CSV uploads
- Payroll payouts
- Batch payments

### 🎙️ Voice Commands
- Voice‑initiated payments
- Natural language transactions
- AI intent detection

Example:
"Send 50 USDC to John"

### 🤖 AI Features
- Fraud detection
- Risk scoring
- Price analysis
- Smart routing

### ⭐ Stellar Network Features
- **Complete Wallet Integration**: Create Stellar accounts, fund testnet accounts, and manage balances
- **Native XLM Payments**: Send and receive XLM with Stellar's ultra-fast transaction finality
- **Transaction History**: Real-time transaction tracking with Horizon API integration
- **Testnet Ready**: Full testnet support for development and testing
- Built on Stellar's low-fee, high-throughput network

### 🔗 Additional Multi-Chain Support
- Ethereum
- Polygon
- Solana

### 🧩 Module Marketplace
- Escrow
- Payroll
- Subscriptions
- Split payments

---

## Tech Stack

- Next.js
- TypeScript
- Tailwind
- React Query

---

## Project Structure

orionpay-frontend/

app/
components/
lib/
hooks/
styles/

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

## Stellar Integration Features

Our Stellar implementation includes:
- Account creation using Stellar SDK
- Testnet funding via Friendbot
- Real-time balance tracking
- XLM payment processing
- Transaction history retrieval
- Secure key management

All Stellar operations connect to the Stellar testnet for safe development and demonstration.

Automatic Friendbot funding is **opt-in**, and only runs when `NEXT_PUBLIC_STELLAR_NETWORK=testnet` is explicitly configured. For example:

```bash
NEXT_PUBLIC_STELLAR_NETWORK=testnet npm run dev
```

If the variable is absent or specifies a different network, new accounts are not sent to Friendbot. This toggle does **not** change the configured Stellar network passphrase or Horizon endpoint; this demo still uses testnet for transactions. Do not treat it as mainnet support. Visit our [Stellar documentation](https://developers.stellar.org/) to learn more about the Stellar network.

---

## License

MIT
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { getAgentBalance, listAgentWallets } from "./services/agentWallet.js";
import { discoverServices, makeNanopayment } from "./services/nanopayment.js";
import { createSellerEndpoint } from "./services/marketplace.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ status: "Arcane Agent Stack running ✅", version: "1.0.0" });
});

// ── Agent Wallet routes ──────────────────────────────────────
app.get("/agent/wallets", async (req, res) => {
  try {
    const wallets = await listAgentWallets();
    res.json({ success: true, wallets });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/agent/balance/:walletId", async (req, res) => {
  try {
    const balance = await getAgentBalance(req.params.walletId);
    res.json({ success: true, balance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Nanopayment routes ───────────────────────────────────────
app.post("/agent/pay", async (req, res) => {
  try {
    const { sellerAddress, amount, serviceUrl } = req.body;
    const agentWalletAddress = process.env.AGENT_WALLET_ADDRESS;
    const result = await makeNanopayment({ sellerAddress, amount, serviceUrl, agentWalletAddress });
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Marketplace routes ───────────────────────────────────────
app.get("/agent/marketplace", async (req, res) => {
  try {
    const { q } = req.query;
    const services = await discoverServices(q || "data");
    res.json({ success: true, services });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Seller endpoint (x402 demo) ──────────────────────────────
createSellerEndpoint(app, {
  price: "0.001",
  sellerAddress: process.env.SELLER_WALLET_ADDRESS || "0x0000",
});

app.listen(PORT, () => {
  console.log(`\n🤖 Arcane Agent Stack running on port ${PORT}`);
  console.log(`   Health  : http://localhost:${PORT}/`);
  console.log(`   Wallets : http://localhost:${PORT}/agent/wallets`);
  console.log(`   Market  : http://localhost:${PORT}/agent/marketplace`);
  console.log(`   Seller  : http://localhost:${PORT}/agent/service/data\n`);
});
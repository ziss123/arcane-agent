process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
import { initiateDeveloperControlledWalletsClient } from "@circle-fin/developer-controlled-wallets";
import dotenv from "dotenv";
dotenv.config();

const client = initiateDeveloperControlledWalletsClient({
  apiKey: process.env.CIRCLE_API_KEY,
  entitySecret: process.env.CIRCLE_ENTITY_SECRET,
});

function generateUUID() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
}

export async function createAgentWallet(name = "Arcane Agent") {
  const sets = await client.listWalletSets();
  const walletSetId = sets.data.walletSets[0].id;
  const res = await client.createWallets({
    walletSetId,
    blockchains: ["ARC-TESTNET"],
    count: 1,
    accountType: "EOA",
    metadata: [{ name, refId: "arcane-agent" }],
  });
  return res.data.wallets[0];
}

export async function getAgentBalance(walletId) {
  const res = await client.getWalletTokenBalance({ id: walletId });
  return res.data.tokenBalances;
}

export async function agentTransfer({ fromWalletId, toAddress, amount, tokenSymbol = "USDC" }) {
  const balRes = await client.getWalletTokenBalance({ id: fromWalletId });
  const token = balRes.data.tokenBalances.find((b) => b.token.symbol === tokenSymbol);
  if (!token) throw new Error(`Token ${tokenSymbol} tidak ditemukan`);
  const res = await client.createTransaction({
    idempotencyKey: generateUUID(),
    walletId: fromWalletId,
    destinationAddress: toAddress,
    amounts: [amount.toString()],
    tokenId: token.token.id,
    fee: { type: "level", config: { feeLevel: "MEDIUM" } },
  });
  return res.data;
}

export async function listAgentWallets() {
  const res = await client.listWallets();
  return res.data.wallets.filter((w) => w.blockchain === "ARC-TESTNET");
}
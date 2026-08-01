import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const GATEWAY_URL = process.env.GATEWAY_URL || "https://gateway.circle.com";

// Buat nanopayment ke x402 service
export async function makeNanopayment({ sellerAddress, amount, serviceUrl, agentWalletAddress }) {
  try {
    console.log(`\n💸 Making nanopayment...`);
    console.log(`   From    : ${agentWalletAddress}`);
    console.log(`   To      : ${sellerAddress}`);
    console.log(`   Amount  : $${amount} USDC`);
    console.log(`   Service : ${serviceUrl}`);

    // Step 1 — Request service (expect 402)
    let serviceRes;
    try {
      serviceRes = await axios.get(serviceUrl);
      return { success: true, data: serviceRes.data };
    } catch (err) {
      if (err.response?.status !== 402) throw err;
      console.log(`   ✅ Got 402 Payment Required — proceeding with payment`);
    }

    // Step 2 — Pay via Gateway
    const payRes = await axios.post(`${GATEWAY_URL}/v1/payments`, {
      from: agentWalletAddress,
      to: sellerAddress,
      amount: amount.toString(),
      currency: "USDC",
      network: "ARC-TESTNET",
      memo: `Payment for ${serviceUrl}`,
    }, {
      headers: {
        Authorization: `Bearer ${process.env.CIRCLE_API_KEY}`,
        "Content-Type": "application/json",
      },
    });

    console.log(`   ✅ Payment sent! TX: ${payRes.data?.txHash || "pending"}`);

    // Step 3 — Retry service with payment proof
    const retryRes = await axios.get(serviceUrl, {
      headers: { "X-Payment-Proof": payRes.data?.txHash || "" },
    });

    return { success: true, data: retryRes.data, payment: payRes.data };
  } catch (err) {
    console.error("Nanopayment error:", err.response?.data || err.message);
    throw err;
  }
}

// Discover services dari Agent Marketplace
export async function discoverServices(query = "data") {
  try {
    const res = await axios.get(`https://agents.circle.com/api/services`, {
      params: { q: query, network: "ARC-TESTNET" },
      headers: { Authorization: `Bearer ${process.env.CIRCLE_API_KEY}` },
    });
    return res.data.services || [];
  } catch (err) {
    console.log("Marketplace not reachable, returning mock data");
    return [
      { name: "Price Feed", url: "https://api.example.com/price", price: "0.001", seller: "0x123..." },
      { name: "AI Research", url: "https://api.example.com/research", price: "0.01", seller: "0x456..." },
    ];
  }
}

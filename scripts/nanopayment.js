import { makeNanopayment } from "../src/services/nanopayment.js";
import dotenv from "dotenv";
dotenv.config();

async function main() {
  console.log("\n💸 Testing Nanopayment...");
  try {
    const result = await makeNanopayment({
      sellerAddress: process.env.SELLER_WALLET_ADDRESS,
      amount: "0.001",
      serviceUrl: `http://localhost:3002/agent/service/data`,
      agentWalletAddress: process.env.AGENT_WALLET_ADDRESS,
    });
    console.log("\n✅ Nanopayment Success!");
    console.dir(result, { depth: null, colors: true });
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
}

main();

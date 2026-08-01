import { discoverServices } from "../src/services/nanopayment.js";
import dotenv from "dotenv";
dotenv.config();

async function main() {
  console.log("\n🔍 Discovering services from Agent Marketplace...");
  try {
    const services = await discoverServices("data");
    console.log(`\n✅ Found ${services.length} services:\n`);
    services.forEach((s, i) => {
      console.log(`${i + 1}. ${s.name}`);
      console.log(`   URL    : ${s.url}`);
      console.log(`   Price  : $${s.price} USDC`);
      console.log(`   Seller : ${s.seller}\n`);
    });
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
}

main();

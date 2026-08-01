import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

// Browse Agent Marketplace
export async function browseMarketplace() {
  try {
    const res = await axios.get("https://agents.circle.com/api/services", {
      headers: { Authorization: `Bearer ${process.env.CIRCLE_API_KEY}` },
    });
    return res.data;
  } catch {
    return { services: [] };
  }
}

// Simulasi seller endpoint (x402)
export function createSellerEndpoint(app, { price = "0.001", sellerAddress }) {
  app.get("/agent/service/data", (req, res) => {
    const paymentProof = req.headers["x-payment-proof"];
    if (!paymentProof) {
      return res.status(402).json({
        error: "Payment Required",
        price,
        currency: "USDC",
        seller: sellerAddress,
        instructions: "Pay via Circle Gateway then retry with X-Payment-Proof header",
      });
    }
    res.json({
      success: true,
      data: { message: "Premium data delivered!", timestamp: new Date().toISOString() },
      paymentReceived: price + " USDC",
    });
  });
}

const express = require("express");
const cors = require("cors");
const axios = require("axios");

require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json());

const EMAIL = "varnika2477.be23@chitkara.edu.in";

app.get("/health", (req, res) => {
  return res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
});

app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    if (!body || typeof body !== "object") {
      return res.status(400).json({
        is_success: false,
        official_email: EMAIL
      });
    }

    if ("fibonacci" in body) {
      const n = body.fibonacci;
      if (!Number.isInteger(n) || n < 0) {
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL
        });
      }

      let fib = [];
      let a = 0, b = 1;
      for (let i = 0; i < n; i++) {
        fib.push(a);
        [a, b] = [b, a + b];
      }

      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: fib
      });
    }

    if ("prime" in body) {
      if (!Array.isArray(body.prime)) {
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL
        });
      }

      const isPrime = (num) => {
        if (num < 2) return false;
        for (let i = 2; i * i <= num; i++) {
          if (num % i === 0) return false;
        }
        return true;
      };

      const result = body.prime.filter(
        n => Number.isInteger(n) && isPrime(n)
      );

      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: result
      });
    }

    if ("lcm" in body) {
      if (!Array.isArray(body.lcm) || body.lcm.length === 0) {
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL
        });
      }

      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
      const result = body.lcm.reduce((a, b) => lcm(a, b));

      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: result
      });
    }

    if ("hcf" in body) {
      if (!Array.isArray(body.hcf) || body.hcf.length === 0) {
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL
        });
      }

      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      const result = body.hcf.reduce((a, b) => gcd(a, b));

      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: result
      });
    }

    if ("AI" in body) {
      if (typeof body.AI !== "string" || body.AI.trim() === "") {
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL
        });
      }

      try {
        const response = await axios.post(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
          {
            contents: [
              {
                parts: [{ text: body.AI }]
              }
            ]
          },
          {
            headers: { "Content-Type": "application/json" }
          }
        );

const rawText = response.data.candidates?.[0]?.content?.parts?.[0]?.text || "";
const cleanText = rawText.replace(/\*\*/g, "").trim();
const words = cleanText.split(/\s+/);
const answer = words[words.length - 1].replace(/[^\w]/g, "");

return res.status(200).json({
  is_success: true,
  official_email: EMAIL,
  data: answer
});

      } catch (err) {
        console.error("Gemini API error:", err.response?.data || err.message);
        return res.status(500).json({
          is_success: false,
          official_email: EMAIL
        });
      }
    }

    return res.status(400).json({
      is_success: false,
      official_email: EMAIL
    });

  } catch (err) {
    console.error("Server error:", err.message);
    return res.status(500).json({
      is_success: false,
      official_email: EMAIL
    });
  }
});

module.exports = app;

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

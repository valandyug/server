import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

// ⭐ YOUR OPENAI KEY HERE
const client = new OpenAI({
  apiKey: "", // <-- paste your real key
});

// ⭐ MAIN ROUTE
app.post("/sora", async (req, res) => {
  try {
    const userText = req.body.message;

    // ⭐ NEW GPT-4.1 MINI FORMAT
    const completion = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content:
            "You are SORA, a warm, calm emotional support companion for overthinkers. Be soft, slow, grounding, and human-like. No medical advice."
        },
        {
          role: "user",
          content: userText
        }
      ]
    });

    // ⭐ NEW RESPONSE FORMAT
    const reply = completion.choices[0].message.content;

    res.json({ reply });

  } catch (err) {
    console.error("SORA ERROR:", err);
    res.json({ reply: "SORA brain error… try again in a moment." });
  }
});

// ⭐ START SERVER
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`SORA backend running on http://localhost:${PORT}`);
});


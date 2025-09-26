import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 4000;
app.use(cors()); // Allow all origins (for learning/demo purposes)

// Fallback local quotes
const fallbackQuotes = [
  "Keep pushing forward.",
  "Stay positive, work hard, make it happen.",
  "Success is the sum of small efforts repeated daily.",
];

// Logging middleware
app.use((req, res, next) => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.path}`);
  next();
});

// Route to get a motivation quote
app.get("/quote", async (req, res) => {
  try {
    // Fetch from ZenQuotes API
    const response = await axios.get("https://zenquotes.io/api/random");
    // ZenQuotes returns an array with one object
    const quoteObj = response.data[0];
    res.json({ quote: quoteObj.q, author: quoteObj.a });
  } catch (error) {
    console.error("Error fetching from ZenQuotes:", error.message);
    const randomQuote = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
    res.json({ quote: randomQuote, author: "Local Fallback" });
  }
});

// health route for load balancer
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

app.listen(PORT, () => {
  console.log(`Motivation API running on port ${PORT}`);
});
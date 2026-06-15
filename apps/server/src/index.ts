import express from "express";
import { connectDB } from "./lib/db.js";

const app = express();
const PORT = process.env.SERVER_PORT ?? 4000;

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

async function start() {
  try {
    await connectDB();
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection failed — running without DB:", (err as Error).message);
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start();

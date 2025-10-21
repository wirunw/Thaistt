// server.js - Minimal STT backend for file uploads
// Usage: node server.js
// Env: OPENAI_API_KEY=sk-xxx  MODEL=gpt-4o-mini-transcribe  PORT=8787
import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import OpenAI from "openai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const upload = multer({ dest: path.join(__dirname, "uploads") });

const PORT = process.env.PORT || 8787;
const MODEL = process.env.MODEL || "gpt-4o-mini-transcribe";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.use(express.static(__dirname)); // serve index.html and static files

app.post("/stt", upload.single("file"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "missing file" });
  const filePath = req.file.path;
  const language = req.body.language || "th";

  try {
    // Transcribe with OpenAI Speech-to-Text API
    const transcript = await openai.audio.transcriptions.create({
      file: fs.createReadStream(filePath),
      model: MODEL,    // "gpt-4o-transcribe" | "gpt-4o-mini-transcribe" | "whisper-1"
      language,        // language hint
    });

    const text = transcript.text || (transcript?.results?.[0]?.alternatives?.[0]?.text ?? "");
    res.json({ model: MODEL, text });
  } catch (err) {
    console.error("Transcription error:", err);
    res.status(500).json({ error: "transcription_failed", message: String(err) });
  } finally {
    fs.unlink(filePath, () => {}); // cleanup temp
  }
});

app.listen(PORT, () => {
  console.log(`STT server listening on http://localhost:${PORT}`);
  console.log(`Open http://localhost:${PORT}/index.html`);
});

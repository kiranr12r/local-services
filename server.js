import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import Worker from "./models/Worker.js";

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/localservices", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

app.get("/api/workers", async (req, res) => {
  try {
    const workers = await Worker.find();
    res.json(workers);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch workers" });
  }
});

app.post("/api/workers", async (req, res) => {
  try {
    const { name, service, phone } = req.body;
    const newWorker = new Worker({ name, service, phone });
    await newWorker.save();
    res.status(201).json(newWorker);
  } catch (err) {
    res.status(500).json({ error: "Failed to add worker" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

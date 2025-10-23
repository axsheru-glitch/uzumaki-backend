const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 🔹 Replace the following with your MongoDB connection URL
mongoose.connect("YOUR_MONGO_URL_HERE")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("DB Error:", err));

// 🔹 Example endpoint
app.get("/", (req, res) => {
  res.send("Backend working ✅");
});

// 🔹 Example API for game data
app.post("/save", async (req, res) => {
  res.json({ status: "ok", data: req.body });
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

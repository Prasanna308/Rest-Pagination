const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const studentRoutes = require("./routes/studentsRoutes");

const app = express();
app.use(bodyParser.json());

mongoose.connect("mongodb+srv://tejabali2022:teja%40123@mini.bq3olq5.mongodb.net/test10")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

app.use("/", studentRoutes);

app.listen(3000, () => console.log("🚀 Server running at http://localhost:3000"));

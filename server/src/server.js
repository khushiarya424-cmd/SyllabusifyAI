require("dotenv").config();
const express = require("express");
const cors = require("cors");

// Import routes
const notesRoutes = require("./routes/notesRoutes");
const quizRoutes =
  require("./routes/quizRoutes");

const flashcardRoutes =
  require("./routes/flashcardRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// Register routes
app.use("/api", notesRoutes);

app.use("/api", quizRoutes);

app.use("/api", flashcardRoutes);

app.get("/test", (req, res) => {
  console.log("TEST ROUTE HIT");
  res.send("TEST WORKING");
});

app.get("/", (req, res) => {
  res.send("KHUSHI TEST 123");
});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});
const express = require("express");
const cors = require("cors");

const routes = require("./routes");

const app = express();

// Middlewares
// app.use(cors());
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend URL
    credentials: true,              // allow cookies
  })
);
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.json({ message: "Server is running 🚀" });
});

// Use Routes
app.use("/api", routes);

module.exports = app;
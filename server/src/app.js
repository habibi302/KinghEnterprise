const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const apiRouter = require("./routes/api");
const { clientOrigin, uploadsDir, uploadsRoute } = require("./config/env");

const app = express();

app.use(
  cors({
    origin: clientOrigin,
    credentials: true
  })
);
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(uploadsRoute, express.static(uploadsDir));

app.get("/", (req, res) => {
  res.json({
    name: "Kingh Enterprise API",
    status: "running"
  });
});

app.use("/api", apiRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({
    message: error.message || "Unexpected server error."
  });
});

module.exports = app;


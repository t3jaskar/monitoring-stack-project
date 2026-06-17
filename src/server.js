const express = require("express");
const client = require("prom-client");

const app = express();
const PORT = 3000;

// Collect default Node.js metrics
client.collectDefaultMetrics();

// Home route
app.get("/", (req, res) => {
  res.send("Monitoring App Running");
});

// Metrics route for Prometheus
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
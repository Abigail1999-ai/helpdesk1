import express from "express";

const app = express();
const port = 3000;

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Hello from the server!" });
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
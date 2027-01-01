import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = Number(process.env.PORT || 3000);
const currentDir = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(currentDir, "dist");

app.disable("x-powered-by");
app.use(express.static(distDir, { index: false, maxAge: "1h" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "ratul-portfolio" });
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(distDir, "index.html"));
});

app.listen(port, () => {
  console.log(`Ratul portfolio static server listening on port ${port}`);
});

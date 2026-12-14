import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const files = new Map([
  ["/", ["index.html", "text/html"]],
  ["/styles.css", ["styles.css", "text/css"]],
  ["/app.js", ["app.js", "text/javascript"]],
  ["/catalog.js", ["catalog.js", "text/javascript"]],
]);

const host = process.env.BITEAI_PREVIEW_HOST || "127.0.0.1";
const port = Number(process.env.BITEAI_PREVIEW_PORT || 4173);

createServer(async (request, response) => {
  const path = request.url.split("?")[0];
  const asset = files.get(path);
  if (!asset || !["GET", "HEAD"].includes(request.method)) {
    response.writeHead(404).end();
    return;
  }
  const [file, type] = asset;
  try {
    const content = await readFile(new URL(file, import.meta.url));
    response.writeHead(200, {
      "content-type": type + "; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    });
    response.end(request.method === "HEAD" ? undefined : content);
  } catch {
    response.writeHead(500).end();
  }
}).listen(port, host, () => {
  console.log("BiteAI test preview · http://" + host + ":" + port);
});

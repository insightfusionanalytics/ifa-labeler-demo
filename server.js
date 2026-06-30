// Minimal zero-dependency static file server for the IFA Labeler prototype.
// Serves the current directory so index.html can be opened over HTTP.
// Usage: node server.js [port]   (defaults to PORT env or 8000)
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.argv[2] || process.env.PORT || 8000);
const ROOT = __dirname;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
};

const server = http.createServer((req, res) => {
  // Strip query string and decode, then resolve safely under ROOT.
  const urlPath = decodeURIComponent(req.url.split("?")[0]);

  // No favicon shipped; answer cleanly instead of a noisy 404 in the console.
  if (urlPath === "/favicon.ico") {
    res.writeHead(204).end();
    return;
  }

  let filePath = path.join(ROOT, urlPath === "/" ? "/index.html" : urlPath);

  // Prevent path traversal outside ROOT.
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403).end("Forbidden");
    return;
  }

  fs.stat(filePath, (err, stat) => {
    if (err || stat.isDirectory()) {
      res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
      return;
    }
    const type = TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": type });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`IFA Labeler prototype running at http://localhost:${PORT}`);
});

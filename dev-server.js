const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const HOST = "127.0.0.1";
const START_PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".pdf": "application/pdf",
    ".txt": "text/plain; charset=utf-8",
    ".ico": "image/x-icon"
};

function sendFile(res, filePath, statusCode = 200) {
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
            res.end("Internal Server Error");
            return;
        }
        res.writeHead(statusCode, { "Content-Type": contentType });
        res.end(data);
    });
}

function createAppServer() {
    return http.createServer((req, res) => {
        const reqPath = decodeURIComponent((req.url || "/").split("?")[0]);
        const target = reqPath === "/" ? "/personal_portfolio.html" : reqPath;
        const safePath = path.normalize(target).replace(/^(\.\.[/\\])+/, "");
        const fullPath = path.join(ROOT, safePath);

        if (!fullPath.startsWith(ROOT)) {
            res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
            res.end("Forbidden");
            return;
        }

        fs.stat(fullPath, (err, stat) => {
            if (!err && stat.isFile()) {
                sendFile(res, fullPath, 200);
                return;
            }
            const fallback404 = path.join(ROOT, "404.html");
            if (fs.existsSync(fallback404)) {
                sendFile(res, fallback404, 404);
            } else {
                res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
                res.end("Not Found");
            }
        });
    });
}

function listenWithFallback(port) {
    const server = createAppServer();
    server.once("error", (err) => {
        if (err.code === "EADDRINUSE") {
            listenWithFallback(port + 1);
            return;
        }
        console.error(err);
        process.exit(1);
    });
    server.listen(port, HOST, () => {
        console.log(`Portfolio server running at http://${HOST}:${port}/`);
        console.log(`  - Portfolio:    http://${HOST}:${port}/personal_portfolio.html`);
        console.log(`  - Slow Runner:  http://${HOST}:${port}/slow-network.html`);
    });
}

listenWithFallback(START_PORT);

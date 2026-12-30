const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const invitationsFile = path.join(__dirname, "invitations.txt");

const mimeTypes = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".mp4": "video/mp4",
    ".ico": "image/x-icon"
};

const server = http.createServer((req, res) => {
    if (req.method === "POST" && req.url === "/api/invitations") {
        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            const data = new URLSearchParams(body);

            const name = data.get("name") || "";
            const phone = data.get("phone") || "";
            const guests = data.get("guests") || "";
            const region = data.get("region") || "";

            if (!name.trim() || !phone.trim() || !guests || !region) {
                res.writeHead(400, {
                    "Content-Type": "text/plain; charset=utf-8"
                });
                res.end("Barcha maydonlarni to‘ldiring.");
                return;
            }

            const record =
                "Ism: " + name + "\n" +
                "Telefon: " + phone + "\n" +
                "Mehmonlar: " + guests + "\n" +
                "Hudud: " + region + "\n" +
                "Sana: " + new Date().toLocaleString("uz-UZ") + "\n" +
                "------------------------------\n";

            fs.appendFile(invitationsFile, record, "utf8", error => {
                if (error) {
                    res.writeHead(500, {
                        "Content-Type": "text/plain; charset=utf-8"
                    });
                    res.end("Ma'lumotni saqlashda xatolik.");
                    return;
                }

                res.writeHead(200, {
                    "Content-Type": "text/plain; charset=utf-8"
                });
                res.end("Taklifnoma saqlandi!");
            });
        });

        return;
    }

    if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405);
        res.end("Method not allowed");
        return;
    }

    let requestedPath = decodeURIComponent(req.url.split("?")[0]);

    if (requestedPath === "/") {
        requestedPath = "/index.html";
    }

    const filePath = path.resolve(__dirname, "." + requestedPath);

    if (!filePath.startsWith(__dirname + path.sep) &&
        filePath !== path.join(__dirname, "index.html")) {
        res.writeHead(403);
        res.end("Forbidden");
        return;
    }

    fs.readFile(filePath, (error, content) => {
        if (error) {
            res.writeHead(404, {
                "Content-Type": "text/plain; charset=utf-8"
            });
            res.end("Fayl topilmadi.");
            return;
        }

        const contentType = mimeTypes[path.extname(filePath)] ||
            "application/octet-stream";

        res.writeHead(200, {
            "Content-Type": contentType
        });

        if (req.method === "HEAD") {
            res.end();
        } else {
            res.end(content);
        }
    });
});

server.listen(PORT, () => {
    console.log("Server ishga tushdi!");
    console.log("Sayt: http://localhost:" + PORT);
});
const http = require("http");
const fs = require("fs");
http
  .createServer((req, resp) => {
    fs.readFile("html/form1.html", "utf-8", (error, data) => {
      if (error) {
        resp.writeHead(500, { "Content-Type": "text/plain" });
        resp.write("Internal Server Error");
        return;
      }
      resp.writeHead(200, { "Content-Type": "text/html" });
      if (req.url == "/") {
        resp.write(data);
      } else if (req.url == "/submit") {
        resp.write(`
            <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Success</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 min-h-screen flex items-center justify-center">
  <h1 class="text-4xl font-bold text-green-700 animate-pulse">
    ✅ Data Submitted Successfully
  </h1>
</body>
</html>

            `);
      }
      resp.end();
    });
  })
  .listen(1000);

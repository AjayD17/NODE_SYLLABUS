const http = require('http');

const server = http.createServer((req, res) => {

    if (req.method === "POST") {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            console.log("Request URL:", req.url);  
            console.log("Request Method:", req.method);
            console.log("Request Headers:", req.headers);
            console.log("Request Body:", body);
            res.end("POST received");
        });

    } else {
        res.end("GET received");
    }
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000/");
});

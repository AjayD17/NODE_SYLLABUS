import http from 'http';

// Local variables
let username = "Ajay";
let count = 0;

// Create HTTP server
const server = http.createServer((req, res) => {

    // Browser (Client)
    //    ↓ sends HTTP request (req)
    // Node (HTTP module)
    //    ↓
    // Express (Middleware layer)
    //    ↓ handle route, logic, response
    // Browser (Client)
    //    ↑ receives response (res)

    // Set content type as HTML
    res.writeHead(200, {"Content-Type": "text/html"});

    // Send HTML content
    res.write(`<h1>Hello, ${username}</h1>`);

    // Display current count
    res.write(`<p>Counter: ${count}</p>`);

    res.end(); // end response
});

// Update count every second (backend only)
setInterval(() => {
    count++;
    console.log("Backend Count:", count); // Terminal log
}, 1000);

// Listen on port 3000
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

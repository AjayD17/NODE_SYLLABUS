const express = require("express");        // Import Express framework
const app = express();                     // Create Express application

// JSON middleware
app.use(express.json());                   // Parse incoming JSON requests

// Dummy users (acts like a database)
const users = [
  { id: 1, name: "Ajay", age: 22 },         // User object 1
  { id: 2, name: "Thowfeek", age: 23 }      // User object 2
];

// Logger Middleware (for terminal output)
app.use((req, res, next) => {
  console.log("Request received");          // Log when request comes
  console.log("Method:", req.method);       // GET / POST / PUT / DELETE
  console.log("URL:", req.url);             // Requested URL
  console.log("---------------------");
  next();                                   // Move to next middleware/route
});

// Get User By ID Middleware
function getUserById(req, res, next) {
  const id = Number(req.params.id);         // Convert URL param to number
  console.log("Requested User ID:", id);    // Log ID in terminal

  if (isNaN(id)) {                          // Validate ID
    console.log("Invalid ID");
    return res.status(400).json({
      message: "Invalid user ID"
    });
  }

  const user = users.find(u => u.id === id); // Find user in array

  if (!user) {                              // If user not found
    console.log("User not found");
    return res.status(404).json({
      message: "User not found"
    });
  }

  console.log("User found:", user);         // Log found user
  req.user = user;                          // Attach user to request
  next();                                   // Go to route handler
}

// Home route
app.get("/", (req, res) => {
  console.log("Home route hit");             // Terminal log
  res.send("Server running");               // Browser response
});

// Get user by ID route
app.get("/users/:id", getUserById, (req, res) => {
  console.log("Sending response to client");
  res.status(200).json({
    message: "User found",
    data: req.user                          // Data from middleware
  });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Browser:
//   Correct URL: http://localhost:3000/users/2
//   Correct URL: http://localhost:3000/users/1
//   Invalid URL: http://localhost:3000/users/99

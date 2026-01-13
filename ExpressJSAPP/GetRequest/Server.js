const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Temporary data 
let user = { name: "Ajay", age: 22 };

// Test GET root
app.get("/", (req, res) => {
  res.send("GET Server running 🚀");
});

// GET route (READ user)
app.get("/get-user", (req, res) => {
  console.log("GET /get-user called");

  res.json({
    message: "User fetched successfully ✅",
    user
  });
});

app.listen(3003, () => {
  console.log("GET server running on http://localhost:3003");
});


// Workflow:

// get-client.js
//       |
//       |  GET request
//       ↓
// Express Server (3003)
//       |
//       |  console.log("GET /get-user called")
//       ↓
// Response JSON (user data)

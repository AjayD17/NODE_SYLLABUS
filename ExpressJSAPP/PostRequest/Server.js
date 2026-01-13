const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Test GET
app.get("/", (req, res) => {
  res.send("Server running 🚀");
});

// POST route
app.post("/create-user", (req, res) => {
  console.log("POST /create-user called");
  console.log("Body:", req.body);

  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).json({
      message: "Name & Age required ❌"
    });
  }

  res.status(201).json({
    message: "User created ✅",
    user: { name, age }
  });
});

app.listen(3003, () => {
  console.log("Server running on http://localhost:3003");
});


// Workflow:

// client.js (JS code)s
//       |
//       |  POST (JSON)
//       ↓
// Express Server (3003)
//       |
//       |  console.log(req.body)
//       ↓
// Response JSON


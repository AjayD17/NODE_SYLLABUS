const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Temporary user data
let user = { name: "Ajay", age: 22 };

// Test GET
app.get("/", (req, res) => {
  res.send("PATCH Server running 🚀");
});

// PATCH route (PARTIAL UPDATE)
app.patch("/update-user", (req, res) => {
  console.log("PATCH /update-user called");
  console.log("Body:", req.body);

  if (!user) {
    return res.status(404).json({
      message: "User not found ❌"
    });
  }

  // Partial update
  user = { ...user, ...req.body };

  res.json({
    message: "User partially updated (PATCH) ✅",
    user
  });
});

app.listen(3003, () => {
  console.log("PATCH server running on http://localhost:3003");
});


// Workflow:

// client.js
//    |
//    | PATCH (JSON)
//    ↓
// Express Server (3003)
//    |
//    | console.log(req.body)
//    ↓
// Response JSON

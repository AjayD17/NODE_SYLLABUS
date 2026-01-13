const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Temporary user data
let user = { name: "Ajay", age: 22 };

// Test GET
app.get("/", (req, res) => {
  res.send("DELETE Server running 🚀");
});

// DELETE route
app.delete("/delete-user", (req, res) => {
  console.log("DELETE /delete-user called");

  if (!user) {
    return res.status(404).json({
      message: "No user to delete ❌"
    });
  }

  user = null;

  res.json({
    message: "User deleted ✅"
  });
});

app.listen(3003, () => {
  console.log("DELETE server running on http://localhost:3003");
});

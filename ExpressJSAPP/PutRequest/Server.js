const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Temporary user data
let user = { name: "Ajay", age: 22 };

// Test GET
app.get("/", (req, res) => {
  res.send("PUT Server running 🚀");
});

// PUT route (FULL UPDATE)
app.put("/update-user", (req, res) => {
  console.log("PUT /update-user called");
  console.log("Body:", req.body);

  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).json({
      message: "Name & Age required for PUT ❌"
    });
  }

  // FULL replace
  user = { name, age };

  res.json({
    message: "User fully updated (PUT) ✅",
    user
  });
});

app.listen(3003, () => {
  console.log("PUT server running on http://localhost:3003");
});

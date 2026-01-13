const express = require("express");
const app = express();
app.use(express.json());

let user = { name: "Ajay", age: 22 };

app.patch("/user", (req, res) => {
    user = { ...user, ...req.body }; // merge updates
    res.send(`User partially updated: ${JSON.stringify(user)}`);
});

app.listen(3002, () => {
    console.log("PATCH server running on http://localhost:3002");
});

const express = require("express");
const app = express();

let user = { name: "Ajay", age: 22 };

app.delete("/user", (req, res) => {
    user = {}; // delete user
    res.send("User deleted successfully");
});

app.listen(3003, () => {
    console.log("DELETE server running on http://localhost:3003");
});

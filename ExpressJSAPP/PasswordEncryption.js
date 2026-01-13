// Installation:
// npm install bcrypt

const bcrypt = require('bcrypt');

app.post('/register', async (req, res) => {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    res.send(`Hashed Password: ${hashedPassword}`);
});

// Verify password
app.post('/login', async (req, res) => {
    const isValid = await bcrypt.compare(req.body.password, hashedPassword);
    res.send(isValid ? "Login Success" : "Login Failed");
});

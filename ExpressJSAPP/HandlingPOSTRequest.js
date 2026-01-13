app.use(express.json()); // Middleware to parse JSON body

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    res.json({ message: `Welcome, ${username}` });
});

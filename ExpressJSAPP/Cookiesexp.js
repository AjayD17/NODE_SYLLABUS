// Installation:
// npm install cookie-parser

const cookieParser = require('cookie-parser');
app.use(cookieParser());

// Set cookie
app.get('/setcookie', (req, res) => {
    res.cookie('username', 'Ajay', { maxAge: 60000 });
    res.send("Cookie set!");
});

// Get cookie
app.get('/getcookie', (req, res) => {
    res.json(req.cookies);
});

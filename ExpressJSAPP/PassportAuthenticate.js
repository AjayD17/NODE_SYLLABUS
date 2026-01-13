// Installation:
// npm install passport passport-local express-session

const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;

passport.use(new LocalStrategy((username, password, done) => {
    if (username === 'Ajay' && password === '1234') return done(null, { username });
    return done(null, false);
}));

app.use(passport.initialize());
app.use(passport.session());

app.post('/login', passport.authenticate('local', { failureRedirect: '/fail' }), (req, res) => {
    res.send('Logged in!');
});



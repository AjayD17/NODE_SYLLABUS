// Installation:
// npm install mongoose

const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/mydb');

const UserSchema = new mongoose.Schema({ name: String, age: Number });
const User = mongoose.model('User', UserSchema);

// Create user
app.post('/users', async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.json(user);
});

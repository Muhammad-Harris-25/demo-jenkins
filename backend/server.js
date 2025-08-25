const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Mongo connection
mongoose.connect('mongodb://mongo:27017/namesdb', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const NameSchema = new mongoose.Schema({ name: String });
const Name = mongoose.model('Name', NameSchema);

// Routes
app.get('/names', async (req, res) => {
    const names = await Name.find();
    res.json(names);
});

app.post('/names', async (req, res) => {
    const { name } = req.body;
    const newName = new Name({ name });
    await newName.save();
    res.json(newName);
});

app.listen(5000, () => console.log("Backend running on port 5000"));

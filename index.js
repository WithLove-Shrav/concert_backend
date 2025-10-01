const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect('mongodb+srv://shravya:aaravdas@cluster0.blu9b3k.mongodb.net/concertDB?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  ssl: true
})
.then(() => console.log('MongoDB Atlas connected'))
.catch(err => console.error('MongoDB connection error:', err));

const concertSchema = new mongoose.Schema({
  name: String,
  date: String,
  venue: String,
  price: Number
});

const Concert = mongoose.model('Concert', concertSchema);

// CRUD routes
app.get('/api/concerts', async (req, res) => {
  const concerts = await Concert.find();
  res.json(concerts);
});

app.post('/api/concerts', async (req, res) => {
  const concert = new Concert(req.body);
  await concert.save();
  res.json(concert);
});

app.put('/api/concerts/:id', async (req, res) => {
  const concert = await Concert.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(concert);
});

app.delete('/api/concerts/:id', async (req, res) => {
  await Concert.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
// app.js (Express server)
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://localhost:27017/social_analytics', { useNewUrlParser: true, useUnifiedTopology: true })

const UserSchema = new mongoose.Schema({ username: String, password: String })
const MetricSchema = new mongoose.Schema({
  userId: String,
  platform: String,
  followers: Number,
  engagement: Number,
  updatedAt: Date
})
const User = mongoose.model('User', UserSchema)
const Metric = mongoose.model('Metric', MetricSchema)

app.post('/login', async (req, res) => {
  // JWT auth omitted for brevity
})

app.get('/api/metrics', async (req, res) => {
  const metrics = await Metric.find({})
  res.json(metrics)
})

app.listen(4000, () => console.log('API running on port 4000'))
// DO NOT use <div>...</div> here!
const express = require('express');

app.get('/', (req, res) => {
    res.send('Hello from backend!');
});
app.listen(4000, () => console.log('Server running on port 4000'));

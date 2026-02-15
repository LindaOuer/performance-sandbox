require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI).then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Schema for a large dataset
const ItemSchema = new mongoose.Schema({
    name: String,
    description: String,
    value: Number,
    createdAt: Date
});
// INTENTIONAL ERROR: No indexes defined for this schema!
const Item = mongoose.model('Item', ItemSchema);

// Seeding endpoint (for setup)
app.post('/api/seed', async (req, res) => {
    try {
        const count = await Item.countDocuments();
        if (count > 0) return res.json({ message: 'Database already seeded' });

        const items = [];
        for (let i = 0; i < 50000; i++) {
            items.push({
                name: `Item ${i}`,
                description: `This is a description for item ${i} with some random text to make it larger.`,
                value: Math.random() * 1000,
                createdAt: new Date()
            });
        }
        await Item.insertMany(items);
        res.json({ message: 'Database seeded with 50,000 items' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// INTENTIONAL SERVER BOTTLENECK: High TTFB due to unindexed query on large collection
app.get('/api/data', async (req, res) => {
    try {
        // Simulating a complex query without index
        // This will allow full collection scan
        const results = await Item.find({ value: { $gt: 500 } }).limit(100);
        
        // Also adding an artificial delay to simulate even worse server performance/network latency if DB is fast
        // setTimeout(() => res.json(results), 500); 
        // For now, let's rely on the DB scan, but if it's too fast locally, we might need to verify.
        
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// INTENTIONAL NODE.JS BOTTLENECK: Blocking the Event Loop
app.get('/api/heavy-calculation', (req, res) => {
    const start = Date.now();
    
    // Simulate heavy CPU task that blocks the main thread
    // This will freeze the server for other requests during this time
    while (Date.now() - start < 1000) {
        // Busy wait for 1 second
        Math.random(); 
    }
    
    res.json({ message: 'Heavy calculation done', timeTaken: Date.now() - start });
});

// Proxy to Python AI Service
app.post('/api/analyze', async (req, res) => {
    try {
        const response = await axios.post(`${AI_SERVICE_URL}/analyze`, req.body);
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

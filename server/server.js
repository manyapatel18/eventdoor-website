const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect DB
const db = process.env.MONGO_URI || "mongodb://localhost:27017/eventdoor";

mongoose.connect(db, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log('MongoDB Connected to local eventdoor database'))
    .catch(err => {
        console.error('Local MongoDB Connection Error:', err);
        console.log('If you do not have MongoDB running locally, please ensure it is installed or update this connection string to use Atlas.');
    });

// Use Routes
app.use('/api/vendors', require('./routes/vendors'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/events', require('./routes/events'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

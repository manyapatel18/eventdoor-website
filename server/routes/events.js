const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// Get all events for a user
router.get('/user/:userId', async (req, res) => {
    try {
        const events = await Event.find({ user: req.params.userId }).sort({ date: 1 });
        res.json(events);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create a new event
router.post('/', async (req, res) => {
    const event = new Event(req.body);
    try {
        const newEvent = await event.save();
        res.status(201).json(newEvent);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const Vendor = require('../models/Vendor');
const { auth, authorize } = require('../middleware/auth');

// @route   GET /api/vendors/me
// @desc    Get current vendor profile
// @access  Private
router.get('/me', auth, async (req, res) => {
    try {
        const vendor = await Vendor.findOne({ user: req.user.id });
        if (!vendor) {
            return res.status(404).json({ msg: 'No vendor profile found for this user' });
        }
        res.json(vendor);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/vendors
// @desc    Get all vendors
// @access  Public
router.get('/', async (req, res) => {
    try {
        const vendors = await Vendor.find().sort({ createdAt: -1 });
        res.json(vendors);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/vendors/:id
// @desc    Get vendor by ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const vendor = await Vendor.findByIdAndUpdate(
            req.params.id,
            { $inc: { profileViews: 1 } },
            { new: true }
        );
        if (!vendor) {
            return res.status(404).json({ msg: 'Vendor not found' });
        }
        res.json(vendor);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Vendor not found' });
        }
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/vendors
// @desc    Create or Update a vendor profile
// @access  Private (Vendor only)
router.post('/', auth, authorize('vendor'), async (req, res) => {
    const { name, type, city, experience, photo, description, priceLevel, events, capacity, gallery, email, phone, availability } = req.body;

    try {
        let vendor = await Vendor.findOne({ user: req.user.id });

        if (vendor) {
            // Update
            vendor = await Vendor.findOneAndUpdate(
                { user: req.user.id },
                { $set: { name, type, city, experience, photo, description, priceLevel, events, capacity, gallery, email, phone, availability } },
                { new: true }
            );
            return res.json(vendor);
        }

        // Create
        vendor = new Vendor({
            user: req.user.id,
            name,
            type,
            city,
            experience,
            photo,
            description,
            priceLevel,
            events,
            capacity,
            gallery,
            email,
            phone,
            availability
        });

        await vendor.save();
        res.json(vendor);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error: ' + err.message);
    }
});

// @route   PUT /api/vendors/:id/contact
// @desc    Increment contact clicks
// @access  Public
router.put('/:id/contact', async (req, res) => {
    try {
        const vendor = await Vendor.findByIdAndUpdate(
            req.params.id,
            { $inc: { contactClicks: 1 } },
            { new: true }
        );
        if (!vendor) return res.status(404).json({ msg: 'Vendor not found' });
        res.json({ msg: 'Interaction recorded' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;

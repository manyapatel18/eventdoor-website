const mongoose = require('mongoose');

const VendorSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    type: {
        type: String,
        required: true,
        enum: [
            "Banquet Halls",
            "Marriage Lawns",
            "Party Plots",
            "Hotels & Resorts",
            "Event Organisers",
            "Wedding Planners",
            "Birthday Party Organisers",
            "Corporate Event Organisers",
            "Exhibition Organisers",
            "Stage Show Organizers",
            "Caterers",
            "Wedding Photographers",
            "Candid Photographers",
            "Drone Photographers",
            "Photo Studios",
            "Videographers",
            "Decorators",
            "Mandap Decorators",
            "Stage Decorators",
            "Flower Decorators",
            "Balloon Decorators",
            "Lighting & Sound",
            "Audio Visual Equipment",
            "LED Wall Rental",
            "DJ's",
            "Wedding Bands",
            "Singers & Musicians",
            "Anchor / Emcee",
            "Choreographers",
            "Magicians",
            "Makeup Artists",
            "Hair Stylists",
            "Mehendi Artists",
            "Invitation Card Designers",
            "Printing Services",
            "Tent House",
            "Furniture Hire",
            "Generator Hire",
            "Valet Parking",
            "Security Services",
            "Car Rental Services",
            "Wedding Jewellery",
            "Bridal Wear",
            "Groom Wear",
            "Cake & Bakery",
            "Sweet Shops",
            "Gift Shops",
            "Fireworks Dealers",
            "Travel Agents",
            "Advertising Agencies"
        ]
    },
    city: {
        type: String,
        required: true
    },
    experience: {
        type: Number,
        required: true
    },
    rating: {
        type: Number,
        default: 4.5
    },
    reviews: {
        type: Number,
        default: 0
    },
    photo: {
        type: String,
        required: true,
        default: "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2070&auto=format&fit=crop"
    },
    description: {
        type: String,
        required: true
    },
    priceLevel: {
        type: String,
        enum: ['Economy', 'Standard', 'Premium', 'Luxury'],
        default: 'Standard'
    },
    events: {
        type: [String],
        default: ['Wedding', 'Corporate', 'Birthday']
    },
    capacity: {
        type: Number,
        default: 1000
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    availability: {
        type: String,
        default: 'Available for next 3 months'
    },
    gallery: {
        type: [String],
        default: []
    },
    profileViews: {
        type: Number,
        default: 0
    },
    contactClicks: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Vendor', VendorSchema);

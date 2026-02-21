const mongoose = require('mongoose');
const User = require('./models/User');
const Vendor = require('./models/Vendor');
const Event = require('./models/Event');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const db = process.env.MONGO_URI || "mongodb://localhost:27017/eventdoor";

const categories = [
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
];

const cities = ["Mumbai", "Delhi", "Bangalore", "Pune", "Hyderabad", "Vadodara", "Ahmedabad", "Surat", "Rajkot", "Chennai", "Kolkata", "Jaipur", "Lucknow", "Chandigarh"];

const seedDB = async () => {
    try {
        console.log("Connecting to database...");
        await mongoose.connect(db, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        console.log("Clearing existing data...");
        await User.deleteMany({});
        await Vendor.deleteMany({});
        await Event.deleteMany({});

        const salt = await bcrypt.genSalt(10);
        const password = await bcrypt.hash('Password@123', salt);

        console.log("Creating users...");
        const adminVendor = await User.create({
            name: 'Elite Event Hub',
            email: 'vendor@example.com',
            password: password,
            role: 'vendor'
        });

        const testClient = await User.create({
            name: 'Happy Client',
            email: 'client@example.com',
            password: password,
            role: 'user'
        });

        console.log("Creating vendors for all categories (150+ vendors)...");
        const vendorPromises = [];

        // Helper for unique relevant photos
        const getCategoryPhoto = (category, index, i) => {
            const photoMap = {
                "Venues": ["1519167758481-83f550bb49b3", "1519741497674-611481863552", "1505232458627-410f7986ba01", "1469334031218-e382a71b716b"],
                "Planning": ["1511795409834-ef04bbd61622", "1505373877841-8d25f7d46678", "1520854221256-17451cc331bf", "1533174072545-7a4b6ad7a6c3"],
                "Food": ["1555244162-803834f70033", "1467003909585-2f8a72700288", "1473093226795-af9932fe5856", "1490818387583-1b05e6382b4f"],
                "Photography": ["1520390138845-fd2d229dd553", "1516035069371-29a1b244cc32", "1452784444945-3f422708bcea", "1472393365320-dc7724215198"],
                "Decor": ["1522673607200-164883eecd4c", "1519225421980-715cb0215aed", "1530103043960-ef38714abb15", "1515934751635-c81c6bc9a2d8"],
                "Music": ["1470225620780-dba8ba36b745", "1459749411177-042180ec7739", "1508700115892-45ecd05ae2ad", "1514525253361-91d5eb44004a"],
                "Personal": ["1487412720507-e7ab37603c6f", "1522335789203-aabd1fc54bc9", "1495112398151-7eedd7c2e7e8", "1622542564417-21a4f0de70ed"],
                "Others": ["1511285560929-80b456fea0bc", "1520484222000-0df9a7ae91b3", "1554110397-9bac083971c6", "1513151233558-d860c5398176"]
            };

            let key = "Others";
            if (category.match(/Hall|Lawn|Plot|Hotel|Resort/i)) key = "Venues";
            else if (category.match(/Organiser|Planner/i)) key = "Planning";
            else if (category.match(/Caterer|Cake|Sweet/i)) key = "Food";
            else if (category.match(/Photographer|Studio|Video/i)) key = "Photography";
            else if (category.match(/Decor|Flower|Balloon|Tent|Lighting|Sound|Visual|LED/i)) key = "Decor";
            else if (category.match(/DJ|Band|Singer|Musician|Anchor/i)) key = "Music";
            else if (category.match(/Makeup|Hair|Mehendi|Bridal|Groom|Wear/i)) key = "Personal";

            const ids = photoMap[key];
            const baseId = ids[(index + i) % ids.length];
            return `https://images.unsplash.com/photo-${baseId}?q=80&w=1000&auto=format&fit=crop&sig=${index}-${i}`;
        };

        // Create a primary profile
        vendorPromises.push(Vendor.create({
            user: adminVendor._id,
            name: "Grand Celebration Hub",
            type: "Event Organisers",
            city: "Mumbai",
            experience: 15,
            rating: 4.9,
            reviews: 245,
            photo: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2000",
            description: "Your one-stop destination for all event needs. We manage Everything from weddings to corporate galas with premium quality.",
            priceLevel: "Premium",
            events: ["Wedding", "Corporate Event", "Concert"],
            capacity: 2000,
            email: "hello@grandcelebration.com",
            phone: "+91 99999 88888",
            profileViews: 5000,
            contactClicks: 420,
            gallery: [
                "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000",
                "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000"
            ]
        }));

        // Helper for unique relevant galleries
        const getCategoryGallery = (category, index, i) => {
            const galleryMap = {
                "Venues": [
                    "1519167758481-83f550bb49b3", "1464366420261-f848d5fe720c",
                    "1519741497674-611481863552", "1505232458627-410f7986ba01"
                ],
                "Planning": [
                    "1511795409834-ef04bbd61622", "1505373877841-8d25f7d46678",
                    "1520854221256-17451cc331bf", "1533174072545-7a4b6ad7a6c3"
                ],
                "Food": [
                    "1467003909585-2f8a72700288", "1473093226795-af9932fe5856",
                    "1490818387583-1b05e6382b4f", "1555244162-803834f70033"
                ],
                "Photography": [
                    "1516035069371-29a1b244cc32", "1452784444945-3f422708bcea",
                    "1472393365320-dc7724215198", "1470225620780-dba8ba36b745"
                ],
                "Decor": [
                    "1519225421980-715cb0215aed", "1530103043960-ef38714abb15",
                    "1522673607200-164883eecd4c", "1515934751635-c81c6bc9a2d8"
                ],
                "Music": [
                    "1459749411177-042180ec7739", "1508700115892-45ecd05ae2ad",
                    "1514525253361-91d5eb44004a", "1511671782779-c97d3d27a1d1"
                ],
                "Personal": [
                    "1522335789203-aabd1fc54bc9", "1495112398151-7eedd7c2e7e8",
                    "1622542564417-21a4f0de70ed", "1487412720507-e7ab37603c6f"
                ],
                "Others": [
                    "1511285560929-80b456fea0bc", "1520484222000-0df9a7ae91b3",
                    "1554110397-9bac083971c6", "1513151233558-d860c5398176"
                ]
            };

            let key = "Others";
            if (category.match(/Hall|Lawn|Plot|Hotel|Resort/i)) key = "Venues";
            else if (category.match(/Organiser|Planner|Hub/i)) key = "Planning";
            else if (category.match(/Caterer|Cake|Sweet/i)) key = "Food";
            else if (category.match(/Photographer|Studio|Video/i)) key = "Photography";
            else if (category.match(/Decor|Flower|Balloon|Tent|Lighting|Sound|Visual|LED/i)) key = "Decor";
            else if (category.match(/DJ|Band|Singer|Musician|Anchor/i)) key = "Music";
            else if (category.match(/Makeup|Hair|Mehendi|Bridal|Groom|Wear/i)) key = "Personal";

            const ids = galleryMap[key];
            return ids.map((id, gIdx) => `https://images.unsplash.com/photo-${id}?q=80&w=1000&auto=format&fit=crop&sig=gal-${index}-${i}-${gIdx}`);
        };

        // 2-10. Unique vendors from diverse categories
        const subsetCategories = categories.slice(0, 9);
        subsetCategories.forEach((category, index) => {
            const city = cities[index % cities.length];
            const priceLevel = ["Standard", "Premium", "Luxury", "Economy"][index % 4];

            vendorPromises.push(Vendor.create({
                user: adminVendor._id,
                name: `${category} Elite - ${city}`,
                type: category,
                city: city,
                experience: 6 + index,
                rating: 4.2 + (index % 8) / 10,
                reviews: 40 + (index * 12),
                photo: getCategoryPhoto(category, index, 1),
                gallery: getCategoryGallery(category, index, 1),
                description: `Award-winning ${category} specialists in ${city}. We provide bespoke services tailored to your unique requirements and style.`,
                priceLevel: priceLevel,
                events: ["Wedding", "Birthday Party", "Corporate Event"],
                capacity: ["Banquet Halls", "Marriage Lawns", "Party Plots", "Hotels & Resorts"].includes(category) ? 800 : 0,
                email: `${category.toLowerCase().replace(/[^a-z0-0]/g, '')}@${city.toLowerCase().replace(/ /g, '')}.com`,
                phone: `+91 91234 ${10000 + index}`,
                profileViews: 450 + (index * 60),
                contactClicks: 30 + (index * 4)
            }));
        });

        const createdVendors = await Promise.all(vendorPromises);

        console.log("Creating events...");
        const clientEvent = await Event.create({
            user: testClient._id,
            title: "Summer Wedding 2026",
            type: "Wedding",
            date: new Date('2026-06-15'),
            budget: 500000,
            guestCount: 300,
            location: "Mumbai",
            status: "Planning"
        });

        console.log("\n✅ Database Seeded Successfully!");
        console.log(`Total Vendors Created: ${createdVendors.length}`);
        console.log("-------------------------------");
        console.log("Vendor Account: vendor@example.com / Password@123");
        console.log("Client Account: client@example.com / Password@123");
        console.log("-------------------------------");

    } catch (err) {
        console.error("❌ Seeding Error:", err);
    } finally {
        mongoose.connection.close();
    }
};

seedDB();

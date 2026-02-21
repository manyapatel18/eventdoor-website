import React, { useState, useMemo, useEffect } from 'react';
import { Search, MapPin, Star, Heart, ChevronDown, Filter, GitCompare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import VendorProfile from './VendorProfile';
import VendorComparison from './VendorComparison';
import AddVendor from './AddVendor';
import './Vendors.css';
import { useAuth } from '../context/AuthContext';


const VendorCard = ({ vendor, onViewProfile, onToggleSelect, isSelected, onOpenAuth }) => {
    if (!vendor) return null;
    const vendorId = vendor._id || vendor.id;
    const { shortlist, addToShortlist, removeFromShortlist, user } = useAuth();
    const isShortlisted = shortlist?.some(v => (v._id || v.id) === vendorId);

    const handleShortlist = (e) => {
        e.stopPropagation();
        if (!user) {
            onOpenAuth("login");
            return;
        }
        if (isShortlisted) {
            removeFromShortlist(vendorId);
        } else {
            addToShortlist(vendorId);
        }
    };

    return (
        <motion.div
            className={`discovery-card ${isSelected ? 'selected-for-comp' : ''}`}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
        >
            <div className="card-image-wrapper">
                <img
                    src={vendor.photo}
                    alt={vendor.name}
                    className="card-image"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop";
                    }}
                />
                <div className="card-image-overlay">
                    <div className="card-actions-top">
                        <button
                            className={`action-icon-btn shortlist-btn-mini ${isShortlisted ? 'active' : ''}`}
                            onClick={handleShortlist}
                            title={isShortlisted ? "Remove from shortlist" : "Add to shortlist"}
                        >
                            <Heart size={18} fill={isShortlisted ? "#ef4444" : "none"} color={isShortlisted ? "#ef4444" : "white"} />
                        </button>

                        <button
                            className={`action-icon-btn compare-btn-mini ${isSelected ? 'active' : ''}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                onToggleSelect(vendor);
                            }}
                            title={isSelected ? "Remove from comparison" : "Add to comparison"}
                        >
                            <GitCompare size={18} color={isSelected ? "#3b82f6" : "white"} />
                        </button>
                    </div>
                    <div className="exp-badge">
                        {vendor.experience} Years Exp
                    </div>
                </div>
            </div>

            <div className="card-content">
                <div className="card-header">
                    <h3 className="vendor-name">{vendor.name}</h3>
                    <div className="vendor-type-text">{vendor.type}</div>
                </div>

                <div className="card-stats">
                    <div className="rating-box">
                        <Star size={16} fill="#eab308" color="#eab308" />
                        <span className="rating-value">{vendor.rating}</span>
                        <span className="review-count">({vendor.reviews})</span>
                    </div>
                </div>

                <div className="location-info">
                    <MapPin size={16} className="pin-icon" />
                    <span>{vendor.city}</span>
                </div>

                <button
                    className="view-profile-btn"
                    onClick={() => {
                        console.log("Opening profile for ID:", vendorId);
                        onViewProfile(vendorId);
                    }}
                >
                    View Profile
                </button>
            </div>
        </motion.div>
    );
};

const Vendors = ({ onOpenAuth }) => {
    const { user, shortlist, addToShortlist, removeFromShortlist } = useAuth();
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedVendorId, setSelectedVendorId] = useState(null);
    const [selectedForComparison, setSelectedForComparison] = useState([]);
    const [isComparisonOpen, setIsComparisonOpen] = useState(false);
    const [isAddVendorOpen, setIsAddVendorOpen] = useState(false);

    const isVendor = user && user.role === 'vendor';

    // Filters
    const [typeFilter, setTypeFilter] = useState("All Types");
    const [cityFilter, setCityFilter] = useState("All Cities");
    const [eventFilter, setEventFilter] = useState("All Events");
    const [budgetFilter, setBudgetFilter] = useState("All Budgets");
    const [ratingFilter, setRatingFilter] = useState("All Ratings");
    const [guestFilter, setGuestFilter] = useState("Any Capacity");

    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const backgroundImages = [
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop"
    ];

    useEffect(() => {
        fetchVendors();

        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
        }, 5000);

        // Check for pending selection after login reload
        const pendingSelection = sessionStorage.getItem('pending_selection');
        if (pendingSelection && user) {
            const vendorObj = JSON.parse(pendingSelection);
            toggleVendorSelection(vendorObj);
            sessionStorage.removeItem('pending_selection');
        }

        return () => clearInterval(interval);
    }, [user]); // Add user dependency to catch the login event

    const fetchVendors = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/vendors');
            if (!res.ok) throw new Error('Network response was not ok');
            const data = await res.json();
            setVendors(data);
            setLoading(false);
        } catch (err) {
            console.error("Critical: Backend offline or error fetching vendors:", err);
            setVendors([]);
            setLoading(false);
        }
    };

    const toggleVendorSelection = (vendor) => {
        if (!user) {
            sessionStorage.setItem('pending_selection', JSON.stringify(vendor));
            onOpenAuth("login");
            return;
        }

        const vendorId = vendor._id || vendor.id;
        setSelectedForComparison(prev => {
            const isAlreadySelected = prev.find(v => (v._id || v.id) === vendorId);
            if (isAlreadySelected) {
                return prev.filter(v => (v._id || v.id) !== vendorId);
            }
            if (prev.length >= 2) {
                const newState = [...prev.slice(1), vendor];
                setIsComparisonOpen(true);
                return newState;
            }
            const newState = [...prev, vendor];
            if (newState.length === 2) {
                setIsComparisonOpen(true);
            }
            return newState;
        });
    };

    const categories = [
        "All Types",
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
    const cities = ["All Cities", "Mumbai", "Delhi", "Bangalore", "Pune", "Hyderabad", "Vadodara", "Ahmedabad", "Surat", "Rajkot", "Chennai", "Kolkata", "Jaipur", "Lucknow", "Chandigarh"];
    const eventsList = ["All Events", "Wedding", "Reception", "Engagement", "Mehndi / Sangeet", "Birthday Party", "Anniversary Celebration", "Corporate Event", "Product Launch", "Conference", "Exhibition", "Concert / Live Show", "DJ Night", "Religious Event (Katha / Pooja)", "Opening Ceremony"];
    const budgetsList = ["All Budgets", "Economy", "Standard", "Premium", "Luxury"];
    const ratingsList = ["All Ratings", "1 Star", "2 Stars", "3 Stars", "4 Stars", "4.5 Stars", "5 Stars"];
    const guestCounts = ["Any Capacity", "< 100", "100 - 300", "300 - 500", "500+"];

    const filteredVendors = useMemo(() => {
        return vendors.filter(vendor => {
            if (!vendor) return false;
            const searchLower = searchQuery.toLowerCase();
            const matchesSearch =
                (vendor.name?.toLowerCase().includes(searchLower) || false) ||
                (vendor.type?.toLowerCase().includes(searchLower) || false) ||
                (vendor.city?.toLowerCase().includes(searchLower) || false) ||
                (vendor.description?.toLowerCase().includes(searchLower) || false) ||
                (vendor.events && vendor.events.some(e => typeof e === 'string' && e.toLowerCase().includes(searchLower)));
            const matchesType = typeFilter === "All Types" || vendor.type === typeFilter;
            const matchesCity = cityFilter === "All Cities" || vendor.city === cityFilter;
            const matchesEvent = eventFilter === "All Events" || (vendor.events && vendor.events.includes(eventFilter));
            const matchesBudget = budgetFilter === "All Budgets" || vendor.priceLevel === budgetFilter;

            let matchesRating = true;
            if (ratingFilter !== "All Ratings") {
                const ratingValue = parseFloat(ratingFilter.split(" ")[0]);
                if (!isNaN(ratingValue)) {
                    matchesRating = (vendor.rating || 0) >= ratingValue;
                }
            }

            let matchesGuest = true;
            if (guestFilter === "< 100") matchesGuest = (vendor.capacity || 1000) < 100;
            else if (guestFilter === "100 - 300") matchesGuest = (vendor.capacity || 0) >= 100 && (vendor.capacity || 0) <= 300;
            else if (guestFilter === "300 - 500") matchesGuest = (vendor.capacity || 0) > 300 && (vendor.capacity || 0) <= 500;
            else if (guestFilter === "500+") matchesGuest = (vendor.capacity || 0) > 500;

            return matchesSearch && matchesType && matchesCity && matchesEvent && matchesBudget && matchesRating && matchesGuest;
        });
    }, [vendors, searchQuery, typeFilter, cityFilter, eventFilter, budgetFilter, ratingFilter, guestFilter]);

    return (
        <div className="discovery-page">
            <div className="discovery-hero">
                <div className="hero-slideshow">
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={currentImageIndex}
                            className="slideshow-image"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.5 }}
                            style={{ backgroundImage: `url(${backgroundImages[currentImageIndex]})` }}
                        />
                    </AnimatePresence>
                    <div className="hero-overlay"></div>
                </div>
                <div className="hero-content">
                    <h1>Vendor Discovery</h1>
                    <p>Find and book the best event professionals in your city.</p>
                </div>
            </div>

            <div className="sticky-filter-bar">
                <div className="filter-container expanded">
                    <div className="search-input-wrapper">
                        <Search size={20} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search vendors..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="filter-grid">
                        <div className="custom-select">
                            <select value={guestFilter} onChange={(e) => setGuestFilter(e.target.value)}>
                                {guestCounts.map(g => <option key={g} value={g}>{g === "Any Capacity" ? "Guests" : g}</option>)}
                            </select>
                            <ChevronDown size={18} className="select-arrow" />
                        </div>

                        <div className="custom-select">
                            <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                                {categories.map(cat => <option key={cat} value={cat}>{cat === "All Types" ? "Vendor Type" : cat}</option>)}
                            </select>
                            <ChevronDown size={18} className="select-arrow" />
                        </div>

                        <div className="custom-select">
                            <select value={eventFilter} onChange={(e) => setEventFilter(e.target.value)}>
                                {eventsList.map(ev => <option key={ev} value={ev}>{ev === "All Events" ? "Event Type" : ev}</option>)}
                            </select>
                            <ChevronDown size={18} className="select-arrow" />
                        </div>

                        <div className="custom-select">
                            <select value={budgetFilter} onChange={(e) => setBudgetFilter(e.target.value)}>
                                {budgetsList.map(b => <option key={b} value={b}>{b === "All Budgets" ? "Budget" : b}</option>)}
                            </select>
                            <ChevronDown size={18} className="select-arrow" />
                        </div>

                        <div className="custom-select">
                            <select value={ratingFilter} onChange={(e) => setRatingFilter(e.target.value)}>
                                {ratingsList.map(r => <option key={r} value={r}>{r === "All Ratings" ? "Rating" : r}</option>)}
                            </select>
                            <ChevronDown size={18} className="select-arrow" />
                        </div>

                        <div className="custom-select">
                            <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)}>
                                {cities.map(city => <option key={city} value={city}>{city === "All Cities" ? "City" : city}</option>)}
                            </select>
                            <ChevronDown size={18} className="select-arrow" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="vendors-grid-container">
                <div className="grid-header">
                    <h2>Available Professionals <span className="count-badge">{filteredVendors.length}</span></h2>
                    {isVendor && (
                        <button className="join-vendor-btn" onClick={() => setIsAddVendorOpen(true)}>
                            Add your profile
                        </button>
                    )}
                </div>

                {loading ? (
                    <div className="loading-container" style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
                        <div className="loader">Loading vendors...</div>
                    </div>
                ) : filteredVendors.length > 0 ? (
                    <div className="discovery-grid">
                        <AnimatePresence mode='popLayout'>
                            {filteredVendors.map((vendor) => (
                                <VendorCard
                                    key={vendor._id || vendor.id}
                                    vendor={vendor}
                                    onViewProfile={setSelectedVendorId}
                                    onToggleSelect={toggleVendorSelection}
                                    isSelected={selectedForComparison.some(v => (v._id || v.id) === (vendor._id || vendor.id))}
                                    onOpenAuth={onOpenAuth}
                                />
                            ))}
                        </AnimatePresence>
                    </div>
                ) : (
                    <div className="no-results">
                        <Filter size={48} />
                        <h3>No vendors found</h3>
                        <p>Try adjusting your search or filters to find what you're looking for.</p>
                        <button onClick={() => { setSearchQuery(""); setTypeFilter("All Types"); setCityFilter("All Cities"); }}>
                            Clear All Filters
                        </button>
                    </div>
                )}
            </div>

            {/* Vendor Profile Modal */}
            <AnimatePresence>
                {selectedVendorId && (
                    <div className="vendor-modal-overlay" onClick={() => setSelectedVendorId(null)}>
                        <motion.div
                            className="vendor-modal-content"
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="modal-close-btn" onClick={() => setSelectedVendorId(null)}>×</button>
                            <VendorProfile id={selectedVendorId} />
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Comparison Bar (Sticky bottom) */}
            <AnimatePresence>
                {selectedForComparison.length > 0 && !isComparisonOpen && (
                    <motion.div
                        className="comparison-bar"
                        initial={{ y: 100 }}
                        animate={{ y: 0 }}
                        exit={{ y: 100 }}
                    >
                        <div className="comp-bar-content">
                            <div className="selected-counts">
                                <GitCompare size={20} />
                                <span>{selectedForComparison.length} Vendor{selectedForComparison.length > 1 ? 's' : ''} selected</span>
                            </div>
                            <div className="selected-thumbnails">
                                {selectedForComparison.map(v => (
                                    <div key={v._id || v.id} className="mini-thumb">
                                        <img src={v.photo} alt={v.name} />
                                        <button onClick={() => toggleVendorSelection(v)} className="mini-remove">×</button>
                                    </div>
                                ))}
                            </div>
                            <button
                                className="compare-now-btn"
                                disabled={selectedForComparison.length < 2}
                                onClick={() => setIsComparisonOpen(true)}
                            >
                                Compare Now
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Comparison Modal */}
            <AnimatePresence>
                {isComparisonOpen && (
                    <div className="vendor-modal-overlay comp-overlay" onClick={() => setIsComparisonOpen(false)}>
                        <motion.div
                            className="comp-modal-content"
                            initial={{ opacity: 0, scale: 0.9, y: 50 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 50 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <VendorComparison
                                vendor1={selectedForComparison[0]}
                                vendor2={selectedForComparison[1]}
                                onClose={() => setIsComparisonOpen(false)}
                                onViewProfile={(id) => {
                                    setSelectedVendorId(id);
                                    setIsComparisonOpen(false);
                                }}
                            />
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Add Vendor Modal */}
            <AnimatePresence>
                {isAddVendorOpen && (
                    <AddVendor
                        onClose={() => setIsAddVendorOpen(false)}
                        onVendorAdded={(newVendor) => {
                            setVendors(prev => [newVendor, ...prev]);
                            setIsAddVendorOpen(false);
                        }}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default Vendors;

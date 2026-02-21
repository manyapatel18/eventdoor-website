import React, { useState } from 'react';
import { X, Upload, Check } from 'lucide-react';
import './AddVendor.css';

const AddVendor = ({ onClose, onVendorAdded }) => {
    const storedUser = localStorage.getItem("user");
    const currentUser = storedUser ? JSON.parse(storedUser) : null;

    const [formData, setFormData] = useState({
        user: currentUser ? (currentUser._id || currentUser.id) : '',
        name: '',
        type: 'Banquet Halls',
        city: 'Mumbai',
        experience: 0,
        rating: 4.5,
        reviews: 0,
        description: '',
        photo: '',
        priceLevel: 'Standard',
        capacity: 0,
        events: [],
        gallery: [],
        email: currentUser ? currentUser.email : '',
        phone: '',
        availability: 'Available for next 3 months'
    });

    const [galleryUrl, setGalleryUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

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
    const eventTypes = ["Wedding", "Reception", "Engagement", "Birthday Party", "Corporate Event", "Concert"];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleEventToggle = (event) => {
        setFormData(prev => ({
            ...prev,
            events: prev.events.includes(event)
                ? prev.events.filter(e => e !== event)
                : [...prev.events, event]
        }));
    };

    const addGalleryItem = () => {
        if (galleryUrl && !formData.gallery.includes(galleryUrl)) {
            setFormData(prev => ({ ...prev, gallery: [...prev.gallery, galleryUrl] }));
            setGalleryUrl('');
        }
    };

    const removeGalleryItem = (url) => {
        setFormData(prev => ({ ...prev, gallery: prev.gallery.filter(item => item !== url) }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch('http://localhost:5000/api/vendors', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': localStorage.getItem('token')
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.msg || 'Failed to add vendor');
            }

            const newVendor = await response.json();
            onVendorAdded(newVendor);
            onClose();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="add-vendor-modal">
                <button className="close-modal-btn" onClick={onClose}><X size={24} /></button>
                <h2>Create Vendor Profile</h2>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit} className="vendor-form">
                    <div className="form-group">
                        <label>Business Name</label>
                        <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="e.g. Royal Events" />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Service Type</label>
                            <select name="type" value={formData.type} onChange={handleChange}>
                                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>City</label>
                            <select name="city" value={formData.city} onChange={handleChange}>
                                {cities.map(city => <option key={city} value={city}>{city}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Experience (Years)</label>
                            <input type="number" name="experience" min="0" required value={formData.experience} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label>Price Category</label>
                            <select name="priceLevel" value={formData.priceLevel} onChange={handleChange}>
                                <option value="Economy">Economy</option>
                                <option value="Standard">Standard</option>
                                <option value="Premium">Premium</option>
                                <option value="Luxury">Luxury</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Guest Capacity (if applicable)</label>
                        <input type="number" name="capacity" min="0" value={formData.capacity} onChange={handleChange} />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Business Email</label>
                            <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="vendor@example.com" />
                        </div>
                        <div className="form-group">
                            <label>Phone Number</label>
                            <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Availability Status</label>
                        <input type="text" name="availability" required value={formData.availability} onChange={handleChange} placeholder="e.g. Available for next 3 months" />
                    </div>

                    <div className="form-group">
                        <label>Cover Photo URL</label>
                        <input type="url" name="photo" required value={formData.photo} onChange={handleChange} placeholder="Main profile image URL..." />
                    </div>

                    <div className="form-group">
                        <label>Gallery Images</label>
                        <div className="gallery-input-group">
                            <input
                                type="url"
                                value={galleryUrl}
                                onChange={(e) => setGalleryUrl(e.target.value)}
                                placeholder="Add gallery image URL..."
                            />
                            <button type="button" onClick={addGalleryItem} className="add-url-btn">Add</button>
                        </div>
                        <div className="gallery-preview-chips">
                            {formData.gallery.map((url, idx) => (
                                <div key={idx} className="url-chip">
                                    <span className="truncate">{url}</span>
                                    <button type="button" onClick={() => removeGalleryItem(url)}>×</button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Events Handled</label>
                        <div className="events-checkbox-grid">
                            {eventTypes.map(event => (
                                <label key={event} className="checkbox-item">
                                    <input
                                        type="checkbox"
                                        checked={formData.events.includes(event)}
                                        onChange={() => handleEventToggle(event)}
                                    />
                                    {event}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="form-group">
                        <label>About Your Business</label>
                        <textarea name="description" required rows="3" value={formData.description} onChange={handleChange} placeholder="Tell clients about your services..."></textarea>
                    </div>

                    <button type="submit" className="submit-vendor-btn" disabled={loading}>
                        {loading ? 'Creating...' : <><Check size={18} /> Publish Profile</>}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddVendor;

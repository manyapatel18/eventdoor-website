import React, { useState, useEffect } from 'react';
import { Camera, MapPin, Briefcase, Phone, Mail, Clock, ShieldCheck, ChevronRight, Save, Plus, X, Image as ImageIcon } from 'lucide-react';
import './VendorProfileEditor.css';

const VendorProfileEditor = ({ vendorData, onSave, isSaving }) => {
    const photoInputRef = React.useRef(null);
    const [formData, setFormData] = useState({
        name: vendorData?.name || '',
        type: vendorData?.type || 'Banquet Halls',
        city: vendorData?.city || 'Vadodara',
        experience: vendorData?.experience || 0,
        description: vendorData?.description || '',
        photo: vendorData?.photo || '',
        priceLevel: vendorData?.priceLevel || 'Standard',
        capacity: vendorData?.capacity || 0,
        email: vendorData?.email || '',
        phone: vendorData?.phone || '',
        availability: vendorData?.availability || 'Available for next 3 months',
        gallery: vendorData?.gallery || [],
        events: vendorData?.events || []
    });

    const [galleryUrl, setGalleryUrl] = useState('');
    const [urlError, setUrlError] = useState('');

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
    const eventTypes = ["Wedding", "Reception", "Engagement", "Mehndi / Sangeet", "Birthday Party", "Anniversary Celebration", "Corporate Event", "Product Launch", "Conference", "Exhibition", "Concert / Live Show", "DJ Night", "Religious Event (Katha / Pooja)", "Opening Ceremony"];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleEventToggle = (event) => {
        setFormData(prev => ({
            ...prev,
            events: prev.events?.includes(event)
                ? prev.events.filter(e => e !== event)
                : [...(prev.events || []), event]
        }));
    };

    const isValidUrl = (url) => {
        try {
            return url.startsWith('http://') || url.startsWith('https://');
        } catch {
            return false;
        }
    };

    const addGalleryItem = () => {
        setUrlError('');
        if (!galleryUrl) return;

        if (!isValidUrl(galleryUrl)) {
            setUrlError('Please enter a valid image URL starting with http:// or https://');
            return;
        }

        if (formData.gallery?.includes(galleryUrl)) {
            setUrlError('This image is already in your gallery');
            return;
        }

        setFormData(prev => ({
            ...prev,
            gallery: [...(prev.gallery || []), galleryUrl]
        }));
        setGalleryUrl('');
    };

    const handleGalleryKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addGalleryItem();
        }
    };

    const removeGalleryItem = (url) => {
        setFormData(prev => ({
            ...prev,
            gallery: (prev.gallery || []).filter(item => item !== url)
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="profile-editor-container">
            <div className="editor-header">
                <h2>Manage Your Brand</h2>
                <p>Complete your profile to attract 3x more clients</p>
            </div>

            <form onSubmit={handleSubmit} className="premium-form">
                <div className="form-sections-grid">
                    {/* Visual Identity Section */}
                    <div className="form-section-card visual-card">
                        <div className="section-title">
                            <Camera size={20} />
                            <span>Visual Identity</span>
                        </div>
                        <div className="profile-photo-manage">
                            <div className="current-photo" onClick={() => photoInputRef.current?.focus()}>
                                <img src={formData.photo || "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop"} alt="Profile" />
                                <div className="photo-overlay">Change Image URL</div>
                            </div>
                            <div className="photo-input-group">
                                <label>Image URL</label>
                                <input
                                    ref={photoInputRef}
                                    type="url"
                                    name="photo"
                                    value={formData.photo}
                                    onChange={handleChange}
                                    placeholder="https://..."
                                />
                                <p className="hint">A high-quality cover photo makes your profile stand out.</p>
                            </div>
                        </div>
                    </div>

                    {/* Business Details Section */}
                    <div className="form-section-card">
                        <div className="section-title">
                            <Briefcase size={20} />
                            <span>Business Information</span>
                        </div>
                        <div className="input-grid">
                            <div className="input-group">
                                <label>Business Name</label>
                                <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                            </div>
                            <div className="input-group">
                                <label>Service Category</label>
                                <select name="type" value={formData.type} onChange={handleChange}>
                                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                </select>
                            </div>
                            <div className="input-group">
                                <label>City</label>
                                <select name="city" value={formData.city} onChange={handleChange}>
                                    {cities.map(city => <option key={city} value={city}>{city}</option>)}
                                </select>
                            </div>
                            <div className="input-group">
                                <label>Experience (Years)</label>
                                <input type="number" name="experience" value={formData.experience} onChange={handleChange} />
                            </div>
                            <div className="input-group">
                                <label>Price Level</label>
                                <select name="priceLevel" value={formData.priceLevel} onChange={handleChange}>
                                    <option value="Economy">Economy</option>
                                    <option value="Standard">Standard</option>
                                    <option value="Premium">Premium</option>
                                    <option value="Luxury">Luxury</option>
                                </select>
                            </div>
                            <div className="input-group">
                                <label>Guest Capacity</label>
                                <input type="number" name="capacity" value={formData.capacity} onChange={handleChange} />
                            </div>
                        </div>
                    </div>

                    {/* Contact & Availability */}
                    <div className="form-section-card">
                        <div className="section-title">
                            <ShieldCheck size={20} />
                            <span>Contact & Trust</span>
                        </div>
                        <div className="input-grid">
                            <div className="input-group">
                                <label><Mail size={14} /> Business Email</label>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                            </div>
                            <div className="input-group">
                                <label><Phone size={14} /> Phone Number</label>
                                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
                            </div>
                            <div className="input-group full-width">
                                <label><Clock size={14} /> Current Availability</label>
                                <input type="text" name="availability" value={formData.availability} onChange={handleChange} placeholder="e.g., Available for 2024 weddings" />
                            </div>
                        </div>
                    </div>

                    {/* Gallery Section */}
                    <div className="form-section-card">
                        <div className="section-title">
                            <ImageIcon size={20} />
                            <span>Portfolio Gallery</span>
                        </div>
                        <div className="gallery-manager">
                            <div className="gallery-input">
                                <input
                                    type="url"
                                    value={galleryUrl}
                                    onChange={(e) => {
                                        setGalleryUrl(e.target.value);
                                        if (urlError) setUrlError('');
                                    }}
                                    onKeyDown={handleGalleryKeyDown}
                                    placeholder="Add portfolio image URL..."
                                />
                                <button type="button" onClick={addGalleryItem} className="add-btn"><Plus size={18} /></button>
                            </div>
                            {urlError && <p className="url-error-msg">{urlError}</p>}
                            <div className="gallery-grid-preview">
                                {(formData.gallery || []).map((url, idx) => (
                                    <div key={idx} className="preview-item">
                                        <img src={url} alt="Gallery" />
                                        <button type="button" onClick={() => removeGalleryItem(url)} className="remove-btn"><X size={14} /></button>
                                    </div>
                                ))}
                                {(!formData.gallery || formData.gallery.length === 0) && (
                                    <div className="empty-gallery">No images added yet</div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Events Handled Toggles */}
                    <div className="form-section-card full-width">
                        <div className="section-title">
                            <span>Specializations (Events Handled)</span>
                        </div>
                        <div className="events-toggle-grid">
                            {eventTypes.map(event => (
                                <button
                                    key={event}
                                    type="button"
                                    className={`event-btn ${formData.events?.includes(event) ? 'active' : ''}`}
                                    onClick={() => handleEventToggle(event)}
                                >
                                    {event}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Description Section */}
                    <div className="form-section-card full-width">
                        <div className="section-title">
                            <span>About Your Services</span>
                        </div>
                        <textarea
                            name="description"
                            rows="5"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe your unique value proposition, style, and what clients can expect..."
                            required
                        ></textarea>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="submit" className="save-profile-btn" disabled={isSaving}>
                        {isSaving ? (
                            <>Updating...</>
                        ) : (
                            <>
                                <Save size={20} />
                                Update Profile
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default VendorProfileEditor;

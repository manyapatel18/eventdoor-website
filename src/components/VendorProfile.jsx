import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Star, Calendar, DollarSign, CheckCircle, Share2, Heart, MessageCircle, ArrowLeft, Clock, Shield, X, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './VendorProfile.css';


import { useAuth } from '../context/AuthContext';

const VendorProfile = ({ id: propId }) => {
    const { id: urlId } = useParams();
    const id = propId || urlId;
    const navigate = useNavigate();
    const { user, addToShortlist, removeFromShortlist, shortlist } = useAuth();
    const [vendor, setVendor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [activeImage, setActiveImage] = useState(null);
    const [showCopyFeedback, setShowCopyFeedback] = useState(false);

    const isShortlisted = shortlist?.some(v => v._id === id || v.id === id);

    const handleShortlistToggle = async () => {
        if (!user) {
            alert("Please login to save vendors.");
            return;
        }
        try {
            if (isShortlisted) {
                await removeFromShortlist(id);
            } else {
                await addToShortlist(id);
            }
        } catch (err) {
            console.error("Failed to update shortlist", err);
        }
    };

    useEffect(() => {
        const fetchVendor = async () => {
            if (!id) return;
            setLoading(true);
            try {
                const res = await fetch(`http://localhost:5000/api/vendors/${id}`);
                if (res.ok) {
                    const data = await res.json();
                    setVendor(data);
                } else {
                    throw new Error('Vendor not found');
                }
            } catch (err) {
                console.error("Error fetching vendor:", err);
                setVendor(null);
            } finally {
                setLoading(false);
            }
        };

        fetchVendor();
    }, [id]);

    const handleCopyLink = () => {
        const link = window.location.origin + '/vendors/' + id;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(link);
            setShowCopyFeedback(true);
            setTimeout(() => setShowCopyFeedback(false), 2000);
        } else {
            // Fallback for older browsers or non-secure contexts
            const textArea = document.createElement("textarea");
            textArea.value = link;
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                setShowCopyFeedback(true);
                setTimeout(() => setShowCopyFeedback(false), 2000);
            } catch (err) {
                console.error('Fallback copy failed', err);
            }
            document.body.removeChild(textArea);
        }
    };

    const shareData = {
        title: vendor?.name || 'Event Vendor',
        text: `Check out ${vendor?.name} on EventDoor!`,
        url: window.location.href
    };

    const shareLinks = {
        whatsapp: `https://wa.me/?text=${encodeURIComponent(shareData.text + ' ' + (window.location.origin + '/vendors/' + id))}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.origin + '/vendors/' + id)}`,
        email: `mailto:?subject=${encodeURIComponent(shareData.title)}&body=${encodeURIComponent(shareData.text + ' ' + (window.location.origin + '/vendors/' + id))}`
    };

    if (loading) return <div className="loading-screen profile-loading">Loading Profile...</div>;
    if (!vendor) return <div className="error-screen">Vendor not found</div>;

    return (
        <div className="vendor-profile-page">
            <div className="profile-header">
                <div
                    className="profile-cover-image"
                    style={{ backgroundImage: `url(${vendor.photo})` }}
                >
                    <div className="cover-overlay"></div>
                </div>

                <div className="profile-info-card">
                    <div className="vendor-main-details">
                        <h1>{vendor.name}</h1>
                        <div className="vendor-meta">
                            <div className="meta-item">
                                <MapPin size={18} /> {vendor.city}
                            </div>
                            <div className="meta-item">
                                <span className="rating-badge">
                                    <Star size={14} fill="currentColor" /> {vendor.rating} ({vendor.reviews} Reviews)
                                </span>
                            </div>
                            <div className="meta-item">
                                <Shield size={18} color="#4ade80" /> Verified Professional
                            </div>
                        </div>
                    </div>

                    <div className="action-buttons">
                        <button className="secondary-btn" onClick={() => setIsShareModalOpen(true)}>
                            <Share2 size={18} /> Share
                        </button>
                        <button
                            className={`shortlist-btn ${isShortlisted ? 'active' : ''}`}
                            onClick={handleShortlistToggle}
                        >
                            <Heart size={20} fill={isShortlisted ? "#ef4444" : "none"} color={isShortlisted ? "#ef4444" : "currentColor"} />
                            <span>{isShortlisted ? 'Shortlisted' : 'Shortlist'}</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="profile-content-grid">
                <div className="left-column">
                    <div className="section-card">
                        <h2 className="section-title">About This Vendor</h2>
                        <p className="about-text">{vendor.description}</p>

                        <div className="mini-gallery">
                            {vendor.gallery && vendor.gallery.length > 0 ? (
                                vendor.gallery.map((img, idx) => (
                                    <div key={idx} className="gallery-thumb" onClick={() => setActiveImage(img)}>
                                        <img src={img} alt={`Gallery ${idx + 1}`} />
                                    </div>
                                ))
                            ) : (
                                <div className="no-gallery-text">No gallery images available</div>
                            )}
                        </div>
                    </div>

                    <div className="section-card">
                        <h2 className="section-title">Services Offered</h2>
                        <div className="features-grid">
                            {(vendor.events || []).map((event, index) => (
                                <div key={index} className="feature-tag">
                                    <CheckCircle size={14} style={{ marginRight: '6px', display: 'inline' }} />
                                    {event}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="section-card">
                        <h2 className="section-title">Reviews</h2>
                        {/* Placeholder reviews */}
                        <div className="review-item" style={{ borderBottom: '1px solid #334155', paddingBottom: '15px', marginBottom: '15px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <strong>Priya S.</strong>
                                <span style={{ color: '#facc15' }}>★★★★★</span>
                            </div>
                            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>"Absolutely amazing service! Made our wedding day perfect."</p>
                        </div>
                        <div className="review-item">
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <strong>Rahul M.</strong>
                                <span style={{ color: '#facc15' }}>★★★★☆</span>
                            </div>
                            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>"Great experience, very professional team."</p>
                        </div>
                    </div>
                </div>

                <div className="right-column sticky-sidebar">
                    <div className="section-card price-card">
                        <div className="price-label">Starting Price</div>
                        <div className="price-amount">
                            {vendor.priceLevel === 'Economy' ? '₹25,000' :
                                vendor.priceLevel === 'Standard' ? '₹50,000' :
                                    vendor.priceLevel === 'Premium' ? '₹1,00,000' : '₹2,50,000'}+
                        </div>

                        <div className="info-list">
                            <div className="info-item">
                                <Clock size={18} color="#6366f1" />
                                <div>
                                    <strong>Availability</strong>
                                    <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{vendor.availability || 'Available for next 3 months'}</div>
                                </div>
                            </div>
                            <div className="info-item">
                                <MapPin size={18} color="#6366f1" />
                                <div>
                                    <strong>Location</strong>
                                    <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{vendor.city}, Gujarat</div>
                                </div>
                            </div>
                            {vendor.capacity > 0 && (
                                <div className="info-item">
                                    <CheckCircle size={18} color="#6366f1" />
                                    <div>
                                        <strong>Capacity</strong>
                                        <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Up to {vendor.capacity} Guests</div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <button className="book-btn">Request Quote</button>
                        <button
                            className="secondary-btn"
                            style={{ width: '100%', marginTop: '10px', justifyContent: 'center' }}
                            onClick={() => {
                                const storedUser = localStorage.getItem("user");
                                if (!storedUser) {
                                    alert("Please login to see vendor contact details");
                                    return;
                                }
                                setIsContactModalOpen(true);
                                // Tracking interaction
                                fetch(`http://localhost:5000/api/vendors/${vendor._id || vendor.id}/contact`, { method: 'PUT' })
                                    .catch(e => console.error("Tracking error", e));
                            }}
                        >
                            <MessageCircle size={18} /> Chat with Vendor
                        </button>
                    </div>
                </div>
            </div>

            {/* Contact Modal */}
            <AnimatePresence>
                {isContactModalOpen && (
                    <div className="share-modal-overlay" onClick={() => setIsContactModalOpen(false)}>
                        <motion.div
                            className="share-modal"
                            onClick={e => e.stopPropagation()}
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        >
                            <div className="share-modal-header">
                                <h3>Contact {vendor.name}</h3>
                                <button className="close-share-btn" onClick={() => setIsContactModalOpen(false)}><X size={20} /></button>
                            </div>

                            <div className="share-options" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                                <a href={`mailto:${vendor.email}`} className="share-link-item mail">
                                    <div className="share-icon"><Mail size={24} /></div>
                                    <span style={{ fontSize: '0.8rem', wordBreak: 'break-all' }}>{vendor.email}</span>
                                </a>
                                <a href={`tel:${vendor.phone}`} className="share-link-item wa">
                                    <div className="share-icon" style={{ background: '#25d366' }}><MessageCircle size={24} /></div>
                                    <span>{vendor.phone || 'Contact Number'}</span>
                                </a>
                            </div>

                            <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px', fontSize: '0.8rem', color: '#94a3b8', textAlign: 'center' }}>
                                Click on the icons above to start a conversation or call directly.
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Share Modal */}
            <AnimatePresence>
                {isShareModalOpen && (
                    <div className="share-modal-overlay" onClick={() => setIsShareModalOpen(false)}>
                        <motion.div
                            className="share-modal"
                            onClick={e => e.stopPropagation()}
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        >
                            <div className="share-modal-header">
                                <h3>Share this professional</h3>
                                <button className="close-share-btn" onClick={() => setIsShareModalOpen(false)}><X size={20} /></button>
                            </div>

                            <div className="share-options">
                                <a href={shareLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="share-link-item wa">
                                    <div className="share-icon"><MessageCircle size={24} /></div>
                                    <span>WhatsApp</span>
                                </a>
                                <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" className="share-link-item fb">
                                    <div className="share-icon">f</div>
                                    <span>Facebook</span>
                                </a>
                                <a href={shareLinks.email} className="share-link-item mail">
                                    <div className="share-icon"><Mail size={24} /></div>
                                    <span>Email</span>
                                </a>
                                <div className="share-link-item copy" onClick={handleCopyLink}>
                                    <div className="share-icon">
                                        {showCopyFeedback ? <Shield size={24} /> : <Share2 size={24} />}
                                    </div>
                                    <span>{showCopyFeedback ? 'Copied!' : 'Copy Link'}</span>
                                </div>
                            </div>

                            <div className="share-url-box">
                                <input type="text" readOnly value={window.location.origin + '/vendors/' + id} />
                                <button onClick={handleCopyLink}>
                                    {showCopyFeedback ? 'Copied' : 'Copy'}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {activeImage && (
                    <div className="lightbox-overlay" onClick={() => setActiveImage(null)}>
                        <motion.div
                            className="lightbox-content"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            onClick={e => e.stopPropagation()}
                        >
                            <button className="lightbox-close" onClick={() => setActiveImage(null)}>
                                <X size={32} />
                            </button>
                            <img src={activeImage} alt="Large Gallery View" />
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default VendorProfile;

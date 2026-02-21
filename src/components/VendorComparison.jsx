import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Shield, Clock, CheckCircle, X } from 'lucide-react';
import './VendorComparison.css';

const VendorComparison = ({ vendor1, vendor2, onClose, onViewProfile }) => {
    if (!vendor1 || !vendor2) return null;

    const ComparisonRow = ({ label, val1, val2, highlight = false }) => (
        <div className={`comparison-row ${highlight ? 'highlight' : ''}`}>
            <div className="comp-cell side-label">{label}</div>
            <div className="comp-cell val-cell">{val1}</div>
            <div className="comp-cell val-cell">{val2}</div>
        </div>
    );

    const formatPrice = (level) => {
        const prices = {
            'Economy': '₹25k+',
            'Standard': '₹50k+',
            'Premium': '₹1L+',
            'Luxury': '₹2.5L+'
        };
        return prices[level] || 'Price on Request';
    };

    return (
        <div className="comparison-container">
            <div className="comparison-header">
                <h2>Vendor Comparison</h2>
                <button className="close-comp-btn" onClick={onClose}>
                    <X size={24} />
                </button>
            </div>

            <div className="comparison-grid">
                {/* Header Row with Images */}
                <div className="comparison-row header-images">
                    <div className="comp-cell side-label"></div>
                    <div className="comp-cell vendor-header-cell">
                        <div className="vendor-comp-img">
                            <img src={vendor1.photo} alt={vendor1.name} />
                        </div>
                        <h3>{vendor1.name}</h3>
                        <div className="badge-type">{vendor1.type}</div>
                    </div>
                    <div className="comp-cell vendor-header-cell">
                        <div className="vendor-comp-img">
                            <img src={vendor2.photo} alt={vendor2.name} />
                        </div>
                        <h3>{vendor2.name}</h3>
                        <div className="badge-type">{vendor2.type}</div>
                    </div>
                </div>

                <ComparisonRow
                    label="Rating"
                    val1={<div className="stat-val"><Star size={16} fill="#eab308" color="#eab308" /> {vendor1.rating} ({vendor1.reviews})</div>}
                    val2={<div className="stat-val"><Star size={16} fill="#eab308" color="#eab308" /> {vendor2.rating} ({vendor2.reviews})</div>}
                    highlight
                />

                <ComparisonRow
                    label="Experience"
                    val1={`${vendor1.experience} Years`}
                    val2={`${vendor2.experience} Years`}
                />

                <ComparisonRow
                    label="Starting Price"
                    val1={formatPrice(vendor1.priceLevel)}
                    val2={formatPrice(vendor2.priceLevel)}
                    highlight
                />

                <ComparisonRow
                    label="Location"
                    val1={<div className="stat-val"><MapPin size={16} /> {vendor1.city}</div>}
                    val2={<div className="stat-val"><MapPin size={16} /> {vendor2.city}</div>}
                />

                <ComparisonRow
                    label="Capacity"
                    val1={vendor1.capacity ? `${vendor1.capacity} Guests` : 'N/A'}
                    val2={vendor2.capacity ? `${vendor2.capacity} Guests` : 'N/A'}
                />

                <ComparisonRow
                    label="Verification"
                    val1={<div className="stat-val verified"><Shield size={16} /> Verified</div>}
                    val2={<div className="stat-val verified"><Shield size={16} /> Verified</div>}
                />

                <div className="comparison-row footer-actions">
                    <div className="comp-cell side-label"></div>
                    <div className="comp-cell">
                        <button
                            className="book-btn-sm"
                            onClick={() => onViewProfile(vendor1._id || vendor1.id)}
                        >
                            View Details
                        </button>
                    </div>
                    <div className="comp-cell">
                        <button
                            className="book-btn-sm"
                            onClick={() => onViewProfile(vendor2._id || vendor2.id)}
                        >
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VendorComparison;

import React, { useState, useEffect } from 'react';
import { Plus, Calendar, MapPin, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './MyEvents.css';

const MyEvents = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newEvent, setNewEvent] = useState({
        title: '',
        type: 'Wedding',
        date: '',
        location: '',
        budget: ''
    });

    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (user) {
            fetchEvents();
        }
    }, []);

    const fetchEvents = async () => {
        try {
            const res = await fetch(`http://localhost:5000/api/events/user/${user.id || user._id}`);
            const data = await res.json();
            setEvents(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/events', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...newEvent, user: user.id || user._id })
            });
            if (res.ok) {
                fetchEvents();
                setIsModalOpen(false);
                setNewEvent({ title: '', type: 'Wedding', date: '', location: '', budget: '' });
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="events-view">
            <div className="view-header">
                <h2>My Events</h2>
                <button className="add-event-btn" onClick={() => setIsModalOpen(true)}>
                    <Plus size={18} /> Plan New Event
                </button>
            </div>

            {loading ? (
                <div className="loading">Loading your events...</div>
            ) : events.length > 0 ? (
                <div className="events-grid">
                    {events.map(event => (
                        <motion.div
                            key={event._id}
                            className="event-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="event-date-badge">
                                <span className="month">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                                <span className="day">{new Date(event.date).getDate()}</span>
                            </div>
                            <div className="event-card-content">
                                <h3>{event.title}</h3>
                                <div className="event-meta">
                                    <span><Tag size={14} /> {event.type}</span>
                                    <span><MapPin size={14} /> {event.location}</span>
                                </div>
                                <div className="event-footer">
                                    <span className={`status-pill ${event.status.toLowerCase().replace(' ', '-')}`}>
                                        {event.status}
                                    </span>
                                    <span className="budget">₹{event.budget?.toLocaleString()}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            ) : (
                <div className="no-events">
                    <h3>No events yet</h3>
                    <p>Start planning your first event today!</p>
                </div>
            )}

            <AnimatePresence>
                {isModalOpen && (
                    <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                        <motion.div
                            className="modal-content"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="modal-header">
                                <h3>Create New Event</h3>
                                <button onClick={() => setIsModalOpen(false)}>×</button>
                            </div>
                            <form onSubmit={handleCreateEvent}>
                                <div className="form-group">
                                    <label>Event Title</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. My Wedding, 25th Anniversary"
                                        value={newEvent.title}
                                        onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Event Type</label>
                                        <select
                                            value={newEvent.type}
                                            onChange={e => setNewEvent({ ...newEvent, type: e.target.value })}
                                        >
                                            <option>Wedding</option>
                                            <option>Birthday</option>
                                            <option>Corporate</option>
                                            <option>Concert</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Date</label>
                                        <input
                                            type="date"
                                            value={newEvent.date}
                                            onChange={e => setNewEvent({ ...newEvent, date: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Location</label>
                                    <input
                                        type="text"
                                        placeholder="City or Venue Name"
                                        value={newEvent.location}
                                        onChange={e => setNewEvent({ ...newEvent, location: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Total Budget (Est. ₹)</label>
                                    <input
                                        type="number"
                                        placeholder="500000"
                                        value={newEvent.budget}
                                        onChange={e => setNewEvent({ ...newEvent, budget: e.target.value })}
                                    />
                                </div>
                                <button type="submit" className="submit-btn">Create Event</button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MyEvents;

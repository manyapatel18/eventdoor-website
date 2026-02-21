import { motion } from 'framer-motion';
import { Search, Filter, ArrowLeftRight, Star } from 'lucide-react';
import Silk from './Silk';
import './About.css';
import eventImage from '../assets/hero1.jpg'; // Reusing the event image

const About = () => {
    return (
        <section id="about-us" className="about-container section">
            <div className="about-background">
                <Silk
                    speed={2.6}
                    scale={0.5}
                    color="#020617" // New Obsidian Black
                    noiseIntensity={0}
                    rotation={0.7}
                />
            </div>

            <div className="about-content-wrapper">
                <motion.div
                    className="about-text-section"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h2 className="about-title">Where Vision Meets Precision</h2>
                    <p className="about-description">
                        Planning an event shouldn't feel like a second job. At EventDoor, we saw the frustration of hidden vendor pricing and scattered communication. We decided to fix it. Our platform simplifies the 'noise' of event management into a streamlined, filterable experience. We don’t just manage events; we give you back your time.
                    </p>

                    <div className="about-features">
                        <div className="feature-item">
                            <div className="feature-icon"><Search size={24} /></div>
                            <div className="feature-text">
                                <h4>Intelligent Search</h4>
                                <p>Discover curated venues and vendors tailored to your unique requirements.</p>
                            </div>
                        </div>

                        <div className="feature-item">
                            <div className="feature-icon"><Filter size={24} /></div>
                            <div className="feature-text">
                                <h4>Precision Filtering</h4>
                                <p>Cut through the noise with advanced filters for budget, location, and services.</p>
                            </div>
                        </div>

                        <div className="feature-item">
                            <div className="feature-icon"><ArrowLeftRight size={24} /></div>
                            <div className="feature-text">
                                <h4>Seamless Comparison</h4>
                                <p>Side-by-side comparisons of pricing and packages for total transparency.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="about-image-section"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="circle-image-container">
                        <img src={eventImage} alt="Exciting Event" className="circle-image" />
                        <motion.div
                            className="floating-badge"
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <Star size={20} fill="#FFD700" color="#FFD700" />
                            <span>Premium Choice</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;

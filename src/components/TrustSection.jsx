import { motion } from 'framer-motion';
import './TrustSection.css';

const TrustSection = () => {
    const brands = [
        "UTKARSH AUDIO VISUAL", "KETUL LIGHT & SOUND", "WHITE LILLY EVENTS", "LIVE VISUAL",
        "RARE ROOTS", "REFLECTION EVENTS", "LIVE CONSOLE", "STELLAR CONCEPT",
        "UTKARSH SERVICES", "DHRUV COMMUNICATION", "PATEL CATERORS", "A TO Z EVENT SOLUTION"
    ];

    // Duplicate the array for seamless looping
    const displayBrands = [...brands, ...brands];

    return (
        <section id="vendors" className="trust-section">
            <div className="trust-container">
                <motion.div
                    className="trust-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <p className="trust-label">TRUSTED BY INDUSTRY LEADERS</p>
                </motion.div>

                <div className="marquee-wrapper">
                    <div className="marquee-mask-left"></div>
                    <div className="marquee-mask-right"></div>

                    <motion.div
                        className="marquee-content"
                        animate={{
                            x: [0, -1920] // Adjust based on content width
                        }}
                        transition={{
                            duration: 35,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    >
                        {displayBrands.map((brand, index) => (
                            <div key={index} className="logo-card">
                                <span className="brand-logo-text">{brand}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default TrustSection;

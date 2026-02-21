import { motion } from 'framer-motion';
import { Filter, Share2, LayoutDashboard, ArrowRight } from 'lucide-react';
import './Ecosystem.css';

const Ecosystem = () => {
    const services = [
        {
            title: "Smart Filtering",
            description: "Advanced algorithms to distill thousands of options into your perfect event matches.",
            icon: <Filter className="service-icon-svg" />,
            accent: "purple"
        },
        {
            title: "Vendor Marketplace",
            description: "Access a verified network of top-tier professionals seamlessly connected in one grid.",
            icon: <Share2 className="service-icon-svg" />,
            accent: "navy"
        },
        {
            title: "Centralized Dashboard",
            description: "Your command center for every detail, providing total transparency and real-time control.",
            icon: <LayoutDashboard className="service-icon-svg" />,
            accent: "purple"
        }
    ];

    return (
        <section id="services" className="ecosystem-section">
            <div className="data-nodes-bg">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className={`data-node node-${i}`}
                        animate={{
                            y: [0, -30, 0],
                            x: [0, 15, 0],
                            rotate: [0, 360],
                            opacity: [0.3, 0.6, 0.3]
                        }}
                        transition={{
                            duration: 10 + i * 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                ))}
            </div>

            <div className="ecosystem-content">
                <motion.div
                    className="ecosystem-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h2 className="ecosystem-title">Our Digital Ecosystem</h2>
                    <p className="ecosystem-subtitle">Engineering the future of event management through digital excellence.</p>
                </motion.div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className={`service-card ${service.accent}-accent`}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ y: -10 }}
                        >
                            <div className="service-icon-wrapper">
                                {service.icon}
                            </div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-description">{service.description}</p>
                            <button className="service-btn">
                                Explore Component <ArrowRight size={16} />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Ecosystem;

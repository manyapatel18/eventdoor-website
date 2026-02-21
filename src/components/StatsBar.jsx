import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';
import './StatsBar.css';

const Counter = ({ value, duration = 2 }) => {
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => {
        const num = Math.floor(latest);
        if (value.includes('k')) return (latest / 1000).toFixed(1) + 'k+';
        if (value.includes('%')) return num + '%';
        return num + '+';
    });

    const ref = useRef(null);
    const inView = useInView(ref, { once: true });

    useEffect(() => {
        if (inView) {
            const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
            const finalValue = value.includes('k') ? numericValue * 1000 : numericValue;

            const controls = animate(count, finalValue, {
                duration: duration,
                ease: [0.16, 1, 0.3, 1]
            });
            return controls.stop;
        }
    }, [inView, value, count, duration]);

    return <motion.h3 ref={ref} className="stat-value">{rounded}</motion.h3>;
};

const StatsBar = () => {
    const stats = [
        { label: "Successful Events", value: "1.2k" },
        { label: "Verified Vendors", value: "450" },
        { label: "User Satisfaction", value: "98%" }
    ];

    return (
        <section className="stats-section">
            <div className="stats-header">
                <motion.h2
                    className="stats-main-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    Driven by Data. Defined by Results.
                </motion.h2>
            </div>
            <div className="stats-container">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        className="stat-item"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <Counter value={stat.value} />
                        <p className="stat-label">{stat.label}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default StatsBar;

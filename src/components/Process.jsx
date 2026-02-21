import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ShieldCheck, Search, Scale, CheckCircle2 } from 'lucide-react';
import { useRef } from 'react';
import './Process.css';

const StepIcon = ({ icon, index, smoothProgress }) => {
    // Each icon lights up when the scroll progress reaches its specific range
    const threshold = 0.25 * index;
    const glow = useTransform(
        smoothProgress,
        [threshold - 0.12, threshold, threshold + 0.12],
        ["rgba(59, 130, 246, 0.05)", "rgba(59, 130, 246, 0.6)", "rgba(59, 130, 246, 0.15)"]
    );
    const scale = useTransform(
        smoothProgress,
        [threshold - 0.12, threshold, threshold + 0.12],
        [1, 1.15, 1]
    );

    return (
        <motion.div
            className="step-icon-box"
            style={{
                backgroundColor: glow,
                scale: scale,
                boxShadow: useTransform(smoothProgress, [threshold - 0.08, threshold, threshold + 0.08], ["0 0 0px #3b82f6", "0 0 30px rgba(59, 130, 246, 0.4)", "0 0 5px #3b82f6"])
            }}
        >
            {icon}
        </motion.div>
    );
};

const Process = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start 70%", "end 30%"] // Wider range for smoother experience
    });

    // Smoother spring settings
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 40,
        damping: 30,
        mass: 1.5,
        restDelta: 0.001
    });

    const steps = [
        {
            title: "Join the Platform",
            description: "Secure login and encrypted profiles ensure your event data remains private and protected from day one.",
            icon: <ShieldCheck size={32} />,
            detail: "Zero-Knowledge Security"
        },
        {
            title: "Explore & Filter",
            description: "Navigate a massive directory using our smart-layer search to find vendors that match your exact specs.",
            icon: <Search size={32} />,
            detail: "Smart Search Layer"
        },
        {
            title: "Analyze & Compare",
            description: "View side-by-side breakdowns of pricing and services. No hidden fees, just pure transparency for confident decisions.",
            icon: <Scale size={32} />,
            detail: "Data-Driven Decisions"
        },
        {
            title: "Digital Booking",
            description: "Finalize contracts and bookings with a single click. Streamlined execution that puts you in total control.",
            icon: <CheckCircle2 size={32} />,
            detail: "Instant Execution"
        }
    ];

    return (
        <section id="workflow" className="process-section" ref={sectionRef}>
            <div className="process-container">
                <motion.div
                    className="process-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <span className="process-badge">Workflow</span>
                    <h2 className="process-title">Engineered for Efficiency</h2>
                </motion.div>

                <div className="timeline-wrapper">
                    <div className="timeline-bg-line" />
                    <motion.div
                        className="drawing-line glow-path"
                        style={{ scaleY: smoothProgress, originY: 0 }}
                    />

                    <div className="process-steps">
                        {steps.map((step, index) => (
                            <div key={index} className="process-step-item">
                                <div className="step-number-container">
                                    <motion.div
                                        className="step-dot"
                                        style={{
                                            backgroundColor: useTransform(smoothProgress, [0.25 * index - 0.05, 0.25 * index], ["#1e1e24", "#7c3aed"]),
                                            boxShadow: useTransform(smoothProgress, [0.25 * index - 0.05, 0.25 * index], ["0 0 0px #7c3aed", "0 0 20px rgba(124, 58, 237, 0.5)"])
                                        }}
                                    />
                                    <div className="step-number">0{index + 1}</div>
                                </div>
                                <motion.div
                                    className="step-card"
                                    initial={{ opacity: 0.2, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ margin: "-100px" }}
                                    transition={{ duration: 1, ease: "easeOut" }}
                                >
                                    <StepIcon icon={step.icon} index={index} smoothProgress={smoothProgress} />
                                    <div className="step-content">
                                        <span className="step-detail">{step.detail}</span>
                                        <h3 className="step-title">{step.title}</h3>
                                        <p className="step-description">{step.description}</p>
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;

import "./Footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Brand */}
                <div className="footer-brand">
                    <div className="footer-logo">
                        <span className="logo-icon">E</span>
                        <span className="logo-text">EventDoor</span>
                    </div>
                    <p className="footer-description">
                        EventDoor is a centralized event management platform that helps users plan, manage, and organize events efficiently by connecting them with verified vendors and services.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="footer-column">
                    <h4>Quick Links</h4>
                    <ul>
                        <li>Home</li>
                        <li>Services</li>
                        <li>About Us</li>
                        <li>Trusted Companies</li>
                        <li>Dashboard</li>
                        <li>Explore Vendors</li>
                    </ul>
                </div>

                {/* For Users (NEW COLUMN) */}
                <div className="footer-column">
                    <h4>For Users</h4>
                    <ul>
                        <li>Create Event</li>
                        <li>My Events</li>
                        <li>Compare Vendors</li>
                        <li>Saved Vendors</li>
                        <li>Login / Register</li>
                    </ul>
                </div>

                {/* Vendor Portal */}
                <div className="footer-column">
                    <h4>Vendor Portal</h4>
                    <ul>
                        <li>Become a Vendor</li>
                        <li>Vendor Dashboard</li>
                        <li>Manage Services</li>
                        <li>Partner With Us</li>
                    </ul>
                </div>

                {/* Contact */}
                <div className="footer-column">
                    <h4>Contact Us</h4>
                    <ul className="footer-contact">
                        <li>📧 eventdoor692@gmail.com</li>
                        <li>📞 +91 98980 46666</li>
                    </ul>
                </div>
            </div>

            {/* Bottom */}
            <div className="footer-bottom">
                © {new Date().getFullYear()} EventDoor. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;

import { useState, useRef, useEffect } from "react";
import { Menu, X, User, LogOut, LayoutDashboard, Settings } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

const Navbar = ({ onOpenAuth }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [dropdownRef]);

    const handleLogout = () => {
        logout();
        setIsDropdownOpen(false);
        navigate("/");
    };

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const scrollToSection = (id) => {
        if (location.pathname !== '/') {
            navigate('/', { state: { scrollTo: id } });
            setIsMenuOpen(false);
            return;
        }

        const element = document.getElementById(id);
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
            setIsMenuOpen(false);
        }
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Logo */}
                <div className="navbar-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                    <div className="logo-icon">E</div>
                    <span className="logo-text">EventDoor</span>
                </div>

                {/* Nav Links */}
                <ul className={`navbar-links ${isMenuOpen ? "mobile-open" : ""}`}>
                    <li onClick={() => scrollToSection('home')}>Home</li>
                    <li onClick={() => scrollToSection('services')}>Services</li>
                    <li onClick={() => scrollToSection('about-us')}>About Us</li>
                    <li onClick={() => scrollToSection('vendors')}>Trusted Companies</li>
                    <li>
                        <Link to="/explore-vendors" onClick={() => setIsMenuOpen(false)} style={{ textDecoration: 'none', color: 'inherit' }}>
                            Explore Vendors
                        </Link>
                    </li>
                    {user && (
                        <li className="mobile-only" onClick={() => { navigate('/dashboard'); setIsMenuOpen(false); }}>Dashboard</li>
                    )}

                    {user ? (
                        <li className="mobile-only" onClick={handleLogout}>Logout</li>
                    ) : (
                        <li className="mobile-only">
                            <button className="register-btn mobile" onClick={() => { onOpenAuth("signup"); setIsMenuOpen(false); }}>
                                Register
                            </button>
                        </li>
                    )}
                </ul>

                {/* Auth Button */}
                <div className="navbar-actions">
                    {user ? (
                        <div className="user-dropdown-container" ref={dropdownRef}>
                            <div
                                className="user-greeting"
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            >
                                <span>Hey, {user && user.name ? user.name.split(' ')[0] : 'User'} 👋</span>
                            </div>

                            {isDropdownOpen && (
                                <div className="user-dropdown-menu desktop-only">
                                    <div
                                        className="dropdown-item"
                                        onClick={() => {
                                            navigate('/dashboard');
                                            setIsDropdownOpen(false);
                                        }}
                                    >
                                        <LayoutDashboard size={16} />
                                        Dashboard
                                    </div>
                                    <div
                                        className="dropdown-item logout"
                                        onClick={handleLogout}
                                    >
                                        <LogOut size={16} />
                                        Logout
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <button className="register-btn desktop-only" style={{ background: 'transparent', boxShadow: 'none', border: '1px solid rgba(255,255,255,0.2)' }} onClick={() => onOpenAuth("login")}>Login</button>
                            <button className="register-btn desktop-only" onClick={() => onOpenAuth("signup")}>Register</button>
                        </>
                    )}

                    {/* Mobile Menu Toggle */}
                    <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

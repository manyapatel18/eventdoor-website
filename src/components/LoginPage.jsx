import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Chrome, Twitter, ShieldCheck, Mail, ArrowLeft } from "lucide-react";
import "./LoginPage.css";

const LoginPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("login"); // 'login' or 'signup'
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    const [formData, setFormData] = useState({
        fullname: "",
        email: "",
        password: "",
        role: "user",
        city: "Mumbai",
        otp: ""
    });

    const [otpSent, setOtpSent] = useState(false);

    useEffect(() => {
        if (location.pathname === "/register") {
            setActiveTab("signup");
        } else {
            setActiveTab("login");
        }
        setError("");
        setSuccessMsg("");
        setOtpSent(false);
    }, [location.pathname]);

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleRoleSelect = (role) => {
        setFormData(prev => ({ ...prev, role }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccessMsg("");

        let endpoint = "";
        let body = {};

        if (activeTab === "login") {
            if (!otpSent) {
                endpoint = "/api/auth/login";
                body = { email: formData.email, password: formData.password };
            } else {
                endpoint = "/api/auth/login-with-otp";
                body = { email: formData.email, otp: formData.otp };
            }
        } else {
            endpoint = "/api/auth/signup";
            body = {
                name: formData.fullname,
                email: formData.email,
                password: formData.password,
                role: formData.role
            };
        }

        try {
            const response = await fetch(`http://localhost:5000${endpoint}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Something went wrong.");
            }

            if (data.requireOtp) {
                setOtpSent(true);
                setSuccessMsg("✓ Password Verified. Please enter the OTP sent to your email.");
                setLoading(false);
                return;
            }

            if (data.token) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));
                setSuccessMsg("Login successful! Redirecting...");
                setTimeout(() => {
                    navigate("/dashboard");
                    window.location.reload();
                }, 1000);
            } else if (activeTab === 'signup') {
                setSuccessMsg("Registration successful! You can now login.");
                setActiveTab("login");
            }

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // --- RENDER OTP SCREEN ---
    if (otpSent && activeTab === 'login') {
        return (
            <div className="login-page-container">
                <div className="login-card scale-in-center" style={{ flexDirection: 'column', padding: '40px', maxWidth: '500px', height: 'auto', textAlign: 'center' }}>
                    <div className="brand-content" style={{ marginBottom: '20px' }}>
                        <div className="brand-logo" style={{ margin: '0 auto 15px', width: '60px', height: '60px' }}>
                            <span style={{ fontSize: '30px' }}>E</span>
                        </div>
                        <h1 style={{ fontSize: '24px' }}>Verify Identity</h1>
                    </div>

                    <div style={{ background: '#eff6ff', padding: '15px', borderRadius: '12px', marginBottom: '25px', border: '1px solid #bfdbfe' }}>
                        <ShieldCheck size={32} color="#3b82f6" style={{ margin: '0 auto 10px' }} />
                        <p style={{ color: '#1e40af', fontSize: '14px', fontWeight: '500' }}>
                            We've sent a 6-digit code to:<br />
                            <strong style={{ fontSize: '16px' }}>{formData.email}</strong>
                        </p>
                    </div>

                    {error && <div className="auth-error-msg">{error}</div>}
                    {successMsg && <div className="auth-success-msg">{successMsg}</div>}

                    <form onSubmit={handleSubmit} className="login-form-body" style={{ gap: '20px' }}>
                        <div className="minimal-input">
                            <label style={{ textAlign: 'left', color: '#3b82f6' }}>ENTER 6-DIGIT OTP</label>
                            <input
                                id="otp"
                                type="text"
                                value={formData.otp}
                                onChange={handleChange}
                                placeholder="0 0 0 0 0 0"
                                required
                                autoFocus
                                maxLength={6}
                                style={{ textAlign: 'center', letterSpacing: '10px', fontSize: '28px', fontWeight: '800', borderBottomColor: '#3b82f6' }}
                            />
                        </div>

                        <button type="submit" className="login-submit-btn" disabled={loading} style={{ width: '100%', padding: '15px' }}>
                            {loading ? "VERIFYING..." : "COMPLETELY SIGN IN"}
                        </button>

                        <div
                            onClick={() => { setOtpSent(false); setError(""); setSuccessMsg(""); }}
                            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', color: '#64748b', fontSize: '14px', cursor: 'pointer', marginTop: '10px' }}
                        >
                            <ArrowLeft size={16} />
                            <span>Go back to password</span>
                        </div>
                    </form>
                </div>
            </div>
        );
    }

    // --- RENDER NORMAL LOGIN/SIGNUP ---
    return (
        <div className="login-page-container">
            <div className="login-card">
                <div className="login-side-pane">
                    <div className="wavy-bg"></div>
                    <div className="brand-content">
                        <div className="brand-logo" onClick={() => navigate("/")}>
                            <span>E</span>
                        </div>
                        <h1>EventDoor</h1>
                        <p>Perfection Delivered</p>
                    </div>
                </div>

                <div className="login-form-pane">
                    <div className="login-header">
                        <div className="login-tabs">
                            <h2 className={activeTab === 'login' ? 'active' : ''} onClick={() => setActiveTab("login")}>Login</h2>
                            <span className="divider">/</span>
                            <h2 className={activeTab === 'signup' ? 'active' : ''} onClick={() => setActiveTab("signup")}>Sign up</h2>
                        </div>
                    </div>

                    {error && <div className="auth-error-msg">{error}</div>}
                    {successMsg && <div className="auth-success-msg">{successMsg}</div>}

                    <form className="login-form-body" onSubmit={handleSubmit}>
                        {activeTab === 'signup' && (
                            <div className="scale-in-center" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div className="role-selector-modern">
                                    <div className={`role-option ${formData.role === 'user' ? 'active' : ''}`} onClick={() => handleRoleSelect('user')}>
                                        <div className="role-dot"></div>
                                        <span>CLIENT</span>
                                    </div>
                                    <div className={`role-option ${formData.role === 'vendor' ? 'active' : ''}`} onClick={() => handleRoleSelect('vendor')}>
                                        <div className="role-dot"></div>
                                        <span>VENDOR</span>
                                    </div>
                                </div>
                                <div className="minimal-input">
                                    <label htmlFor="fullname">YOUR NAME</label>
                                    <input id="fullname" type="text" value={formData.fullname} onChange={handleChange} required />
                                </div>
                            </div>
                        )}

                        <div className="minimal-input">
                            <label htmlFor="email">EMAIL ADDRESS</label>
                            <input id="email" type="email" value={formData.email} onChange={handleChange} required />
                        </div>

                        <div className="minimal-input">
                            <label htmlFor="password">PASSWORD</label>
                            <input id="password" type="password" value={formData.password} onChange={handleChange} required />
                            {activeTab === 'login' && <span className="forgot-text">Forgot?</span>}
                        </div>

                        <div className="login-actions">
                            <button type="submit" className="login-submit-btn" disabled={loading}>
                                {loading ? 'WAIT...' : activeTab === 'login' ? 'CONTINUE' : 'SIGN UP'}
                            </button>

                            <div className="social-login-minimal">
                                <span>Login with</span>
                                <div className="social-btns">
                                    <Chrome size={20} color="#ea4335" />
                                    <Twitter size={20} color="#1da1f2" />
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;

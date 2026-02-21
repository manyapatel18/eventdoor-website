import React, { useState, useEffect } from "react";
import { User, Briefcase, Mail, Lock, Eye, EyeOff, ArrowRight, X, Sparkles, AlertCircle, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

const Auth = ({ isOpen, onClose, initialTab = "login" }) => {
    const { login, register, forgotPassword, verifyOTP, resetPasswordWithOTP, loginWithOTP } = useAuth();
    const [activeTab, setActiveTab] = useState(initialTab);
    const [showPassword, setShowPassword] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        fullname: "",
        email: "",
        password: "",
        role: "user"
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const [resetStep, setResetStep] = useState("email"); // email, otp, reset
    const [otp, setOtp] = useState("");
    const [loginOtpSent, setLoginOtpSent] = useState(false);
    const [newPassword, setNewPassword] = useState("");

    useEffect(() => {
        if (isOpen) {
            setActiveTab(initialTab);
            resetAllStates();
        }
    }, [isOpen, initialTab]);

    useEffect(() => {
        resetAllStates();
    }, [activeTab]);

    const resetAllStates = () => {
        setError("");
        setSuccessMsg("");
        setResetStep("email");
        setOtp("");
        setNewPassword("");
        setFormData({
            fullname: "",
            email: "",
            password: "",
            role: "user"
        });
        setShowPassword(false);
        setLoginOtpSent(false);
    };

    const generateStrongPassword = () => {
        const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
        let pwd = "";
        // Ensure at least one of each required type
        pwd += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random() * 26)];
        pwd += "abcdefghijklmnopqrstuvwxyz"[Math.floor(Math.random() * 26)];
        pwd += "0123456789"[Math.floor(Math.random() * 10)];
        pwd += "!@#$%^&*()_+"[Math.floor(Math.random() * 12)];

        for (let i = 0; i < 8; i++) {
            pwd += chars[Math.floor(Math.random() * chars.length)];
        }
        // Shuffle
        pwd = pwd.split('').sort(() => 0.5 - Math.random()).join('');
        setFormData(prev => ({ ...prev, password: pwd }));
        setShowPassword(true);
    };

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleRoleSelect = (role) => {
        setFormData(prev => ({ ...prev, role }));
    };

    const validatePassword = (pwd) => {
        // Validation regex
        const hasUpper = /[A-Z]/.test(pwd);
        const hasLower = /[a-z]/.test(pwd);
        const hasNumber = /\d/.test(pwd);
        const hasSpecial = /[@$!%*?&]/.test(pwd);
        const isLongEnough = pwd.length >= 8;
        return { hasUpper, hasLower, hasNumber, hasSpecial, isLongEnough };
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccessMsg("");

        try {
            if (activeTab === "login") {
                if (!loginOtpSent) {
                    const data = await login(formData.email, formData.password);
                    if (data && data.requireOtp) {
                        setLoginOtpSent(true);
                        setSuccessMsg(data.message || "Please enter the OTP sent to your email.");
                        return;
                    }
                    onClose();
                } else {
                    await loginWithOTP(formData.email, otp);
                    onClose();
                }
            } else if (activeTab === "signup") {
                const checks = validatePassword(formData.password);
                if (!checks.isLongEnough || !checks.hasUpper || !checks.hasLower || !checks.hasNumber || !checks.hasSpecial) {
                    throw new Error("Password does not meet complexity requirements.");
                }

                await register({
                    name: formData.fullname,
                    email: formData.email,
                    password: formData.password,
                    role: formData.role
                });
                onClose();
            } else if (activeTab === "forgot") {
                if (resetStep === "email") {
                    const data = await forgotPassword(formData.email);
                    setSuccessMsg(data.message || "OTP has been sent to your email.");
                    setResetStep("otp");
                } else if (resetStep === "otp") {
                    await verifyOTP(formData.email, otp);
                    setSuccessMsg("OTP verified. Set your new password.");
                    setResetStep("reset");
                } else if (resetStep === "reset") {
                    const checks = validatePassword(newPassword);
                    if (!checks.isLongEnough || !checks.hasUpper || !checks.hasLower || !checks.hasNumber || !checks.hasSpecial) {
                        throw new Error("Password does not meet complexity requirements.");
                    }

                    await resetPasswordWithOTP(formData.email, otp, newPassword);
                    setSuccessMsg("Password reset successfully. You can now login.");
                    setTimeout(() => {
                        setActiveTab("login");
                        resetAllStates();
                    }, 2000);
                }
            }
        } catch (err) {
            console.error(err);
            setError(typeof err === 'string' ? err : (err.response?.data?.message || err.message || "Authentication failed"));
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    const pwdChecks = validatePassword(formData.password);
    const pwdStrength = Object.values(pwdChecks).filter(Boolean).length;
    const pwdColor = pwdStrength < 3 ? '#ef4444' : pwdStrength < 5 ? '#eab308' : '#22c55e';

    return (
        <div className="auth-overlay" onClick={onClose}>
            <div className="auth-card premium-style" onClick={(e) => e.stopPropagation()}>
                <button className="auth-close-btn" onClick={onClose}><X size={20} /></button>

                <div className="auth-brand">
                    <div className="brand-icon">E</div>
                    <h3>EventDoor</h3>
                </div>

                <div className="auth-header">
                    <h2>
                        {activeTab === "login" ? "Welcome Back" : activeTab === "signup" ? "Create Account" : "Reset Password"}
                    </h2>
                    <p>
                        {activeTab === "login" ? "Access your dashboard and events" :
                            activeTab === "signup" ? "Join the network of premium events" : "Enter your email to restore access"}
                    </p>
                </div>

                {activeTab !== "forgot" && (
                    <div className="auth-tabs">
                        <button className={`auth-tab ${activeTab === "login" ? "active" : ""}`} onClick={() => setActiveTab("login")}>Login</button>
                        <button className={`auth-tab ${activeTab === "signup" ? "active" : ""}`} onClick={() => setActiveTab("signup")}>Sign Up</button>
                    </div>
                )}

                {error && <div className="auth-msg error"><AlertCircle size={14} style={{ display: 'inline', marginRight: 5 }} /> {error}</div>}
                {successMsg && <div className="auth-msg success"><CheckCircle size={14} style={{ display: 'inline', marginRight: 5 }} /> {successMsg}</div>}

                <form className="auth-form" onSubmit={handleSubmit}>

                    {activeTab === "signup" && (
                        <div className="role-selection">
                            <label className="section-label">I am joining as a...</label>
                            <div className="role-cards">
                                <div className={`role-card ${formData.role === 'user' ? 'active' : ''}`} onClick={() => handleRoleSelect('user')}>
                                    <User size={24} />
                                    <span>Client</span>
                                </div>
                                <div className={`role-card ${formData.role === 'vendor' ? 'active' : ''}`} onClick={() => handleRoleSelect('vendor')}>
                                    <Briefcase size={24} />
                                    <span>Vendor</span>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="form-inputs">
                        {activeTab === "signup" && (
                            <div className="input-field">
                                <label>Full Name</label>
                                <div className="input-wrapper">
                                    <User size={18} className="field-icon" />
                                    <input id="fullname" type="text" placeholder="John Doe" value={formData.fullname} onChange={handleChange} required />
                                </div>
                            </div>
                        )}

                        <div className="input-field">
                            <label>Email Address</label>
                            <div className="input-wrapper">
                                <Mail size={18} className="field-icon" />
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="name@domain.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    disabled={activeTab === "forgot" && resetStep !== "email"}
                                />
                            </div>
                        </div>

                        {activeTab === "login" && loginOtpSent && (
                            <div className="input-field scale-in">
                                <label>Verification Code (OTP)</label>
                                <div className="input-wrapper" style={{ borderColor: '#8b5cf6' }}>
                                    <CheckCircle size={18} className="field-icon" style={{ color: '#8b5cf6' }} />
                                    <input
                                        type="text"
                                        placeholder="Enter 6-digit code"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        maxLength={6}
                                        required
                                        autoFocus
                                        style={{ letterSpacing: '4px', fontWeight: 'bold' }}
                                    />
                                </div>
                                <div className="otp-feedback" style={{ fontSize: '11px', color: '#64748b', marginTop: '5px', display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Check your email</span>
                                    <button type="button" onClick={() => setLoginOtpSent(false)} style={{ background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', padding: 0 }}>Back to password</button>
                                </div>
                            </div>
                        )}

                        {activeTab === "forgot" && resetStep === "otp" && (
                            <div className="input-field">
                                <label>Enter 6-Digit OTP</label>
                                <div className="input-wrapper">
                                    <CheckCircle size={18} className="field-icon" />
                                    <input
                                        type="text"
                                        placeholder="123456"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        maxLength={6}
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        {activeTab === "forgot" && resetStep === "reset" && (
                            <div className="input-field">
                                <label>New Password</label>
                                <div className="input-wrapper">
                                    <Lock size={18} className="field-icon" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="••••••••"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        required
                                    />
                                    <button type="button" className="pwd-toggle" onClick={() => setShowPassword(!showPassword)}>
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeTab !== "forgot" && !loginOtpSent && (
                            <div className="input-field">
                                <div className="label-flex" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <label>Password</label>
                                    {activeTab === "signup" && (
                                        <button type="button" className="action-link" onClick={generateStrongPassword} style={{ background: 'none', border: 'none', color: '#8b5cf6', fontSize: '11px', fontWeight: '700', cursor: 'pointer', textTransform: 'uppercase' }}>
                                            <Sparkles size={12} style={{ marginRight: '4px' }} /> Suggest Strong
                                        </button>
                                    )}
                                </div>
                                <div className="input-wrapper">
                                    <Lock size={18} className="field-icon" />
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />
                                    <button type="button" className="pwd-toggle" onClick={() => setShowPassword(!showPassword)}>
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                {activeTab === "signup" && formData.password && (
                                    <>
                                        <div className="password-strength">
                                            <div className="progress-bar" style={{ width: `${(pwdStrength / 5) * 100}%`, background: pwdColor }}></div>
                                        </div>
                                        <div className="strength-text" style={{ color: pwdColor }}>
                                            {pwdStrength < 3 ? "Weak Password" : pwdStrength < 5 ? "Medium Strength" : "Strong Password"}
                                        </div>
                                        <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>
                                            Must have: Upper, Lower, Number, Special Char
                                        </div>
                                    </>
                                )}
                            </div>
                        )}
                    </div>

                    {activeTab === "login" && (
                        <div className="forgot-password-link">
                            <button type="button" onClick={() => setActiveTab("forgot")}>Forgot Password?</button>
                        </div>
                    )}

                    <button type="submit" className="auth-submit-btn" disabled={loading}>
                        {loading ? "Processing..." : (
                            <>
                                {activeTab === "login" ? (loginOtpSent ? "Verify & Sign In" : "Sign In") :
                                    activeTab === "signup" ? "Create Account" :
                                        resetStep === "email" ? "Send OTP" :
                                            resetStep === "otp" ? "Verify OTP" : "Reset Password"}
                                <ArrowRight size={18} />
                            </>
                        )}
                    </button>

                    {activeTab !== 'forgot' ? (
                        <div className="auth-footer-prompt">
                            {activeTab === "login" ? (
                                <p>New to EventDoor? <span onClick={() => setActiveTab("signup")}>Sign up now</span></p>
                            ) : (
                                <p>Already have an account? <span onClick={() => setActiveTab("login")}>Log in</span></p>
                            )}
                        </div>
                    ) : (
                        <div className="auth-footer-prompt">
                            <p>Remembered your password? <span onClick={() => setActiveTab("login")}>Back to Login</span></p>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default Auth;

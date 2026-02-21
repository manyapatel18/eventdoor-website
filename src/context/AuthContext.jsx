import React, { createContext, useReducer, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const getSafeUser = () => {
    try {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    } catch (e) {
        return null;
    }
};

const initialState = {
    token: localStorage.getItem('token'),
    isAuthenticated: !!localStorage.getItem('token'),
    loading: !!localStorage.getItem('token'),
    user: getSafeUser(),
    shortlist: []
};

const authReducer = (state, action) => {
    switch (action.type) {
        case 'USER_LOADED':
            localStorage.setItem('user', JSON.stringify(action.payload));
            return {
                ...state,
                isAuthenticated: true,
                loading: false,
                user: action.payload,
                shortlist: action.payload.shortlistedVendors || []
            };
        case 'REGISTER_SUCCESS':
        case 'LOGIN_SUCCESS':
            localStorage.setItem('token', action.payload.token);
            localStorage.setItem('user', JSON.stringify(action.payload.user));
            return {
                ...state,
                token: action.payload.token,
                user: action.payload.user,
                isAuthenticated: true,
                loading: false
            };
        case 'REGISTER_FAIL':
        case 'AUTH_ERROR':
        case 'LOGIN_FAIL':
        case 'LOGOUT':
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            return {
                ...state,
                token: null,
                isAuthenticated: false,
                loading: false,
                user: null,
                shortlist: []
            };
        case 'UPDATE_PROFILE':
            const updatedUser = { ...state.user, ...action.payload };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            return {
                ...state,
                user: updatedUser
            };
        case 'UPDATE_SHORTLIST':
            return {
                ...state,
                shortlist: action.payload
            };
        default:
            return state;
    }
};

export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);

    // Load User
    const loadUser = async () => {
        const token = localStorage.getItem('token');
        if (token) {
            setAuthToken(token);
        } else {
            dispatch({ type: 'AUTH_ERROR' });
            return;
        }

        try {
            const res = await axios.get('http://localhost:5000/api/auth/me');
            dispatch({
                type: 'USER_LOADED',
                payload: res.data
            });
        } catch (err) {
            console.error("Load user error", err);
            dispatch({ type: 'AUTH_ERROR' });
        }
    };

    useEffect(() => {
        if (state.token) {
            loadUser();
        } else {
            // If no token, we are definitely not loading anymore
            dispatch({ type: 'AUTH_ERROR' });
        }
    }, [state.token]);

    // Register User
    const register = async (formData) => {
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        };

        try {
            const res = await axios.post('http://localhost:5000/api/auth/signup', formData, config);
            dispatch({
                type: 'REGISTER_SUCCESS',
                payload: res.data
            });
            // Token is now in localStorage and state, useEffect will trigger loadUser
        } catch (err) {
            dispatch({
                type: 'REGISTER_FAIL',
                payload: err.response?.data?.message || "Registration failed"
            });
            throw err;
        }
    };

    // Login User - Step 1: Password Verification
    const login = async (email, password) => {
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        };

        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { email, password }, config);

            // If the server requires OTP, return the response to the component
            if (res.data.requireOtp) {
                return res.data;
            }

            dispatch({
                type: 'LOGIN_SUCCESS',
                payload: res.data
            });
            return res.data;
        } catch (err) {
            dispatch({
                type: 'LOGIN_FAIL',
                payload: err.response?.data?.message || "Login failed"
            });
            throw err;
        }
    };

    // Login User - Step 2: OTP Verification
    const loginWithOTP = async (email, otp) => {
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        };

        try {
            const res = await axios.post('http://localhost:5000/api/auth/login-with-otp', { email, otp }, config);
            dispatch({
                type: 'LOGIN_SUCCESS',
                payload: res.data
            });
            return res.data;
        } catch (err) {
            dispatch({
                type: 'LOGIN_FAIL',
                payload: err.response?.data?.message || "Verify OTP failed"
            });
            throw err;
        }
    };

    // Logout
    const logout = () => dispatch({ type: 'LOGOUT' });

    // Update Profile
    const updateProfile = async (formData) => {
        try {
            const res = await axios.put('http://localhost:5000/api/auth/me', formData);
            dispatch({
                type: 'UPDATE_PROFILE',
                payload: res.data
            });
            return res.data;
        } catch (err) {
            console.error(err);
            throw err;
        }
    };

    // Change Password (for logged in users)
    const changePassword = async (passwordData) => {
        try {
            await axios.put('http://localhost:5000/api/auth/password', passwordData);
        } catch (err) {
            console.error(err);
            throw err;
        }
    };

    // Forgot Password - Step 1: Send OTP
    const forgotPassword = async (email) => {
        try {
            const res = await axios.post('http://localhost:5000/api/auth/forgot-password', { email });
            return res.data;
        } catch (err) {
            console.error(err);
            throw err.response?.data?.message || "Error sending OTP";
        }
    };

    // Forgot Password - Step 2: Verify OTP
    const verifyOTP = async (email, otp) => {
        try {
            const res = await axios.post('http://localhost:5000/api/auth/verify-otp', { email, otp });
            return res.data;
        } catch (err) {
            console.error(err);
            throw err.response?.data?.message || "Invalid OTP";
        }
    };

    // Forgot Password - Step 3: Reset Password
    const resetPasswordWithOTP = async (email, otp, password) => {
        try {
            const res = await axios.put('http://localhost:5000/api/auth/reset-password-otp', { email, otp, password });
            return res.data;
        } catch (err) {
            console.error(err);
            throw err.response?.data?.message || "Error resetting password";
        }
    };

    // Add to Shortlist
    const addToShortlist = async (vendorId) => {
        try {
            const res = await axios.post(`http://localhost:5000/api/auth/shortlist/${vendorId}`);
            dispatch({
                type: 'UPDATE_SHORTLIST',
                payload: res.data
            });
        } catch (err) {
            console.error(err);
            throw err;
        }
    };

    // Remove from Shortlist
    const removeFromShortlist = async (vendorId) => {
        try {
            const res = await axios.delete(`http://localhost:5000/api/auth/shortlist/${vendorId}`);
            dispatch({
                type: 'UPDATE_SHORTLIST',
                payload: res.data
            });
        } catch (err) {
            console.error(err);
            throw err;
        }
    };

    return (
        <AuthContext.Provider
            value={{
                token: state.token,
                isAuthenticated: state.isAuthenticated,
                loading: state.loading,
                user: state.user,
                shortlist: state.shortlist,
                register,
                login,
                loginWithOTP,
                logout,
                updateProfile,
                changePassword,
                forgotPassword,
                verifyOTP,
                resetPasswordWithOTP,
                addToShortlist,
                removeFromShortlist
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

// utils/setAuthToken.js helper embedded here for simplicity or can be separate
const setAuthToken = token => {
    if (token) {
        axios.defaults.headers.common['x-auth-token'] = token;
    } else {
        delete axios.defaults.headers.common['x-auth-token'];
    }
};

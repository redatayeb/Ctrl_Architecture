import { createContext, useState, useContext, useEffect } from 'react';
import api from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage on load
        const storedUser = localStorage.getItem('voter_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (voterId) => {
        try {
            const response = await api.get(ENDPOINTS.VOTERS.GET(voterId));
            const voterData = response.data;
            setUser(voterData);
            localStorage.setItem('voter_user', JSON.stringify(voterData));
            return { success: true };
        } catch (error) {
            console.error("Login failed", error);
            return { success: false, message: error.response?.data?.message || "Login failed" };
        }
    };

    const register = async (name, cin, email) => {
        try {
            const response = await api.post(ENDPOINTS.VOTERS.REGISTER, { name, cin, email });
            const newVoter = response.data;
            // Auto login after register
            setUser(newVoter);
            localStorage.setItem('voter_user', JSON.stringify(newVoter));
            return { success: true, user: newVoter };
        } catch (error) {
            console.error("Registration failed", error);
            return { success: false, message: error.response?.data?.message || "Registration failed" };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('voter_user');
    };

    const refreshUser = async () => {
        if (user?.id) {
            try {
                const response = await api.get(ENDPOINTS.VOTERS.GET(user.id));
                const voterData = response.data;
                setUser(voterData);
                localStorage.setItem('voter_user', JSON.stringify(voterData));
            } catch (error) {
                console.error("Refresh failed", error);
            }
        }
    }

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

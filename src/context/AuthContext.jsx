import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Mock Login Function
    const login = (username, password) => {
        // Admin Login
        if (username === 'admin' && password === 'admin123') {
            const userData = { id: 'admin', role: 'admin', name: 'Super Admin' };
            setUser(userData);
            setIsAuthenticated(true);
            return { success: true, role: 'admin' };
        }

        // Tenant 1 Login
        if (username === 'tenant1' && password === 'pass') {
            const userData = { id: 't1', role: 'tenant', name: 'Muscle Factory', tenantId: 't1' };
            setUser(userData);
            setIsAuthenticated(true);
            return { success: true, role: 'tenant' };
        }

        // Tenant 2 Login
        if (username === 'tenant2' && password === 'pass') {
            const userData = { id: 't2', role: 'tenant', name: 'Fit Life Gym', tenantId: 't2' };
            setUser(userData);
            setIsAuthenticated(true);
            return { success: true, role: 'tenant' };
        }

        return { success: false, message: 'Invalid credentials' };
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

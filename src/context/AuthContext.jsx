import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Load auth state from localStorage on mount
    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
            const userData = JSON.parse(savedUser);
            setUser(userData);
            setIsAuthenticated(true);
        }
    }, []);

    const login = (email, password, role = "user") => {
        // Mock user database - in production, this would be an API call
        const validUsers = [
            { email: "user@example.com", password: "password", role: "user", name: "User Demo" },
            { email: "admin@techstore.com", password: "admin123", role: "admin", name: "Admin" },
        ];

        // Find user with matching email and password
        const foundUser = validUsers.find(
            (u) => u.email === email && u.password === password && u.role === role
        );

        if (!foundUser) {
            // Invalid credentials
            return false;
        }

        // Valid credentials - create user session
        const userData = {
            email: foundUser.email,
            role: foundUser.role,
            name: foundUser.name,
        };

        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem("user", JSON.stringify(userData));
        return true;
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem("user");
    };

    const checkAuth = () => {
        return isAuthenticated;
    };

    const hasRole = (role) => {
        return user?.role === role;
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated,
                login,
                logout,
                checkAuth,
                hasRole,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

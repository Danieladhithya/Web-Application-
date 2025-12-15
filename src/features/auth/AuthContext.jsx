import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const USERS = [
    { id: 'admin', name: 'Admin User', role: 'admin', email: 'admin@graphene.com', password: 'admin123' },
    { id: 'clinician', name: 'Dr. Sarah Smith', role: 'clinician', email: 'sarah@graphene.com', password: 'clinician123' },
    { id: 'patient1', name: 'John Doe', role: 'user', email: 'john@graphene.com', password: 'patient123' },
];

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [registeredUsers, setRegisteredUsers] = useState([]);

    useEffect(() => {
        // Check local storage for persisted session
        const storedUser = localStorage.getItem('graphene_auth_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        // Load registered users from localStorage
        const storedRegisteredUsers = localStorage.getItem('graphene_registered_users');
        if (storedRegisteredUsers) {
            setRegisteredUsers(JSON.parse(storedRegisteredUsers));
        }

        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Check both default users and registered users
        const allUsers = [...USERS, ...registeredUsers];
        const foundUser = allUsers.find(u => u.email === email && u.password === password);

        if (foundUser) {
            const userSession = {
                id: foundUser.id,
                name: foundUser.name,
                role: foundUser.role,
                email: foundUser.email
            };
            setUser(userSession);
            localStorage.setItem('graphene_auth_user', JSON.stringify(userSession));
            return { success: true };
        }
        return { success: false, error: 'Invalid email or password' };
    };

    const register = (name, email, password, role = 'user') => {
        // Check if email already exists
        const allUsers = [...USERS, ...registeredUsers];
        if (allUsers.find(u => u.email === email)) {
            return { success: false, error: 'Email already registered' };
        }

        // Create new user
        const newUser = {
            id: `user_${Date.now()}`,
            name,
            email,
            password,
            role
        };

        const updatedUsers = [...registeredUsers, newUser];
        setRegisteredUsers(updatedUsers);
        localStorage.setItem('graphene_registered_users', JSON.stringify(updatedUsers));

        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('graphene_auth_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}

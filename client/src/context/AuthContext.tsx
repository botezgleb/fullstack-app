import { createContext, useContext, useEffect, useState } from "react";

interface AuthContextType {
    isAuth: boolean;
    login: (token: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [isAuth, setIsAuth] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            setIsAuth(true);
        }
    }, []);

    const login = (token: string) => {
        localStorage.setItem("token", token);
        setIsAuth(true);
    }

    const logout = () => {
        localStorage.removeItem("token");
        setIsAuth(false);
    }

    return (
        <AuthContext.Provider value={{ isAuth, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("Ошибка авторизации");
    }

    return context;
}
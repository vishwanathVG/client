import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const removeToken = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("tokenExpiry");
        setIsAuthenticated(false);
    };

    useEffect(() => {
        const token = localStorage.getItem('accessToken');
        const expiry = localStorage.getItem("tokenExpiry");
        if (token && expiry) {
            const now = new Date().getTime();

            if (now >= expiry) {
                // Token has expired, clear it
                removeToken();
            } else {
                // Token is valid, set a timeout to expire it
                setTimeout(removeToken, expiry - now);
                setIsAuthenticated(true);
                setLoading(false);
            }
        } else {
            setIsAuthenticated(false);
            setLoading(false);
        }
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    const login = (data, tokenExpiryDuration = 900) => {
        axios.post(
            "http://localhost:5000/login",
            data,
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }

        )
            .then((response) => {
                const expiry = new Date().getTime() + tokenExpiryDuration * 1000;
                localStorage.setItem("accessToken", response.data.access_token);
                localStorage.setItem("tokenExpiry", expiry);

                setIsAuthenticated(true)
                navigate('/home');

                // Set a timeout to remove the token when it expires
                setTimeout(removeToken, tokenExpiryDuration * 1000);

            })
            .catch((error) => {
                console.error("Error:", error);
            });
    };

    const logout = () => {
        // Get the JWT token from localStorage
        const token = localStorage.getItem('accessToken');

        // Make the logout API request only if the token exists
        if (!token) {
            console.error("No token found");
            return;
        }

        axios.post("http://localhost:5000/logout",
            {},
            {
                headers: {
                    'Authorization': `Bearer ${token}`,  // Attach the JWT token in the Authorization header
                    'Content-Type': 'application/json'    // Ensure content-type is set if required
                }
            })
            .then((response) => {
                removeToken();
                // Redirect to the login page after logout
                navigate("/login");
            })
            .catch((error) => {
                console.error("Error:", error);
            });
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

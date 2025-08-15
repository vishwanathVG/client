import React, { useContext, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from './Context';

const Logout = () => {
    const { logout } = useContext(AuthContext)

    useEffect(() => {
        logout(); // Call logout only once on mount
    }, [logout]);

    return <Navigate to="/login" />;
};

export default Logout
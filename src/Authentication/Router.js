import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Users from './Users';
import Register from './Register';
import Login from './Login';
import Logout from './Logout';

import { AuthContext } from './Context';

import "bootstrap/dist/css/bootstrap.min.css";
import './Layout.css'


const RoutesConfig = () => {
    const { isAuthenticated, logout } = useContext(AuthContext);

    return (
        <>
            <Routes>
                <Route path="/" element={<Navigate to={isAuthenticated ? "/users" : "/login"} />} />
                <Route path="/users" element={isAuthenticated ? <Users /> : <Navigate to="/login" />} />
                <Route path="/register" element={isAuthenticated ? <Navigate to="/home" /> : <Register />} />
                <Route path="/login" element={isAuthenticated ? <Navigate to="/home" /> : <Login />} />
                <Route path="/logout" element={<Logout />} />
            </Routes>
        </>
    );
};

export default RoutesConfig;

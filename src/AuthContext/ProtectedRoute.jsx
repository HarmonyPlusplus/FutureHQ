import React from 'react'
import { useContext } from 'react'
import { AuthContext } from './AuthContext'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({ children }) => {
    const {user} = useContext(AuthContext);
    const token = localStorage.getItem('token');
    if (!user || !token) {
        return <Navigate to="/signup" replace/>
    }

  return children;
}

export default ProtectedRoute

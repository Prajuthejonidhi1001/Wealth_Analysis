import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  // Check if user is already logged in when the app loads
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email, password) => {
    try {
      setError(null);
      const res = await axios.post(`http://localhost:5000/apis/v1/auth/login`, { email, password });
      setIsAuthenticated(true);
      setUser(res.data.user);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      localStorage.setItem('token', res.data.token);
      return true;
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
      return false;
    }
  };

  const signup = async (email, password, name) => {
    try {
      setError(null);
      const res = await axios.post(`http://localhost:5000/apis/v1/auth/signup`, { email, password, name });
      setIsAuthenticated(true);
      setUser(res.data.user);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      localStorage.setItem('token', res.data.token);
      return true;
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed");
      return false;
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, signup, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
};
"use client";

import React, { createContext, useState, useContext, useEffect } from 'react';
import { fetchFromAPI } from '@/lib/api';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from token on mount
  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const userData = await fetchFromAPI('users/me', { ignoreErrors: [401] });
          if (userData && !userData.error) {
            setUser(userData);
          } else {
            // Token might be invalid or expired
            localStorage.removeItem('token');
          }
        } catch (error) {
          if (error.status === 401) {
            console.log("Session expired or invalid token. Clearing auth.");
          } else {
            console.error("UserContext: Failed to load user", error);
          }
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };

    checkUser();
  }, []);

  const login = async (role) => {
    setLoading(true);
    try {
      const userData = await fetchFromAPI('users/me');
      if (userData && !userData.error) {
        setUser(userData);
        return userData;
      }
    } catch (error) {
      console.error("Login failed to fetch user", error);
    } finally {
      setLoading(false);
    }
    return null;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <UserContext.Provider value={{ user, setUser, loading, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
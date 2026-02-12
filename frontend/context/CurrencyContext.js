"use client";

import React, { createContext, useState, useContext, useEffect } from 'react';

const CurrencyContext = createContext();

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState('LKR');
  const [rates, setRates] = useState({
    LKR: 1,
    USD: 0.0033, // Example rate: 1 LKR = 0.0033 USD (approx 300 LKR = 1 USD)
    EUR: 0.0030, // Example rate
  });

  // Persist currency selection
  useEffect(() => {
    const savedCurrency = localStorage.getItem('currency');
    if (savedCurrency) {
      setCurrency(savedCurrency);
    }
  }, []);

  const changeCurrency = (newCurrency) => {
    setCurrency(newCurrency);
    localStorage.setItem('currency', newCurrency);
  };

  const formatPrice = (amountInLKR) => {
    if (amountInLKR === undefined || amountInLKR === null) return '';
    
    const rate = rates[currency] || 1;
    const converted = amountInLKR * rate;

    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
    }).format(converted);
  };

  return (
    <CurrencyContext.Provider value={{ currency, changeCurrency, formatPrice, rates }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};

"use client";

import React from 'react';
import { useCurrency } from '@/context/CurrencyContext';

const CurrencySelector = () => {
    const { currency, changeCurrency } = useCurrency();

    return (
        <div className="relative inline-block text-left">
            <select
                value={currency}
                onChange={(e) => changeCurrency(e.target.value)}
                className="block w-full px-3 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 hover:bg-gray-50 cursor-pointer"
                aria-label="Select Currency"
            >
                <option value="LKR">LKR (Rs)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
            </select>
        </div>
    );
};

export default CurrencySelector;

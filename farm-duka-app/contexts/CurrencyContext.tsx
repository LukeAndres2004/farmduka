import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'KES' | 'ZAR' | 'NGN' | 'GHS' | 'UGX' | 'TZS' | 'RWF' | 'JPY' | 'CNY' | 'AUD' | 
  'EGP' | 'MAD' | 'DZD' | 'TND' | 'LYD' | 'ETB' | 'XOF' | 'XAF' | 'MZN' | 'ZMW' | 
  'BWP' | 'NAD' | 'SZL' | 'LSL' | 'MWK' | 'AED' | 'SAR' | 'QAR' | 'OMR' | 'KWD' | 
  'BHD' | 'JOD' | 'ILS' | 'LBP' | 'SYP' | 'IQD';

interface Currency {
  code: CurrencyCode;
  name: string;
  symbol: string;
  flag: string;
  rate: number; // Exchange rate relative to INR (1 INR = rate in this currency)
}

interface CurrencyContextType {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => Promise<void>;
  currencies: Currency[];
  convertPrice: (price: number) => string;
  getCurrencySymbol: () => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currency, setCurrencyState] = useState<CurrencyCode>('INR');

  // Currency data with exchange rates (as of common rates, you can update these)
  const currencies: Currency[] = [
    { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳', rate: 1 },
    { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸', rate: 0.012 },
    { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺', rate: 0.011 },
    { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧', rate: 0.0095 },
    { code: 'KES', name: 'Kenyan Shilling', symbol: 'KSh', flag: '🇰🇪', rate: 1.54 },
    { code: 'ZAR', name: 'South African Rand', symbol: 'R', flag: '🇿🇦', rate: 0.22 },
    { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', flag: '🇳🇬', rate: 18.5 },
    { code: 'GHS', name: 'Ghanaian Cedi', symbol: 'GH₵', flag: '🇬🇭', rate: 0.19 },
    { code: 'UGX', name: 'Ugandan Shilling', symbol: 'USh', flag: '🇺🇬', rate: 44.2 },
    { code: 'TZS', name: 'Tanzanian Shilling', symbol: 'TSh', flag: '🇹🇿', rate: 31.5 },
    { code: 'RWF', name: 'Rwandan Franc', symbol: 'FRw', flag: '🇷🇼', rate: 16.3 },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵', rate: 1.85 },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳', rate: 0.087 },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺', rate: 0.018 },
    
    // African Currencies
    { code: 'EGP', name: 'Egyptian Pound', symbol: 'E£', flag: '🇪🇬', rate: 0.59 },
    { code: 'MAD', name: 'Moroccan Dirham', symbol: 'DH', flag: '🇲🇦', rate: 0.12 },
    { code: 'DZD', name: 'Algerian Dinar', symbol: 'DA', flag: '🇩🇿', rate: 1.62 },
    { code: 'TND', name: 'Tunisian Dinar', symbol: 'DT', flag: '🇹🇳', rate: 0.038 },
    { code: 'LYD', name: 'Libyan Dinar', symbol: 'LD', flag: '🇱🇾', rate: 0.058 },
    { code: 'ETB', name: 'Ethiopian Birr', symbol: 'Br', flag: '🇪🇹', rate: 1.48 },
    { code: 'XOF', name: 'West African CFA Franc', symbol: 'CFA', flag: '🌍', rate: 7.3 },
    { code: 'XAF', name: 'Central African CFA Franc', symbol: 'FCFA', flag: '🌍', rate: 7.3 },
    { code: 'MZN', name: 'Mozambican Metical', symbol: 'MT', flag: '🇲🇿', rate: 0.77 },
    { code: 'ZMW', name: 'Zambian Kwacha', symbol: 'ZK', flag: '🇿🇲', rate: 0.33 },
    { code: 'BWP', name: 'Botswana Pula', symbol: 'P', flag: '🇧🇼', rate: 0.16 },
    { code: 'NAD', name: 'Namibian Dollar', symbol: 'N$', flag: '🇳🇦', rate: 0.22 },
    { code: 'SZL', name: 'Swazi Lilangeni', symbol: 'L', flag: '🇸🇿', rate: 0.22 },
    { code: 'LSL', name: 'Lesotho Loti', symbol: 'L', flag: '🇱🇸', rate: 0.22 },
    { code: 'MWK', name: 'Malawian Kwacha', symbol: 'MK', flag: '🇲🇼', rate: 20.8 },
    
    // Middle Eastern Currencies
    { code: 'AED', name: 'UAE Dirham', symbol: 'AED', flag: '🇦🇪', rate: 0.044 },
    { code: 'SAR', name: 'Saudi Riyal', symbol: 'SR', flag: '🇸🇦', rate: 0.045 },
    { code: 'QAR', name: 'Qatari Riyal', symbol: 'QR', flag: '🇶🇦', rate: 0.044 },
    { code: 'OMR', name: 'Omani Rial', symbol: 'OMR', flag: '🇴🇲', rate: 0.0046 },
    { code: 'KWD', name: 'Kuwaiti Dinar', symbol: 'KD', flag: '🇰🇼', rate: 0.0037 },
    { code: 'BHD', name: 'Bahraini Dinar', symbol: 'BD', flag: '🇧🇭', rate: 0.0045 },
    { code: 'JOD', name: 'Jordanian Dinar', symbol: 'JD', flag: '🇯🇴', rate: 0.0085 },
    { code: 'ILS', name: 'Israeli Shekel', symbol: '₪', flag: '🇮🇱', rate: 0.044 },
    { code: 'LBP', name: 'Lebanese Pound', symbol: 'LL', flag: '🇱🇧', rate: 1075 },
    { code: 'SYP', name: 'Syrian Pound', symbol: 'LS', flag: '🇸🇾', rate: 30.2 },
    { code: 'IQD', name: 'Iraqi Dinar', symbol: 'IQD', flag: '🇮🇶', rate: 15.7 },
  ];

  useEffect(() => {
    loadCurrency();
  }, []);

  const loadCurrency = async () => {
    try {
      const savedCurrency = await AsyncStorage.getItem('@currency');
      if (savedCurrency && currencies.find(c => c.code === savedCurrency)) {
        setCurrencyState(savedCurrency as CurrencyCode);
      }
    } catch (error) {
      console.error('Error loading currency:', error);
    }
  };

  const setCurrency = async (code: CurrencyCode) => {
    try {
      await AsyncStorage.setItem('@currency', code);
      setCurrencyState(code);
    } catch (error) {
      console.error('Error saving currency:', error);
    }
  };

  const convertPrice = (price: number): string => {
    const currencyData = currencies.find(c => c.code === currency);
    if (!currencyData) return `₹${price}`;

    const convertedPrice = price * currencyData.rate;
    
    // Format based on currency
    if (currency === 'JPY' || currency === 'UGX' || currency === 'TZS' || currency === 'RWF') {
      // These currencies typically don't use decimals
      return `${currencyData.symbol}${Math.round(convertedPrice).toLocaleString()}`;
    } else {
      return `${currencyData.symbol}${convertedPrice.toFixed(2)}`;
    }
  };

  const getCurrencySymbol = (): string => {
    const currencyData = currencies.find(c => c.code === currency);
    return currencyData?.symbol || '₹';
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        currencies,
        convertPrice,
        getCurrencySymbol,
      }}
    >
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

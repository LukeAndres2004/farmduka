import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Address {
  id: string;
  name: string; // Label like "Home", "Farm", "Office"
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

interface AddressContextType {
  addresses: Address[];
  addAddress: (address: Omit<Address, 'id'>) => Promise<void>;
  updateAddress: (id: string, updates: Partial<Address>) => Promise<void>;
  deleteAddress: (id: string) => Promise<void>;
  setDefaultAddress: (id: string) => Promise<void>;
  getDefaultAddress: () => Address | undefined;
}

const AddressContext = createContext<AddressContextType | undefined>(undefined);

export const AddressProvider = ({ children }: { children: ReactNode }) => {
  const [addresses, setAddresses] = useState<Address[]>([]);

  useEffect(() => {
    loadAddresses();
  }, []);

  useEffect(() => {
    saveAddresses();
  }, [addresses]);

  const loadAddresses = async () => {
    try {
      const addressesJson = await AsyncStorage.getItem('@addresses');
      if (addressesJson) {
        setAddresses(JSON.parse(addressesJson));
      }
    } catch (error) {
      console.error('Error loading addresses:', error);
    }
  };

  const saveAddresses = async () => {
    try {
      await AsyncStorage.setItem('@addresses', JSON.stringify(addresses));
    } catch (error) {
      console.error('Error saving addresses:', error);
    }
  };

  const addAddress = async (addressData: Omit<Address, 'id'>) => {
    const newAddress: Address = {
      id: Date.now().toString(),
      ...addressData,
    };

    // If this is the first address or marked as default, set it as default
    if (addresses.length === 0 || newAddress.isDefault) {
      setAddresses((prev) => [
        ...prev.map((addr) => ({ ...addr, isDefault: false })),
        newAddress,
      ]);
    } else {
      setAddresses((prev) => [...prev, newAddress]);
    }
  };

  const updateAddress = async (id: string, updates: Partial<Address>) => {
    setAddresses((prev) =>
      prev.map((addr) => {
        if (addr.id === id) {
          return { ...addr, ...updates };
        }
        return addr;
      })
    );
  };

  const deleteAddress = async (id: string) => {
    const addressToDelete = addresses.find((addr) => addr.id === id);
    const remainingAddresses = addresses.filter((addr) => addr.id !== id);

    // If deleting the default address and there are other addresses, set the first one as default
    if (addressToDelete?.isDefault && remainingAddresses.length > 0) {
      remainingAddresses[0].isDefault = true;
    }

    setAddresses(remainingAddresses);
  };

  const setDefaultAddress = async (id: string) => {
    setAddresses((prev) =>
      prev.map((addr) => ({
        ...addr,
        isDefault: addr.id === id,
      }))
    );
  };

  const getDefaultAddress = (): Address | undefined => {
    return addresses.find((addr) => addr.isDefault);
  };

  return (
    <AddressContext.Provider
      value={{
        addresses,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        getDefaultAddress,
      }}
    >
      {children}
    </AddressContext.Provider>
  );
};

export const useAddress = () => {
  const context = useContext(AddressContext);
  if (!context) {
    throw new Error('useAddress must be used within an AddressProvider');
  }
  return context;
};

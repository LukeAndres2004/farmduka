import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Language = 'en' | 'sw';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => Promise<void>;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    loadLanguage();
  }, []);

  const loadLanguage = async () => {
    try {
      const savedLang = await AsyncStorage.getItem('@language');
      if (savedLang === 'en' || savedLang === 'sw') {
        setLanguageState(savedLang);
      }
    } catch (error) {
      console.error('Error loading language:', error);
    }
  };

  const setLanguage = async (lang: Language) => {
    try {
      await AsyncStorage.setItem('@language', lang);
      setLanguageState(lang);
    } catch (error) {
      console.error('Error saving language:', error);
    }
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Translations
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Common
    'home': 'Home',
    'browse': 'Browse',
    'cart': 'Cart',
    'orders': 'Orders',
    'profile': 'Profile',
    'search': 'Search',
    'cancel': 'Cancel',
    'ok': 'OK',
    'yes': 'Yes',
    'no': 'No',
    'success': 'Success',
    'error': 'Error',
    
    // Home Page
    'your_farm_partner': 'Your Farm Input Partner',
    'monsoon_sale': 'Monsoon Sale',
    'off_urea_dap': '20% off Urea & DAP',
    'categories': 'Categories',
    'seeds': 'Seeds',
    'fertilizers': 'Fertilizers',
    'pesticides': 'Pesticides',
    'tractors': 'Tractors',
    'tools': 'Tools',
    'featured_products': 'Featured Products',
    'add_to_cart': 'Add to Cart',
    'bulk_discount': 'Bulk Discount',
    'emi_available': 'EMI Available',
    
    // Browse Page
    'search_products': 'Search products...',
    'sort_by_price': 'Sort by Price',
    'brand': 'Brand',
    'crop_type': 'Crop Type',
    'organic': 'Organic',
    'no_products_found': 'No products found',
    'try_adjusting_search': 'Try adjusting your search or filters',
    
    // Cart Page
    'your_cart_empty': 'Your cart is empty',
    'add_products_to_start': 'Add some farm products to get started!',
    'browse_products': 'Browse Products',
    'price_details': 'Price Details',
    'subtotal': 'Subtotal',
    'bulk_discount_label': 'Bulk Discount',
    'delivery_fee': 'Delivery Fee',
    'free': 'FREE',
    'total': 'Total',
    'emi_summary': 'EMI Summary',
    'pay_monthly': 'Pay ₹{amount}/month for {months} months',
    'for_selected_items': 'For selected items (₹{total})',
    'free_delivery_days': 'Free delivery in {days} days',
    'cod_available': 'Cash on Delivery available',
    'proceed_to_pay': 'Proceed to Pay',
    'added_to_cart': '{product} added to cart!',
    
    // Orders Page
    'my_orders': 'My Orders',
    'delivered': 'Delivered',
    'in_transit': 'In Transit',
    'cancelled': 'Cancelled',
    'total_amount': 'Total Amount',
    'payment': 'Payment',
    'cod': 'COD',
    'prepaid': 'Prepaid',
    'delivered_on': 'Delivered on {date}',
    'expected_by': 'Expected by {date}',
    'cancelled_on': 'Cancelled on {date}',
    'reorder': 'Reorder',
    'view_details': 'View Details',
    'track_order': 'Track Order',
    
    // Profile Page
    'farmer_id': 'Farmer ID',
    'edit_profile': 'Edit Profile',
    'account': 'Account',
    'saved_addresses': 'Saved Addresses',
    'notifications': 'Notifications',
    'preferences': 'Preferences',
    'language': 'Language',
    'english': 'English',
    'kiswahili': 'Kiswahili',
    'support': 'Support',
    'help_support': 'Help & Support',
    'terms_conditions': 'Terms & Conditions',
    'privacy_policy': 'Privacy Policy',
    'version': 'FarmDuka Version 1.0.0',
    'copyright': '© 2024 FarmDuka. All rights reserved.',
    'logout': 'Logout',
    'logout_confirm': 'Are you sure you want to logout?',
    
    // Auth
    'welcome_back': 'Welcome Back!',
    'sign_in_continue': 'Sign in to continue',
    'email': 'Email',
    'password': 'Password',
    'forgot_password': 'Forgot Password?',
    'login': 'Login',
    'or': 'OR',
    'dont_have_account': "Don't have an account? ",
    'sign_up': 'Sign Up',
    'demo_credentials': 'Demo Credentials:',
    'create_account': 'Create Account',
    'join_farmduka': 'Join FarmDuka today',
    'full_name': 'Full Name',
    'phone_number': 'Phone Number',
    'confirm_password': 'Confirm Password',
    'by_signing_up': 'By signing up, you agree to our ',
    'already_have_account': 'Already have an account? ',
    'fill_all_fields': 'Please fill in all fields',
    'valid_email': 'Please enter a valid email address',
    'valid_phone': 'Please enter a valid phone number',
    'password_length': 'Password must be at least 6 characters',
    'passwords_not_match': 'Passwords do not match',
    'account_created': 'Account created successfully!',
    'invalid_credentials': 'Invalid email or password',
  },
  sw: {
    // Common
    'home': 'Nyumbani',
    'browse': 'Tafuta',
    'cart': 'Kikapu',
    'orders': 'Maagizo',
    'profile': 'Wasifu',
    'search': 'Tafuta',
    'cancel': 'Ghairi',
    'ok': 'Sawa',
    'yes': 'Ndio',
    'no': 'Hapana',
    'success': 'Mafanikio',
    'error': 'Kosa',
    
    // Home Page
    'your_farm_partner': 'Mshirika Wako wa Pembejeo za Kilimo',
    'monsoon_sale': 'Uuzaji wa Mvua',
    'off_urea_dap': 'Punguzo la 20% kwa Urea na DAP',
    'categories': 'Jamii',
    'seeds': 'Mbegu',
    'fertilizers': 'Mbolea',
    'pesticides': 'Dawa za Wadudu',
    'tractors': 'Mitambo',
    'tools': 'Zana',
    'featured_products': 'Bidhaa Maarufu',
    'add_to_cart': 'Ongeza Kikапuni',
    'bulk_discount': 'Punguzo la Wingi',
    'emi_available': 'EMI Inapatikana',
    
    // Browse Page
    'search_products': 'Tafuta bidhaa...',
    'sort_by_price': 'Panga kwa Bei',
    'brand': 'Chapa',
    'crop_type': 'Aina ya Mazao',
    'organic': 'Asili',
    'no_products_found': 'Hakuna bidhaa zilizopatikana',
    'try_adjusting_search': 'Jaribu kubadilisha utafutaji au vichujio',
    
    // Cart Page
    'your_cart_empty': 'Kikapu chako ni tupu',
    'add_products_to_start': 'Ongeza bidhaa za kilimo ili kuanza!',
    'browse_products': 'Tazama Bidhaa',
    'price_details': 'Maelezo ya Bei',
    'subtotal': 'Jumla Ndogo',
    'bulk_discount_label': 'Punguzo la Wingi',
    'delivery_fee': 'Ada ya Usafirishaji',
    'free': 'BURE',
    'total': 'Jumla',
    'emi_summary': 'Muhtasari wa EMI',
    'pay_monthly': 'Lipa ₹{amount}/mwezi kwa miezi {months}',
    'for_selected_items': 'Kwa bidhaa zilizochaguliwa (₹{total})',
    'free_delivery_days': 'Usafirishaji bure ndani ya siku {days}',
    'cod_available': 'Kulipa wakati wa kufika kunapatikana',
    'proceed_to_pay': 'Endelea Kulipa',
    'added_to_cart': '{product} imeongezwa kwenye kikapu!',
    
    // Orders Page
    'my_orders': 'Maagizo Yangu',
    'delivered': 'Imefika',
    'in_transit': 'Inasafiri',
    'cancelled': 'Imeghairiwa',
    'total_amount': 'Jumla ya Kiasi',
    'payment': 'Malipo',
    'cod': 'Lipa Ukifika',
    'prepaid': 'Imelipwa',
    'delivered_on': 'Imefika tarehe {date}',
    'expected_by': 'Inatarajiwa tarehe {date}',
    'cancelled_on': 'Imeghairiwa tarehe {date}',
    'reorder': 'Agiza Tena',
    'view_details': 'Ona Maelezo',
    'track_order': 'Fuatilia Agizo',
    
    // Profile Page
    'farmer_id': 'Kitambulisho cha Mkulima',
    'edit_profile': 'Hariri Wasifu',
    'account': 'Akaunti',
    'saved_addresses': 'Anwani Zilizohifadhiwa',
    'notifications': 'Arifa',
    'preferences': 'Mapendeleo',
    'language': 'Lugha',
    'english': 'Kiingereza',
    'kiswahili': 'Kiswahili',
    'support': 'Msaada',
    'help_support': 'Msaada na Usaidizi',
    'terms_conditions': 'Masharti na Hali',
    'privacy_policy': 'Sera ya Faragha',
    'version': 'FarmDuka Toleo 1.0.0',
    'copyright': '© 2024 FarmDuka. Haki zote zimehifadhiwa.',
    'logout': 'Toka',
    'logout_confirm': 'Una uhakika unataka kutoka?',
    
    // Auth
    'welcome_back': 'Karibu Tena!',
    'sign_in_continue': 'Ingia ili kuendelea',
    'email': 'Barua pepe',
    'password': 'Nenosiri',
    'forgot_password': 'Umesahau Nenosiri?',
    'login': 'Ingia',
    'or': 'AU',
    'dont_have_account': 'Huna akaunti? ',
    'sign_up': 'Jiandikishe',
    'demo_credentials': 'Ushahidi wa Jaribio:',
    'create_account': 'Unda Akaunti',
    'join_farmduka': 'Jiunge na FarmDuka leo',
    'full_name': 'Jina Kamili',
    'phone_number': 'Nambari ya Simu',
    'confirm_password': 'Thibitisha Nenosiri',
    'by_signing_up': 'Kwa kujiandikisha, unakubali ',
    'already_have_account': 'Tayari una akaunti? ',
    'fill_all_fields': 'Tafadhali jaza sehemu zote',
    'valid_email': 'Tafadhali weka barua pepe sahihi',
    'valid_phone': 'Tafadhali weka nambari ya simu sahihi',
    'password_length': 'Nenosiri lazima liwe na angalau herufi 6',
    'passwords_not_match': 'Nenosiri hazifanani',
    'account_created': 'Akaunti imeundwa!',
    'invalid_credentials': 'Barua pepe au nenosiri si sahihi',
  },
};

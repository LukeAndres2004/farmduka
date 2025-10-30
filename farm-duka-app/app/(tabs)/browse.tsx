import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Alert,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCurrency } from '@/contexts/CurrencyContext';

export default function BrowseScreen() {
  const router = useRouter();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { convertPrice } = useCurrency();
  const [activeFilter, setActiveFilter] = useState('Sort by Price');
  const [searchQuery, setSearchQuery] = useState('');

  const filters = ['Sort by Price', 'Brand', 'Crop Type', 'Organic'];

  const products = [
    {
      id: 1,
      name: 'BT Cotton Seeds - Premium Quality',
      price: 850,
      unit: 'kg',
      image: undefined,
      bulkDiscount: true,
      emiAvailable: true,
    },
    {
      id: 2,
      name: 'Wheat Seeds Variety DBW-187',
      price: 450,
      unit: 'kg',
      image: undefined,
      bulkDiscount: true,
      emiAvailable: false,
    },
    {
      id: 3,
      name: 'Tomato Hybrid Seeds F1',
      price: 1200,
      unit: 'kg',
      image: undefined,
      bulkDiscount: true,
      emiAvailable: true,
    },
    {
      id: 4,
      name: 'Rice Seeds - Basmati 1121',
      price: 680,
      unit: 'kg',
      image: undefined,
      bulkDiscount: true,
      emiAvailable: false,
    },
    {
      id: 5,
      name: 'Corn Seeds Hybrid',
      price: 550,
      unit: 'kg',
      image: undefined,
      bulkDiscount: false,
      emiAvailable: true,
    },
    {
      id: 6,
      name: 'Sunflower Seeds',
      price: 780,
      unit: 'kg',
      image: undefined,
      bulkDiscount: true,
      emiAvailable: true,
    },
  ];

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      unit: product.unit,
      image: product.image,
      bulkDiscount: product.bulkDiscount,
      emiAvailable: product.emiAvailable,
    });
    Alert.alert('Success', `${product.name} added to cart!`);
  };

  // Filter and sort products
  const getFilteredProducts = () => {
    let filtered = [...products];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort filter
    if (activeFilter === 'Sort by Price') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (activeFilter === 'Brand') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  };

  const filteredProducts = getFilteredProducts();

  const toggleWishlist = (product: typeof products[0]) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      Alert.alert('Removed', `${product.name} removed from wishlist`);
    } else {
      addToWishlist(product);
      Alert.alert('Added', `${product.name} added to wishlist!`);
    }
  };

  const renderProductCard = ({ item, index }: { item: any; index: number }) => (
    <View style={styles.productCard}>
      {/* Wishlist Heart Button */}
      <TouchableOpacity
        style={styles.wishlistButton}
        onPress={() => toggleWishlist(item)}
      >
        <Ionicons
          name={isInWishlist(item.id) ? 'heart' : 'heart-outline'}
          size={20}
          color="#D32F2F"
        />
      </TouchableOpacity>

      <View style={styles.productImagePlaceholder}>
        <Ionicons name="image-outline" size={50} color="#ccc" />
      </View>
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productPrice}>
        {convertPrice(item.price)} /{item.unit}
      </Text>
      <View style={styles.badgeContainer}>
        {item.bulkDiscount && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Bulk Discount</Text>
          </View>
        )}
        {item.emiAvailable && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>EMI Available</Text>
          </View>
        )}
      </View>
      <TouchableOpacity 
        style={styles.addToCartButton}
        onPress={() => handleAddToCart(item)}
      >
        <Ionicons name="cart-outline" size={18} color="#fff" style={{ marginRight: 6 }} />
        <Text style={styles.addToCartText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Seeds</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      {/* Filter Bar */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterBar}
        contentContainerStyle={styles.filterBarContent}
      >
        {filters.map((filter, index) => {
          const isActive = activeFilter === filter;
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.filterChip,
                isActive && styles.filterChipActive,
              ]}
              onPress={() => setActiveFilter(filter)}
            >
              {isActive && index === 0 && (
                <Ionicons name="funnel" size={18} color="#fff" style={{ marginRight: 8 }} />
              )}
              <Text
                style={{
                  color: isActive ? '#fff' : '#2D7A3E',
                  fontSize: 15,
                  fontWeight: '700',
                  letterSpacing: 0.3,
                }}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Product Grid */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProductCard}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.productGrid}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={60} color="#ccc" />
            <Text style={styles.emptyText}>No products found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your search or filters</Text>
          </View>
        }
      />

      {/* Floating Action Button (FAB) */}
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="chatbubble-ellipses" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginLeft: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
  filterBar: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  filterBarContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#2D7A3E',
    backgroundColor: '#fff',
    marginRight: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  filterChipActive: {
    backgroundColor: '#2D7A3E',
    borderColor: '#2D7A3E',
  },
  filterIcon: {
    marginRight: 6,
  },
  filterText: {
    color: '#2D7A3E',
    fontSize: 14,
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  productGrid: {
    padding: 12,
  },
  productCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    margin: 6,
    maxWidth: '48%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    position: 'relative',
  },
  wishlistButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  productImagePlaceholder: {
    width: '100%',
    height: 120,
    backgroundColor: '#D3E4D5',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
    minHeight: 40,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D7A3E',
    marginBottom: 8,
  },
  badgeContainer: {
    flexDirection: 'column',
    marginBottom: 8,
  },
  badge: {
    backgroundColor: '#2D7A3E',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '500',
  },
  addToCartButton: {
    backgroundColor: '#2D7A3E',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
  },
  addToCartText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2D7A3E',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCurrency } from '@/contexts/CurrencyContext';
import { useAppTheme } from '@/contexts/ThemeContext';
import { useTranslation } from 'react-i18next';

export default function HomeScreen() {
  const router = useRouter();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { convertPrice } = useCurrency();
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  const styles = getStyles(colors);
  const categories = ['Seeds', 'Fertilizers', 'Pesticides', 'Tractors', 'Tools'];
  
  const featuredProducts = [
    {
      id: 1,
      name: 'Premium Hybrid Cotton Seeds',
      price: 850,
      unit: 'kg',
      image: undefined,
      bulkDiscount: true,
      emiAvailable: true,
    },
    {
      id: 2,
      name: 'Organic Fertilizer Mix',
      price: 450,
      unit: 'kg',
      image: undefined,
      bulkDiscount: true,
      emiAvailable: false,
    },
  ];

  const handleAddToCart = (product: typeof featuredProducts[0]) => {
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

  const handleCategoryPress = (category: string) => {
    router.push('/browse');
  };

  const toggleWishlist = (product: typeof featuredProducts[0]) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      Alert.alert('Removed', `${product.name} removed from wishlist`);
    } else {
      addToWishlist(product);
      Alert.alert('Added', `${product.name} added to wishlist!`);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="leaf" size={24} color={colors.primary} />
          <Text style={styles.brandName}>FarmDuka</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton} onPress={() => router.push('/browse')}>
            <Ionicons name="search" size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={() => router.push('/wishlist')}>
            <Ionicons name="heart-outline" size={24} color={colors.error} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={() => router.push('/profile')}>
            <Ionicons name="person-circle-outline" size={28} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Promotional Banner */}
        <View style={styles.promoBanner}>
          <Text style={styles.promoTitle}>Monsoon Sale</Text>
          <Text style={styles.promoSubtitle}>20% off Urea & DAP</Text>
          <TouchableOpacity style={styles.shopNowButton}>
            <Text style={styles.shopNowText}>Shop Now</Text>
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesScroll}
          >
            {categories.map((category, index) => (
              <TouchableOpacity 
                key={index} 
                style={styles.categoryChip}
                onPress={() => handleCategoryPress(category)}
              >
                <Text style={styles.categoryText}>{category}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Featured Products */}
        <View style={styles.productsSection}>
          <Text style={styles.sectionTitle}>Featured Products</Text>
          {featuredProducts.map((product) => (
            <View key={product.id} style={styles.productCard}>
              {/* Wishlist Heart Button */}
              <TouchableOpacity
                style={styles.wishlistButton}
                onPress={() => toggleWishlist(product)}
              >
                <Ionicons
                  name={isInWishlist(product.id) ? 'heart' : 'heart-outline'}
                  size={24}
                  color={colors.error}
                />
              </TouchableOpacity>

              <View style={styles.productImagePlaceholder}>
                <Ionicons name="image-outline" size={60} color={colors.border} />
              </View>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productPrice}>{convertPrice(product.price)} /{product.unit}</Text>
              <View style={styles.badgeContainer}>
                {product.bulkDiscount && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>Bulk Discount</Text>
                  </View>
                )}
                {product.emiAvailable && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>EMI Available</Text>
                  </View>
                )}
              </View>
              <TouchableOpacity 
                style={styles.addToCartButton}
                onPress={() => handleAddToCart(product)}
              >
                <Ionicons name="cart-outline" size={20} color="#fff" />
                <Text style={styles.addToCartText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    padding: 4,
  },
  scrollView: {
    flex: 1,
  },
  promoBanner: {
    backgroundColor: colors.primary,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 24,
    borderRadius: 12,
  },
  promoTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.onPrimary,
    marginBottom: 8,
  },
  promoSubtitle: {
    fontSize: 16,
    color: colors.onPrimary,
    marginBottom: 16,
  },
  shopNowButton: {
    backgroundColor: colors.surface,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  shopNowText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 16,
  },
  categoriesSection: {
    marginTop: 24,
    paddingLeft: 16,
    backgroundColor: colors.surface,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: colors.text,
    paddingHorizontal: 16,
  },
  categoriesScroll: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  categoryChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 12,
    backgroundColor: colors.card,
  },
  categoryText: {
    color: colors.text,
    fontWeight: '500',
    fontSize: 14,
  },
  productsSection: {
    marginTop: 24,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  productCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  wishlistButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 6,
    elevation: 2,
  },
  productImagePlaceholder: {
    width: '100%',
    height: 150,
    backgroundColor: colors.surface,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
    color: colors.text,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 4,
  },
  badgeContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  badge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    color: colors.onPrimary,
    fontSize: 12,
    fontWeight: '500',
  },
  addToCartButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 8,
    gap: 8,
  },
  addToCartText: {
    color: colors.onPrimary || '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

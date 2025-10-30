import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCart } from '@/contexts/CartContext';
import { useOrders } from '@/contexts/OrdersContext';
import { useCurrency } from '@/contexts/CurrencyContext';

export default function CartScreen() {
  const router = useRouter();
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, getCartCount, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { convertPrice } = useCurrency();

  const subtotal = getCartTotal();
  const bulkDiscount = Math.floor(subtotal * 0.1);
  const total = subtotal - bulkDiscount;
  const emiItems = cartItems.filter(item => item.emiAvailable);
  const emiTotal = emiItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const emiMonthly = Math.floor(emiTotal / 6);

  const handleProceedToPay = () => {
    if (cartItems.length === 0) {
      Alert.alert('Empty Cart', 'Your cart is empty. Add some products first!');
      return;
    }

    Alert.alert(
      'Select Payment Method',
      'Choose your preferred payment method',
      [
        {
          text: 'Cash on Delivery',
          onPress: () => createOrder('COD'),
        },
        {
          text: 'Pay Now (Prepaid)',
          onPress: () => createOrder('Prepaid'),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  const createOrder = (paymentMethod: 'COD' | 'Prepaid') => {
    // Calculate expected delivery date (3 days from now)
    const expectedDate = new Date();
    expectedDate.setDate(expectedDate.getDate() + 3);
    const formattedExpectedDate = expectedDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    // Create order products array
    const orderProducts = cartItems.map(item => ({
      name: item.name,
      quantity: `${item.quantity} ${item.unit}`,
    }));

    // Create the order
    addOrder({
      products: orderProducts,
      totalAmount: total,
      paymentMethod: paymentMethod,
      expectedDelivery: formattedExpectedDate,
    });

    // Clear the cart
    clearCart();

    // Show success message and navigate to orders
    Alert.alert(
      'Order Placed!',
      `Your order has been placed successfully! Expected delivery by ${formattedExpectedDate}`,
      [
        {
          text: 'View Orders',
          onPress: () => router.push('/(tabs)/orders'),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cart</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Empty Cart State */}
        {cartItems.length === 0 ? (
          <View style={styles.emptyCartContainer}>
            <Ionicons name="cart-outline" size={80} color="#ccc" />
            <Text style={styles.emptyCartTitle}>Your cart is empty</Text>
            <Text style={styles.emptyCartSubtitle}>Add some farm products to get started!</Text>
            <TouchableOpacity 
              style={styles.shopNowButton}
              onPress={() => router.push('/browse')}
            >
              <Text style={styles.shopNowButtonText}>Browse Products</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
        {/* Cart Items */}
        <View style={styles.cartItemsSection}>
          {cartItems.map(item => (
            <View key={item.id} style={styles.cartItemCard}>
              <View style={styles.itemImagePlaceholder}>
                <Ionicons name="image-outline" size={40} color="#ccc" />
              </View>
              <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemWeight}>{item.unit}</Text>
                <Text style={styles.itemPrice}>{convertPrice(item.price)}/{item.unit}</Text>
                {item.emiAvailable && (
                  <View style={styles.emiBadge}>
                    <Text style={styles.emiBadgeText}>EMI Available</Text>
                  </View>
                )}
              </View>
              <View style={styles.quantityControl}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  <Text style={styles.quantityButtonText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.quantityText}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Price Details */}
        <View style={styles.priceDetailsSection}>
          <Text style={styles.sectionTitle}>Price Details</Text>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Subtotal</Text>
            <Text style={styles.priceValue}>{convertPrice(subtotal)}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Bulk Discount (10%)</Text>
            <Text style={styles.discountValue}>-{convertPrice(bulkDiscount)}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Delivery Fee</Text>
            <Text style={styles.freeValue}>FREE</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.priceRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{convertPrice(total)}</Text>
          </View>
        </View>

        {/* EMI Summary */}
        {emiItems.length > 0 && (
          <View style={styles.emiSummarySection}>
            <Text style={styles.emiTitle}>EMI Summary</Text>
            <Text style={styles.emiText}>Pay {convertPrice(emiMonthly)}/month for 6 months</Text>
            <Text style={styles.emiSubtext}>For selected items ({convertPrice(emiTotal)})</Text>
          </View>
        )}

        {/* Delivery Info */}
        <View style={styles.deliveryInfoSection}>
          <Ionicons name="car-outline" size={24} color="#2D7A3E" />
          <View style={styles.deliveryText}>
            <Text style={styles.deliveryMainText}>Free delivery in 3 days</Text>
            <Text style={styles.deliverySubText}>Cash on Delivery available</Text>
          </View>
        </View>

        {/* Proceed to Pay Button */}
        <TouchableOpacity style={styles.proceedButton} onPress={handleProceedToPay}>
          <Text style={styles.proceedButtonText}>Proceed to Pay</Text>
        </TouchableOpacity>

        <View style={styles.bottomSpacer} />
        </>
        )}
      </ScrollView>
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
  placeholder: {
    width: 32,
  },
  scrollView: {
    flex: 1,
  },
  cartItemsSection: {
    padding: 16,
  },
  cartItemCard: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
  },
  itemImagePlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: '#D3E4D5',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  itemWeight: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D7A3E',
    marginBottom: 4,
  },
  emiBadge: {
    backgroundColor: '#2D7A3E',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  emiBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#2D7A3E',
    borderRadius: 8,
    height: 40,
    alignSelf: 'flex-start',
    marginTop: 20,
  },
  quantityButton: {
    width: 36,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  quantityButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2D7A3E',
  },
  quantityText: {
    paddingHorizontal: 16,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  priceDetailsSection: {
    backgroundColor: '#E8F5E9',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  priceLabel: {
    fontSize: 15,
    color: '#666',
  },
  priceValue: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  discountValue: {
    fontSize: 15,
    color: '#2D7A3E',
    fontWeight: '600',
  },
  freeValue: {
    fontSize: 15,
    color: '#2D7A3E',
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#C8E6C9',
    marginVertical: 8,
  },
  totalLabel: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
  },
  emiSummarySection: {
    backgroundColor: '#2D7A3E',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 20,
    borderRadius: 12,
  },
  emiTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  emiText: {
    fontSize: 15,
    color: '#fff',
    marginBottom: 4,
  },
  emiSubtext: {
    fontSize: 13,
    color: '#E8F5E9',
  },
  emiAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  emiSubtitle: {
    fontSize: 14,
    color: '#E8F5E9',
  },
  deliveryInfoSection: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#C8E6C9',
    flexDirection: 'row',
    alignItems: 'center',
  },
  deliveryText: {
    marginLeft: 12,
    flex: 1,
  },
  deliveryMainText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  deliverySubText: {
    fontSize: 13,
    color: '#666',
  },
  proceedButton: {
    backgroundColor: '#2D7A3E',
    marginHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  proceedButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bottomSpacer: {
    height: 20,
  },
  emptyCartContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
    paddingHorizontal: 40,
  },
  emptyCartTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 8,
  },
  emptyCartSubtitle: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  shopNowButton: {
    backgroundColor: '#2D7A3E',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 8,
  },
  shopNowButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

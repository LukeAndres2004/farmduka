import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOrders, OrderStatus } from '@/contexts/OrdersContext';
import { useCurrency } from '@/contexts/CurrencyContext';

interface OrderProduct {
  name: string;
  quantity: string;
}

export default function OrdersScreen() {
  const router = useRouter();
  const { orders } = useOrders();
  const { convertPrice } = useCurrency();

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'delivered':
        return '#2D7A3E';
      case 'in-transit':
        return '#2196F3';
      case 'cancelled':
        return '#D32F2F';
      default:
        return '#666';
    }
  };

  const getStatusText = (status: OrderStatus) => {
    switch (status) {
      case 'delivered':
        return 'Delivered';
      case 'in-transit':
        return 'In Transit';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
        <TouchableOpacity style={styles.profileButton} onPress={() => router.push('/profile')}>
          <Ionicons name="person-circle-outline" size={32} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {orders.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="cube-outline" size={80} color="#ccc" />
            <Text style={styles.emptyTitle}>No orders yet</Text>
            <Text style={styles.emptySubtitle}>
              Start shopping and your orders will appear here!
            </Text>
            <TouchableOpacity
              style={styles.browseButton}
              onPress={() => router.push('/browse')}
            >
              <Text style={styles.browseButtonText}>Browse Products</Text>
            </TouchableOpacity>
          </View>
        ) : (
          orders.map((order) => (
          <View key={order.id} style={styles.orderCard}>
            {/* Order Header */}
            <View style={styles.orderHeader}>
              <View>
                <Text style={styles.orderNumber}>{order.orderNumber}</Text>
                <Text style={styles.orderDate}>{order.orderDate}</Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: getStatusColor(order.status) },
                ]}
              >
                <Text style={styles.statusText}>{getStatusText(order.status)}</Text>
              </View>
            </View>

            {/* Products */}
            <View style={styles.productsSection}>
              {order.products.map((product, index) => (
                <View key={index} style={styles.productItem}>
                  <View style={styles.productIcon}>
                    <Ionicons name="cube-outline" size={20} color="#2D7A3E" />
                  </View>
                  <View style={styles.productInfo}>
                    <Text style={styles.productName}>{product.name}</Text>
                    <Text style={styles.productQuantity}>Qty: {product.quantity}</Text>
                  </View>
                </View>
              ))}
            </View>

            {/* Order Details */}
            <View style={styles.orderDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Total Amount</Text>
                <Text style={styles.detailValue}>{convertPrice(order.totalAmount)}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Payment</Text>
                <Text style={styles.detailValue}>{order.paymentMethod}</Text>
              </View>
            </View>

            {/* Delivery/Expected/Cancelled Date */}
            {order.deliveredDate && (
              <View style={styles.dateInfo}>
                <Ionicons name="location" size={16} color="#666" />
                <Text style={styles.dateText}>Delivered on {order.deliveredDate}</Text>
              </View>
            )}
            {order.expectedDelivery && (
              <View style={styles.dateInfo}>
                <Ionicons name="location" size={16} color="#666" />
                <Text style={styles.dateText}>Expected by {order.expectedDelivery}</Text>
              </View>
            )}
            {order.cancelledDate && (
              <View style={styles.dateInfo}>
                <Ionicons name="close-circle" size={16} color="#D32F2F" />
                <Text style={styles.dateText}>Cancelled on {order.cancelledDate}</Text>
              </View>
            )}

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              {order.status === 'delivered' && (
                <>
                  <TouchableOpacity style={styles.reorderButtonOutlined}>
                    <Text style={styles.reorderButtonOutlinedText}>Reorder</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.viewDetailsButton}>
                    <Text style={styles.viewDetailsButtonText}>View Details</Text>
                  </TouchableOpacity>
                </>
              )}
              {order.status === 'in-transit' && (
                <TouchableOpacity style={styles.trackOrderButton}>
                  <Ionicons name="location" size={18} color="#fff" style={{ marginRight: 6 }} />
                  <Text style={styles.trackOrderButtonText}>Track Order</Text>
                </TouchableOpacity>
              )}
              {order.status === 'cancelled' && (
                <TouchableOpacity style={styles.reorderButtonSolid}>
                  <Text style={styles.reorderButtonSolidText}>Reorder</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))
        )}

        <View style={styles.bottomSpacer} />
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
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  profileButton: {
    padding: 4,
  },
  scrollView: {
    flex: 1,
  },
  orderCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  orderDate: {
    fontSize: 13,
    color: '#666',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  statusText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  productsSection: {
    marginBottom: 16,
  },
  productItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  productIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productInfo: {
    marginLeft: 12,
    flex: 1,
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  productQuantity: {
    fontSize: 13,
    color: '#666',
  },
  orderDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  dateInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  dateText: {
    fontSize: 13,
    color: '#666',
    marginLeft: 6,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  reorderButtonOutlined: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#2D7A3E',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  reorderButtonOutlinedText: {
    color: '#2D7A3E',
    fontSize: 15,
    fontWeight: '700',
  },
  viewDetailsButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#2D7A3E',
    alignItems: 'center',
  },
  viewDetailsButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  trackOrderButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#2D7A3E',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackOrderButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  reorderButtonSolid: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#2D7A3E',
    alignItems: 'center',
  },
  reorderButtonSolidText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  bottomSpacer: {
    height: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  browseButton: {
    backgroundColor: '#2D7A3E',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 8,
  },
  browseButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

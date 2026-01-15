import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchTraderOrders, updateOrderStatus } from '../../store/slices/orderSlice';
import { TraderStackParamList, Order, OrderStatus } from '../../types';
import { LoadingSpinner, ErrorMessage, Card } from '../../components/shared';
import { showSuccessToast, showErrorToast } from '../../utils/toast';
import { Picker } from '@react-native-picker/picker';

type TraderOrdersScreenNavigationProp = NativeStackNavigationProp<
  TraderStackParamList,
  'TraderOrders'
>;

interface Props {
  navigation: TraderOrdersScreenNavigationProp;
}

const TraderOrdersScreen: React.FC<Props> = () => {
  const dispatch = useAppDispatch();
  const { orders, isLoading, error } = useAppSelector((state) => state.order);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    dispatch(fetchTraderOrders());
  };

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    try {
      await dispatch(updateOrderStatus({ orderId, status })).unwrap();
      showSuccessToast('Order status updated successfully');
    } catch (error: any) {
      showErrorToast(error || 'Failed to update order status');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return '#ffc107';
      case 'preparing':
        return '#17a2b8';
      case 'shipped':
        return '#007bff';
      case 'delivered':
        return '#28a745';
      case 'cancelled':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  const renderOrder = ({ item }: { item: Order }) => (
    <Card>
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Order #{item.id.slice(0, 8)}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
        </View>
      </View>

      <Text style={styles.orderDate}>
        {new Date(item.createdAt).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </Text>

      {item.user && (
        <View style={styles.customerInfo}>
          <Text style={styles.customerLabel}>Customer:</Text>
          <Text style={styles.customerName}>{item.user.name}</Text>
        </View>
      )}

      <View style={styles.orderItems}>
        {item.items.map((orderItem) => (
          <View key={orderItem.id} style={styles.orderItem}>
            <Text style={styles.itemName}>{orderItem.product.name}</Text>
            <Text style={styles.itemDetails}>
              Qty: {orderItem.quantity} × ${orderItem.price.toFixed(2)}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total:</Text>
        <Text style={styles.totalAmount}>${item.total.toFixed(2)}</Text>
      </View>

      <View style={styles.statusUpdateContainer}>
        <Text style={styles.statusUpdateLabel}>Update Status:</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={item.status}
            onValueChange={(value) => handleStatusChange(item.id, value as OrderStatus)}
            style={styles.picker}
          >
            <Picker.Item label="Pending" value={OrderStatus.PENDING} />
            <Picker.Item label="Preparing" value={OrderStatus.PREPARING} />
            <Picker.Item label="Shipped" value={OrderStatus.SHIPPED} />
            <Picker.Item label="Delivered" value={OrderStatus.DELIVERED} />
            <Picker.Item label="Cancelled" value={OrderStatus.CANCELLED} />
          </Picker>
        </View>
      </View>
    </Card>
  );

  if (isLoading && orders.length === 0) {
    return <LoadingSpinner message="Loading orders..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadOrders} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={renderOrder}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No orders yet</Text>
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={loadOrders} colors={['#28a745']} />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    padding: 16,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  orderDate: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  customerInfo: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  customerLabel: {
    fontSize: 14,
    color: '#666',
    marginRight: 4,
  },
  customerName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  orderItems: {
    marginBottom: 12,
  },
  orderItem: {
    paddingVertical: 6,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  itemDetails: {
    fontSize: 12,
    color: '#666',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    marginBottom: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#28a745',
  },
  statusUpdateContainer: {
    marginTop: 8,
  },
  statusUpdateLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  picker: {
    height: 50,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});

export default TraderOrdersScreen;

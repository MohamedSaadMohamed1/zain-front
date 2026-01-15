import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchOrderById } from '../../store/slices/orderSlice';
import { UserStackParamList, OrderStatus } from '../../types';
import { LoadingSpinner, ErrorMessage, Card } from '../../components/shared';

type OrderTrackingScreenNavigationProp = NativeStackNavigationProp<
  UserStackParamList,
  'OrderTracking'
>;
type OrderTrackingScreenRouteProp = RouteProp<UserStackParamList, 'OrderTracking'>;

interface Props {
  navigation: OrderTrackingScreenNavigationProp;
  route: OrderTrackingScreenRouteProp;
}

const OrderTrackingScreen: React.FC<Props> = ({ route }) => {
  const { orderId } = route.params;
  const dispatch = useAppDispatch();
  const { currentOrder: order, isLoading, error } = useAppSelector((state) => state.order);

  useEffect(() => {
    dispatch(fetchOrderById(orderId));
  }, [orderId, dispatch]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return '#ffc107';
      case 'processing':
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

  const statusSteps = [
    OrderStatus.PENDING,
    OrderStatus.PREPARING,
    OrderStatus.SHIPPED,
    OrderStatus.DELIVERED,
  ];

  const currentStepIndex = order ? statusSteps.indexOf(order.status as OrderStatus) : -1;

  if (isLoading) {
    return <LoadingSpinner message="Loading order..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={() => dispatch(fetchOrderById(orderId))} />;
  }

  if (!order) {
    return <ErrorMessage message="Order not found" />;
  }

  return (
    <ScrollView style={styles.container}>
      <Card>
        <Text style={styles.title}>Order #{order.id.slice(0, 8)}</Text>

        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) }]}>
          <Text style={styles.statusText}>{order.status.toUpperCase()}</Text>
        </View>

        <Text style={styles.orderDate}>
          Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
      </Card>

      {order.status !== OrderStatus.CANCELLED && (
        <Card>
          <Text style={styles.sectionTitle}>Order Progress</Text>

          {statusSteps.map((status, index) => {
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;

            return (
              <View key={status} style={styles.stepContainer}>
                <View
                  style={[
                    styles.stepCircle,
                    isCompleted && styles.stepCircleCompleted,
                    isCurrent && styles.stepCircleCurrent,
                  ]}
                >
                  <Text
                    style={[
                      styles.stepNumber,
                      isCompleted && styles.stepNumberCompleted,
                    ]}
                  >
                    {index + 1}
                  </Text>
                </View>

                <View style={styles.stepContent}>
                  <Text
                    style={[
                      styles.stepLabel,
                      isCompleted && styles.stepLabelCompleted,
                    ]}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </Text>
                </View>

                {index < statusSteps.length - 1 && (
                  <View
                    style={[
                      styles.stepLine,
                      isCompleted && styles.stepLineCompleted,
                    ]}
                  />
                )}
              </View>
            );
          })}
        </Card>
      )}

      <Card>
        <Text style={styles.sectionTitle}>Order Items</Text>

        {order.items.map((item) => (
          <View key={item.id} style={styles.orderItem}>
            <Text style={styles.itemName}>{item.product.name}</Text>
            <Text style={styles.itemDetails}>
              Qty: {item.quantity} × ${item.price.toFixed(2)}
            </Text>
            <Text style={styles.itemSubtotal}>
              ${(item.price * item.quantity).toFixed(2)}
            </Text>
          </View>
        ))}

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalAmount}>${order.total.toFixed(2)}</Text>
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Shipping Information</Text>
        <Text style={styles.infoText}>{order.shippingAddress}</Text>

        <Text style={styles.sectionTitle}>Contact</Text>
        <Text style={styles.infoText}>{order.phone}</Text>

        {order.notes && (
          <>
            <Text style={styles.sectionTitle}>Notes</Text>
            <Text style={styles.infoText}>{order.notes}</Text>
          </>
        )}
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    marginBottom: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  orderDate: {
    fontSize: 14,
    color: '#666',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
    marginTop: 8,
  },
  stepContainer: {
    position: 'relative',
    paddingLeft: 40,
    marginBottom: 20,
  },
  stepCircle: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepCircleCompleted: {
    backgroundColor: '#28a745',
  },
  stepCircleCurrent: {
    backgroundColor: '#007AFF',
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#999',
  },
  stepNumberCompleted: {
    color: '#fff',
  },
  stepContent: {
    paddingTop: 4,
  },
  stepLabel: {
    fontSize: 16,
    color: '#999',
  },
  stepLabelCompleted: {
    color: '#333',
    fontWeight: '600',
  },
  stepLine: {
    position: 'absolute',
    left: 15,
    top: 32,
    width: 2,
    height: 20,
    backgroundColor: '#e0e0e0',
  },
  stepLineCompleted: {
    backgroundColor: '#28a745',
  },
  orderItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  itemDetails: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  itemSubtotal: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 2,
    borderTopColor: '#ddd',
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  infoText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
});

export default OrderTrackingScreen;

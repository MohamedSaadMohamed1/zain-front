import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { createOrder } from '../../store/slices/orderSlice';
import { clearCart } from '../../store/slices/cartSlice';
import { UserStackParamList } from '../../types';
import { Button, Input, Card } from '../../components/shared';
import { showSuccessToast, showErrorToast } from '../../utils/toast';

type CreateOrderScreenNavigationProp = NativeStackNavigationProp<UserStackParamList, 'CreateOrder'>;

interface Props {
  navigation: CreateOrderScreenNavigationProp;
}

const CreateOrderScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { items, total } = useAppSelector((state) => state.cart);
  const { isLoading } = useAppSelector((state) => state.order);
  const { user } = useAppSelector((state) => state.auth);

  const [shippingAddress, setShippingAddress] = useState(user?.address || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({ shippingAddress: '', phone: '' });

  const validate = () => {
    let valid = true;
    const newErrors = { shippingAddress: '', phone: '' };

    if (!shippingAddress.trim()) {
      newErrors.shippingAddress = 'Shipping address is required';
      valid = false;
    }

    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleCreateOrder = async () => {
    if (!validate()) return;

    if (items.length === 0) {
      showErrorToast('Your cart is empty');
      return;
    }

    try {
      const orderData = {
        shippingAddress: shippingAddress.trim(),
        contactPhone: phone.trim(),
        notes: notes.trim() || undefined,
      };

      const result = await dispatch(createOrder(orderData)).unwrap();
      dispatch(clearCart());
      showSuccessToast('Order placed successfully!');
      navigation.navigate('OrderTracking', { orderId: result.id });
    } catch (error: any) {
      showErrorToast(error || 'Failed to create order');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card>
          <Text style={styles.title}>Order Summary</Text>

          {items.map((item) => (
            <View key={item.id} style={styles.orderItem}>
              <Text style={styles.itemName}>{item.product.name}</Text>
              <Text style={styles.itemDetails}>
                Qty: {item.quantity} × ${item.product.price.toFixed(2)}
              </Text>
              <Text style={styles.itemSubtotal}>
                ${(item.product.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          ))}

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalAmount}>${total.toFixed(2)}</Text>
          </View>
        </Card>

        <Card>
          <Text style={styles.title}>Shipping Information</Text>

          <Input
            label="Shipping Address"
            value={shippingAddress}
            onChangeText={setShippingAddress}
            placeholder="Enter shipping address"
            multiline
            numberOfLines={3}
            error={errors.shippingAddress}
          />

          <Input
            label="Phone Number"
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter phone number"
            keyboardType="phone-pad"
            error={errors.phone}
          />

          <Input
            label="Notes (Optional)"
            value={notes}
            onChangeText={setNotes}
            placeholder="Any special instructions?"
            multiline
            numberOfLines={3}
          />

          <Button
            title="Place Order"
            onPress={handleCreateOrder}
            loading={isLoading}
            style={styles.placeOrderButton}
          />
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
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
  placeOrderButton: {
    marginTop: 10,
  },
});

export default CreateOrderScreen;

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { UserStackParamList } from '../types';

import UserHomeScreen from '../screens/user/UserHomeScreen';
import ProductDetailsScreen from '../screens/user/ProductDetailsScreen';
import CartScreen from '../screens/user/CartScreen';
import CreateOrderScreen from '../screens/user/CreateOrderScreen';
import MyOrdersScreen from '../screens/user/MyOrdersScreen';
import OrderTrackingScreen from '../screens/user/OrderTrackingScreen';

const Stack = createNativeStackNavigator<UserStackParamList>();

const UserNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen
        name="UserHome"
        component={UserHomeScreen}
        options={{ title: 'Home' }}
      />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetailsScreen}
        options={{ title: 'Product Details' }}
      />
      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={{ title: 'Shopping Cart' }}
      />
      <Stack.Screen
        name="CreateOrder"
        component={CreateOrderScreen}
        options={{ title: 'Checkout' }}
      />
      <Stack.Screen
        name="MyOrders"
        component={MyOrdersScreen}
        options={{ title: 'My Orders' }}
      />
      <Stack.Screen
        name="OrderTracking"
        component={OrderTrackingScreen}
        options={{ title: 'Track Order' }}
      />
    </Stack.Navigator>
  );
};

export default UserNavigator;

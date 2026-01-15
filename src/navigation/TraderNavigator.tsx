import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TraderStackParamList } from '../types';

import TraderHomeScreen from '../screens/trader/TraderHomeScreen';
import MyProductsScreen from '../screens/trader/MyProductsScreen';
import AddProductScreen from '../screens/trader/AddProductScreen';
import EditProductScreen from '../screens/trader/EditProductScreen';
import TraderOrdersScreen from '../screens/trader/TraderOrdersScreen';

const Stack = createNativeStackNavigator<TraderStackParamList>();

const TraderNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#28a745',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen
        name="TraderHome"
        component={TraderHomeScreen}
        options={{ title: 'Trader Dashboard' }}
      />
      <Stack.Screen
        name="MyProducts"
        component={MyProductsScreen}
        options={{ title: 'My Products' }}
      />
      <Stack.Screen
        name="AddProduct"
        component={AddProductScreen}
        options={{ title: 'Add Product' }}
      />
      <Stack.Screen
        name="EditProduct"
        component={EditProductScreen}
        options={{ title: 'Edit Product' }}
      />
      <Stack.Screen
        name="TraderOrders"
        component={TraderOrdersScreen}
        options={{ title: 'Orders' }}
      />
    </Stack.Navigator>
  );
};

export default TraderNavigator;

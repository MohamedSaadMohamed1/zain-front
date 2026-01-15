import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AdminStackParamList } from '../types';

import DashboardScreen from '../screens/admin/DashboardScreen';
import ManageTradersScreen from '../screens/admin/ManageTradersScreen';
import CreateTraderScreen from '../screens/admin/CreateTraderScreen';
import ManageCategoriesScreen from '../screens/admin/ManageCategoriesScreen';
import AllOrdersScreen from '../screens/admin/AllOrdersScreen';

const Stack = createNativeStackNavigator<AdminStackParamList>();

const AdminNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#dc3545',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ title: 'Admin Dashboard' }}
      />
      <Stack.Screen
        name="ManageTraders"
        component={ManageTradersScreen}
        options={{ title: 'Manage Traders' }}
      />
      <Stack.Screen
        name="CreateTrader"
        component={CreateTraderScreen}
        options={{ title: 'Create Trader' }}
      />
      <Stack.Screen
        name="ManageCategories"
        component={ManageCategoriesScreen}
        options={{ title: 'Manage Categories' }}
      />
      <Stack.Screen
        name="AllOrders"
        component={AllOrdersScreen}
        options={{ title: 'All Orders' }}
      />
    </Stack.Navigator>
  );
};

export default AdminNavigator;

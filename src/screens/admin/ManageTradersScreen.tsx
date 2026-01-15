import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchTraders, toggleTraderStatus } from '../../store/slices/traderSlice';
import { AdminStackParamList, Trader } from '../../types';
import { LoadingSpinner, ErrorMessage, Card, Button } from '../../components/shared';
import { showSuccessToast, showErrorToast } from '../../utils/toast';

type ManageTradersScreenNavigationProp = NativeStackNavigationProp<
  AdminStackParamList,
  'ManageTraders'
>;

interface Props {
  navigation: ManageTradersScreenNavigationProp;
}

const ManageTradersScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { traders, isLoading, error } = useAppSelector((state) => state.trader);

  useEffect(() => {
    loadTraders();
  }, []);

  const loadTraders = () => {
    dispatch(fetchTraders());
  };

  const handleToggleStatus = async (id: string) => {
    try {
      await dispatch(toggleTraderStatus(id)).unwrap();
      showSuccessToast('Trader status updated successfully');
    } catch (error: any) {
      showErrorToast(error || 'Failed to update trader status');
    }
  };

  const renderTrader = ({ item }: { item: Trader }) => (
    <Card>
      <View style={styles.traderCard}>
        <View style={styles.traderInfo}>
          <Text style={styles.traderName}>{item.name}</Text>
          <Text style={styles.traderEmail}>{item.email}</Text>
          <Text style={styles.traderPhone}>{item.phone}</Text>

          <View style={styles.statusContainer}>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: item.isActive ? '#28a745' : '#dc3545' },
              ]}
            >
              <Text style={styles.statusText}>
                {item.isActive ? 'Active' : 'Inactive'}
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.toggleButton,
            { backgroundColor: item.isActive ? '#dc3545' : '#28a745' },
          ]}
          onPress={() => handleToggleStatus(item.id)}
        >
          <Text style={styles.toggleButtonText}>
            {item.isActive ? 'Deactivate' : 'Activate'}
          </Text>
        </TouchableOpacity>
      </View>
    </Card>
  );

  if (isLoading && traders.length === 0) {
    return <LoadingSpinner message="Loading traders..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadTraders} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={traders}
        keyExtractor={(item) => item.id}
        renderItem={renderTrader}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <Button
            title="Create New Trader"
            onPress={() => navigation.navigate('CreateTrader')}
            style={styles.createButton}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No traders yet</Text>
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={loadTraders} colors={['#dc3545']} />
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
  createButton: {
    marginBottom: 16,
  },
  traderCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  traderInfo: {
    flex: 1,
  },
  traderName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  traderEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  traderPhone: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  statusContainer: {
    flexDirection: 'row',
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
  toggleButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  toggleButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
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

export default ManageTradersScreen;

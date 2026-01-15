import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Modal,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchCategories, createCategory, deleteCategory } from '../../store/slices/categorySlice';
import { AdminStackParamList, Category } from '../../types';
import { LoadingSpinner, ErrorMessage, Card, Button, Input } from '../../components/shared';
import { showSuccessToast, showErrorToast } from '../../utils/toast';

type ManageCategoriesScreenNavigationProp = NativeStackNavigationProp<
  AdminStackParamList,
  'ManageCategories'
>;

interface Props {
  navigation: ManageCategoriesScreenNavigationProp;
}

const ManageCategoriesScreen: React.FC<Props> = () => {
  const dispatch = useAppDispatch();
  const { categories, isLoading, error } = useAppSelector((state) => state.category);

  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = () => {
    dispatch(fetchCategories());
  };

  const handleCreateCategory = async () => {
    if (!name.trim()) {
      showErrorToast('Category name is required');
      return;
    }

    try {
      await dispatch(
        createCategory({
          name: name.trim(),
          description: description.trim() || undefined,
        })
      ).unwrap();

      showSuccessToast('Category created successfully!');
      setModalVisible(false);
      setName('');
      setDescription('');
    } catch (error: any) {
      showErrorToast(error || 'Failed to create category');
    }
  };

  const handleDeleteCategory = async (id: string) => {
    try {
      await dispatch(deleteCategory(id)).unwrap();
      showSuccessToast('Category deleted successfully');
    } catch (error: any) {
      showErrorToast(error || 'Failed to delete category');
    }
  };

  const renderCategory = ({ item }: { item: Category }) => (
    <Card>
      <View style={styles.categoryCard}>
        <View style={styles.categoryInfo}>
          <Text style={styles.categoryName}>{item.name}</Text>
          {item.description && (
            <Text style={styles.categoryDescription}>{item.description}</Text>
          )}
        </View>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDeleteCategory(item.id)}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );

  if (isLoading && categories.length === 0) {
    return <LoadingSpinner message="Loading categories..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadCategories} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={renderCategory}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <Button
            title="Create New Category"
            onPress={() => setModalVisible(true)}
            style={styles.createButton}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No categories yet</Text>
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={loadCategories} colors={['#dc3545']} />
        }
      />

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Create New Category</Text>

            <Input
              label="Category Name"
              value={name}
              onChangeText={setName}
              placeholder="Enter category name"
            />

            <Input
              label="Description (Optional)"
              value={description}
              onChangeText={setDescription}
              placeholder="Enter description"
              multiline
              numberOfLines={3}
            />

            <View style={styles.modalActions}>
              <Button
                title="Cancel"
                onPress={() => {
                  setModalVisible(false);
                  setName('');
                  setDescription('');
                }}
                variant="secondary"
                style={styles.modalButton}
              />
              <Button
                title="Create"
                onPress={handleCreateCategory}
                loading={isLoading}
                style={styles.modalButton}
              />
            </View>
          </View>
        </View>
      </Modal>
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
  categoryCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 14,
    color: '#666',
  },
  deleteButton: {
    backgroundColor: '#dc3545',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  deleteButtonText: {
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
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  modalButton: {
    flex: 1,
  },
});

export default ManageCategoriesScreen;

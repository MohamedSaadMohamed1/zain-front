import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchProductById, updateProduct, clearCurrentProduct } from '../../store/slices/productSlice';
import { fetchCategories } from '../../store/slices/categorySlice';
import { TraderStackParamList } from '../../types';
import { Button, Input, Card, LoadingSpinner } from '../../components/shared';
import { showSuccessToast, showErrorToast } from '../../utils/toast';
import { Picker } from '@react-native-picker/picker';

type EditProductScreenNavigationProp = NativeStackNavigationProp<
  TraderStackParamList,
  'EditProduct'
>;
type EditProductScreenRouteProp = RouteProp<TraderStackParamList, 'EditProduct'>;

interface Props {
  navigation: EditProductScreenNavigationProp;
  route: EditProductScreenRouteProp;
}

const EditProductScreen: React.FC<Props> = ({ navigation, route }) => {
  const { productId } = route.params;
  const dispatch = useAppDispatch();
  const { currentProduct: product, isLoading } = useAppSelector((state) => state.product);
  const { categories } = useAppSelector((state) => state.category);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    dispatch(fetchProductById(productId));
    dispatch(fetchCategories());

    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [productId, dispatch]);

  useEffect(() => {
    if (product) {
      setName(product.name);
      setDescription(product.description);
      setPrice(product.price.toString());
      setStock(product.stock.toString());
      setCategoryId(product.categoryId);
      setImageUrl(product.imageUrl || '');
    }
  }, [product]);

  const handleSubmit = async () => {
    try {
      const updateData = {
        id: productId,
        data: {
          name: name.trim(),
          description: description.trim(),
          price: parseFloat(price),
          stock: parseInt(stock, 10),
          categoryId,
          imageUrl: imageUrl.trim() || undefined,
        },
      };

      await dispatch(updateProduct(updateData)).unwrap();
      showSuccessToast('Product updated successfully!');
      navigation.goBack();
    } catch (error: any) {
      showErrorToast(error || 'Failed to update product');
    }
  };

  if (isLoading && !product) {
    return <LoadingSpinner message="Loading product..." />;
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card>
          <Text style={styles.title}>Edit Product</Text>

          <Input
            label="Product Name"
            value={name}
            onChangeText={setName}
            placeholder="Enter product name"
          />

          <Input
            label="Description"
            value={description}
            onChangeText={setDescription}
            placeholder="Enter product description"
            multiline
            numberOfLines={4}
          />

          <Input
            label="Price"
            value={price}
            onChangeText={setPrice}
            placeholder="Enter price"
            keyboardType="decimal-pad"
          />

          <Input
            label="Stock"
            value={stock}
            onChangeText={setStock}
            placeholder="Enter stock quantity"
            keyboardType="number-pad"
          />

          <View style={styles.pickerContainer}>
            <Text style={styles.label}>Category</Text>
            <View style={styles.pickerWrapper}>
              <Picker
                selectedValue={categoryId}
                onValueChange={(value) => setCategoryId(value)}
                style={styles.picker}
              >
                {categories.map((category) => (
                  <Picker.Item key={category.id} label={category.name} value={category.id} />
                ))}
              </Picker>
            </View>
          </View>

          <Input
            label="Image URL (Optional)"
            value={imageUrl}
            onChangeText={setImageUrl}
            placeholder="Enter image URL"
            autoCapitalize="none"
          />

          <Button title="Update Product" onPress={handleSubmit} loading={isLoading} />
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  pickerContainer: {
    marginBottom: 16,
  },
  label: {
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
});

export default EditProductScreen;

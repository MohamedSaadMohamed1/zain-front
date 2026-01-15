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
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { createProduct } from '../../store/slices/productSlice';
import { fetchCategories } from '../../store/slices/categorySlice';
import { TraderStackParamList } from '../../types';
import { Button, Input, Card } from '../../components/shared';
import { showSuccessToast, showErrorToast } from '../../utils/toast';
import { Picker } from '@react-native-picker/picker';

type AddProductScreenNavigationProp = NativeStackNavigationProp<
  TraderStackParamList,
  'AddProduct'
>;

interface Props {
  navigation: AddProductScreenNavigationProp;
}

const AddProductScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { isLoading } = useAppSelector((state) => state.product);
  const { categories } = useAppSelector((state) => state.category);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [errors, setErrors] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    categoryId: '',
  });

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const validate = () => {
    let valid = true;
    const newErrors = {
      name: '',
      description: '',
      price: '',
      stock: '',
      categoryId: '',
    };

    if (!name.trim()) {
      newErrors.name = 'Product name is required';
      valid = false;
    }

    if (!description.trim()) {
      newErrors.description = 'Description is required';
      valid = false;
    }

    const priceValue = parseFloat(price);
    if (!price.trim() || isNaN(priceValue) || priceValue <= 0) {
      newErrors.price = 'Please enter a valid price';
      valid = false;
    }

    const stockValue = parseInt(stock, 10);
    if (!stock.trim() || isNaN(stockValue) || stockValue < 0) {
      newErrors.stock = 'Please enter a valid stock quantity';
      valid = false;
    }

    if (!categoryId) {
      newErrors.categoryId = 'Please select a category';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      const productData = {
        name: name.trim(),
        description: description.trim(),
        price: parseFloat(price),
        stock: parseInt(stock, 10),
        categoryId,
        imageUrl: imageUrl.trim() || undefined,
      };

      await dispatch(createProduct(productData)).unwrap();
      showSuccessToast('Product created successfully!');
      navigation.goBack();
    } catch (error: any) {
      showErrorToast(error || 'Failed to create product');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card>
          <Text style={styles.title}>Add New Product</Text>

          <Input
            label="Product Name"
            value={name}
            onChangeText={setName}
            placeholder="Enter product name"
            error={errors.name}
          />

          <Input
            label="Description"
            value={description}
            onChangeText={setDescription}
            placeholder="Enter product description"
            multiline
            numberOfLines={4}
            error={errors.description}
          />

          <Input
            label="Price"
            value={price}
            onChangeText={setPrice}
            placeholder="Enter price"
            keyboardType="decimal-pad"
            error={errors.price}
          />

          <Input
            label="Stock"
            value={stock}
            onChangeText={setStock}
            placeholder="Enter stock quantity"
            keyboardType="number-pad"
            error={errors.stock}
          />

          <View style={styles.pickerContainer}>
            <Text style={styles.label}>Category</Text>
            <View style={styles.pickerWrapper}>
              <Picker
                selectedValue={categoryId}
                onValueChange={(value) => setCategoryId(value)}
                style={styles.picker}
              >
                <Picker.Item label="Select a category" value="" />
                {categories.map((category) => (
                  <Picker.Item key={category.id} label={category.name} value={category.id} />
                ))}
              </Picker>
            </View>
            {errors.categoryId && <Text style={styles.errorText}>{errors.categoryId}</Text>}
          </View>

          <Input
            label="Image URL (Optional)"
            value={imageUrl}
            onChangeText={setImageUrl}
            placeholder="Enter image URL"
            autoCapitalize="none"
          />

          <Button title="Add Product" onPress={handleSubmit} loading={isLoading} />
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
  errorText: {
    fontSize: 12,
    color: '#d32f2f',
    marginTop: 4,
  },
});

export default AddProductScreen;

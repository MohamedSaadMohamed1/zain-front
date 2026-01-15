import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchProductById, clearCurrentProduct } from '../../store/slices/productSlice';
import { addToCart } from '../../store/slices/cartSlice';
import { UserStackParamList } from '../../types';
import { LoadingSpinner, ErrorMessage, Button, Card, Input } from '../../components/shared';
import { showSuccessToast } from '../../utils/toast';

type ProductDetailsScreenNavigationProp = NativeStackNavigationProp<
  UserStackParamList,
  'ProductDetails'
>;
type ProductDetailsScreenRouteProp = RouteProp<UserStackParamList, 'ProductDetails'>;

interface Props {
  navigation: ProductDetailsScreenNavigationProp;
  route: ProductDetailsScreenRouteProp;
}

const ProductDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { productId } = route.params;
  const dispatch = useAppDispatch();
  const { currentProduct: product, isLoading, error } = useAppSelector((state) => state.product);
  const [quantity, setQuantity] = useState('1');

  useEffect(() => {
    dispatch(fetchProductById(productId));

    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [productId, dispatch]);

  const handleAddToCart = () => {
    if (!product) return;

    const qty = parseInt(quantity, 10);
    if (isNaN(qty) || qty <= 0) {
      return;
    }

    if (qty > product.stock) {
      showSuccessToast(`Only ${product.stock} items available in stock`);
      return;
    }

    dispatch(addToCart({ product, quantity: qty }));
    showSuccessToast('Product added to cart!');
    navigation.goBack();
  };

  if (isLoading) {
    return <LoadingSpinner message="Loading product..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={() => dispatch(fetchProductById(productId))} />;
  }

  if (!product) {
    return <ErrorMessage message="Product not found" />;
  }

  return (
    <ScrollView style={styles.container}>
      <Card>
        <Text style={styles.productName}>{product.name}</Text>

        <View style={styles.priceContainer}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <Text style={styles.stock}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>

        {product.category && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Category</Text>
            <Text style={styles.categoryText}>{product.category.name}</Text>
          </View>
        )}

        {product.trader && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Seller</Text>
            <Text style={styles.traderText}>{product.trader.name}</Text>
          </View>
        )}

        {product.stock > 0 && (
          <View style={styles.section}>
            <Input
              label="Quantity"
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="number-pad"
              placeholder="Enter quantity"
            />

            <Button title="Add to Cart" onPress={handleAddToCart} />
          </View>
        )}

        {product.stock === 0 && (
          <View style={styles.outOfStockContainer}>
            <Text style={styles.outOfStockText}>This product is currently out of stock</Text>
          </View>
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
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  stock: {
    fontSize: 14,
    color: '#666',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  categoryText: {
    fontSize: 16,
    color: '#007AFF',
  },
  traderText: {
    fontSize: 16,
    color: '#666',
  },
  outOfStockContainer: {
    backgroundColor: '#ffebee',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  outOfStockText: {
    fontSize: 16,
    color: '#d32f2f',
    fontWeight: '600',
  },
});

export default ProductDetailsScreen;

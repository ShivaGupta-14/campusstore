import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import ProductCard from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { Product, products } from '../../data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const category = categories.find((item) => item.id === id);

  // only the products of this category
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert('Coming soon', product.name + ' cannot be added yet. Cart is coming soon!');
  };

  if (!category) {
    return (
      <View style={styles.notFound}>
        <Stack.Screen options={{ title: 'Category' }} />
        <Text style={styles.notFoundTitle}>Category not found</Text>
        <Text style={styles.notFoundText}>No category with id {id ?? 'unknown'}. Go back and pick another one.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <Text style={styles.title}>{category.name}</Text>
      <Text style={styles.countText}>{categoryProducts.length} items</Text>

      {categoryProducts.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={handleAdd} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fdf8ef',
  },
  container: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f4e3d',
  },
  countText: {
    fontSize: 13,
    color: '#777777',
    marginTop: 4,
    marginBottom: 16,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fdf8ef',
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#b3261e',
    marginBottom: 8,
  },
  notFoundText: {
    fontSize: 14,
    color: '#555555',
    textAlign: 'center',
  },
});

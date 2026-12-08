import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { supabase } from '../../../utils/supabase';
import ProductCard from '../../components/ProductCard';
import { Category } from '../../types/category';
import { Product } from '../../types/product';

type GridItem = {
  key: string;
  product: Product | null;
};

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [category, setCategory] = useState<Category | null>(null);
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError('');
    setCategory(null);
    setCategoryProducts([]);

    async function loadCategory() {
      if (!supabase) {
        setError('Supabase is not set up. Add the url and key in the .env file.');
        setLoading(false);
        return;
      }

      if (!id || !/^\d+$/.test(id)) {
        setLoading(false);
        return;
      }

      const [categoryResult, productResult] = await Promise.all([
        supabase.from('category').select('id,name,image').eq('id', id).maybeSingle(),
        supabase
          .from('products')
          .select('id,name,image,category_id,quantity,price')
          .eq('category_id', id)
          .order('id'),
      ]);

      if (!active) return;

      if (categoryResult.error) {
        setError('Could not load category: ' + categoryResult.error.message);
      } else if (productResult.error) {
        setError('Could not load products: ' + productResult.error.message);
      } else {
        const row = categoryResult.data;
        if (row) {
          setCategory({ id: String(row.id), name: row.name, image: row.image });
        }

        const list = (productResult.data ?? []).map((item) => ({
          id: String(item.id),
          name: item.name,
          image: item.image,
          category_id: String(item.category_id),
          quantity: item.quantity,
          price: Number(item.price),
        }));
        setCategoryProducts(list);
      }
      setLoading(false);
    }

    loadCategory();

    return () => {
      active = false;
    };
  }, [id]);

  const handleAdd = (product: Product) => {
    Alert.alert('Coming soon', product.name + ' cannot be added yet. Cart is coming soon!');
  };

  const gridItems: GridItem[] = categoryProducts.map((product) => ({
    key: 'product-' + product.id,
    product: product,
  }));
  if (gridItems.length % 2 !== 0) {
    gridItems.push({ key: 'empty-cell', product: null });
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Loading...' }} />
        <ActivityIndicator size="large" color="#1f4e3d" />
        <Text style={styles.messageText}>Loading products...</Text>
      </View>
    );
  }

  if (error !== '') {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Error' }} />
        <Text style={styles.errorTitle}>Something went wrong</Text>
        <Text style={styles.messageText}>{error}</Text>
      </View>
    );
  }

  if (!category) {
    return (
      <View style={[styles.center, styles.notFound]}>
        <Stack.Screen options={{ title: 'Not found' }} />
        <Text style={styles.bigIcon}>?</Text>
        <Text style={styles.notFoundTitle}>Category not found</Text>
        <Text style={styles.messageText}>
          There is no category with id {id ?? 'unknown'}. Go back and pick one from Home.
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <FlatList
        data={gridItems}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            {item.product && <ProductCard product={item.product} onAdd={handleAdd} />}
          </View>
        )}
        keyExtractor={(item) => item.key}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.countText}>
              {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'} available
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No products yet</Text>
            <Text style={styles.messageText}>
              {category.name} is a valid category but nothing is in stock right now. Check
              again later!
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fdf8ef',
  },
  listContent: {
    padding: 16,
  },
  row: {
    gap: 12,
    marginBottom: 12,
  },
  cell: {
    flex: 1,
    minWidth: 0,
  },
  header: {
    marginBottom: 16,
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
  },
  emptyBox: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ece6da',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f4e3d',
    marginBottom: 6,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fdf8ef',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#b3261e',
    marginBottom: 8,
  },
  notFound: {
    backgroundColor: '#fff4f2',
  },
  bigIcon: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#b3261e',
    marginBottom: 8,
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#b3261e',
    marginBottom: 8,
  },
  messageText: {
    fontSize: 14,
    color: '#555555',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 6,
  },
});

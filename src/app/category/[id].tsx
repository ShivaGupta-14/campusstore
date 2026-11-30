import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { categories } from '../../data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const category = categories.find((item) => item.id === id);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.idText}>Category ID: {category.id}</Text>
          <View style={styles.placeholderBox}>
            <Text style={styles.placeholderText}>Products coming next!</Text>
          </View>
        </View>
      ) : (
        <View style={styles.notFound}>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundText}>No category with id {id ?? 'unknown'}. Go back and pick another one.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fdf8ef',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f4e3d',
  },
  idText: {
    fontSize: 13,
    color: '#777777',
    marginTop: 4,
  },
  placeholderBox: {
    marginTop: 20,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ece6da',
    borderStyle: 'dashed',
  },
  placeholderText: {
    fontSize: 16,
    color: '#555555',
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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

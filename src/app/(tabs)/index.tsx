import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { supabase } from '../../../utils/supabase';
import CategoryCard from '../../components/CategoryCard';
import { Category } from '../../types/category';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryList, setCategoryList] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    let active = true;

    async function loadCategories() {
      if (!supabase) {
        setError('Supabase is not set up. Add the url and key in the .env file.');
        setLoading(false);
        return;
      }

      const { data, error } = await supabase.from('category').select('id,name,image').order('id');

      if (!active) return;

      if (error) {
        setError('Could not load categories: ' + error.message);
      } else {
        const list = (data ?? []).map((row) => ({
          id: String(row.id),
          name: row.name,
          image: row.image,
        }));
        setCategoryList(list);
      }
      setLoading(false);
    }

    loadCategories();

    return () => {
      active = false;
    };
  }, []);

  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* header part */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text style={styles.appName}>CampusStore</Text>
            <View style={styles.locationBadge}>
              <Text style={styles.locationText}>Block C, Hostel Gate</Text>
            </View>
          </View>
          <Text style={styles.tagline}>Ready for your next class?</Text>
        </View>

        {/* search box */}
        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search pens, notebooks, maggi, bottles..."
            placeholderTextColor="#8a8a8a"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search">
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {searchQuery.trim() !== '' && (
          <Text style={styles.searchPreview}>Searching for: {searchQuery.trim()}</Text>
        )}

        {/* category section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionText}>
            Everything you need for hostel life and lectures in one place. Pick a category
            to see stationery, snacks, study gear, bottles and room stuff.
          </Text>

          {loading ? (
            <View style={styles.messageBox}>
              <ActivityIndicator color="#1f4e3d" />
              <Text style={styles.messageText}>Loading categories...</Text>
            </View>
          ) : error !== '' ? (
            <View style={styles.messageBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : categoryList.length === 0 ? (
            <View style={styles.messageBox}>
              <Text style={styles.messageText}>No categories yet. Please check again later.</Text>
            </View>
          ) : (
            <View style={styles.grid}>
              {categoryList.map((category) => (
                <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
              ))}
            </View>
          )}
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Store timings</Text>
          <Text style={styles.infoText}>Mon to Sat, 8 AM to 10 PM</Text>
          <Text style={styles.infoText}>Pickup counter near the library</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fdf8ef',
  },
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    backgroundColor: '#1f4e3d',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appName: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  locationBadge: {
    backgroundColor: '#f4a23b',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  locationText: {
    color: '#1f1f1f',
    fontSize: 12,
    fontWeight: '600',
  },
  tagline: {
    color: '#d9eadf',
    fontSize: 15,
    marginTop: 8,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d6d0c4',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#1f1f1f',
  },
  clearButton: {
    marginLeft: 8,
    backgroundColor: '#1f4e3d',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  clearText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  searchPreview: {
    fontSize: 14,
    color: '#1f4e3d',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  section: {
    marginTop: 12,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f4e3d',
    marginBottom: 6,
  },
  sectionText: {
    fontSize: 14,
    color: '#444444',
    lineHeight: 20,
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  messageBox: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 12,
  },
  messageText: {
    fontSize: 14,
    color: '#555555',
    marginTop: 6,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 14,
    color: '#b3261e',
    textAlign: 'center',
  },
  infoBox: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#f4a23b',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f1f1f',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 14,
    color: '#555555',
  },
});

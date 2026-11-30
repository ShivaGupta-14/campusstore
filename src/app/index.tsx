import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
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

        {/* search box, not working yet */}
        <TextInput
          style={styles.searchInput}
          placeholder="Search pens, notebooks, maggi, bottles..."
          placeholderTextColor="#8a8a8a"
        />

        {/* category section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionText}>
            Everything you need for hostel life and lectures in one place. Pick a category
            to see stationery, snacks, study gear, bottles and room stuff.
          </Text>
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
  searchInput: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d6d0c4',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#1f1f1f',
    marginBottom: 20,
  },
  section: {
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

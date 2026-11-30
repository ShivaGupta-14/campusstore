import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.text}>
          CampusStore is a small app to browse things students need daily on campus.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>How it works</Text>
          <Text style={styles.text}>1. Open a category from Home</Text>
          <Text style={styles.text}>2. Check the items and prices</Text>
          <Text style={styles.text}>3. Collect from the pickup counter</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Note</Text>
          <Text style={styles.text}>This is only a browsing app, there is no payment or checkout.</Text>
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
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f4e3d',
    marginBottom: 8,
  },
  text: {
    fontSize: 14,
    color: '#444444',
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginTop: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f1f1f',
    marginBottom: 6,
  },
});

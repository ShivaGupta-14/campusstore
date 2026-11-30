import { Image, Pressable, StyleSheet, Text } from 'react-native';

import { Category } from '../data/categories';

type Props = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: Props) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={'Open ' + category.name}>
      <Image source={{ uri: category.image }} style={styles.image} />
      <Text style={styles.name}>{category.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ece6da',
  },
  pressed: {
    opacity: 0.7,
  },
  image: {
    width: '100%',
    height: 100,
    backgroundColor: '#e8e2d6',
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1f4e3d',
    padding: 10,
    textAlign: 'center',
  },
});

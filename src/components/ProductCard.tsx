import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Product } from '../data/products';

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <View style={styles.bottomRow}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
            onPress={() => onAdd(product)}
            accessibilityRole="button"
            accessibilityLabel={'Add ' + product.name}>
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    maxWidth: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ece6da',
  },
  image: {
    width: '100%',
    height: 110,
    backgroundColor: '#e8e2d6',
  },
  info: {
    padding: 10,
  },
  name: {
    fontSize: 14,
    minHeight: 38,
    fontWeight: '600',
    color: '#1f1f1f',
  },
  quantity: {
    fontSize: 13,
    color: '#777777',
    marginTop: 2,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f4e3d',
  },
  addButton: {
    borderWidth: 1.5,
    borderColor: '#1f4e3d',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  pressed: {
    backgroundColor: '#d9eadf',
  },
  addText: {
    color: '#1f4e3d',
    fontWeight: 'bold',
  },
});

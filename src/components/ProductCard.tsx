import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Product } from '../services/productService';

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => (
  <View style={styles.card}>
    <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
    <View style={styles.info}>
      <Text style={styles.category}>{product.category}</Text>
      <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
      <Text style={styles.description} numberOfLines={2}>{product.description}</Text>
      <View style={styles.row}>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        <Text style={styles.rating}>⭐ {product.rating.toFixed(1)}</Text>
      </View>
      <Text style={styles.stock}>
        {product.stock > 0 ? `✅ ${product.stock} en stock` : '❌ Rupture de stock'}
      </Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  image: {
    width: 105,
    height: 130,
    backgroundColor: '#f0f0f8',
  },
  info: {
    flex: 1,
    padding: 12,
    gap: 3,
  },
  category: {
    fontSize: 10,
    color: '#6C63FF',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  description: {
    fontSize: 12,
    color: '#777',
    lineHeight: 17,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  price: {
    fontSize: 17,
    fontWeight: '800',
    color: '#6C63FF',
  },
  rating: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
  },
  stock: {
    fontSize: 11,
    color: '#4CAF50',
    fontWeight: '600',
  },
});

export default ProductCard;

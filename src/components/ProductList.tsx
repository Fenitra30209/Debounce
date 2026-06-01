import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

import {
  Product,
  fetchProducts,
  searchProducts,
  ITEMS_PER_PAGE,
} from '../services/productService';
import { useDebounce } from '../hooks/useDebounce';
import ProductCard from './ProductCard';
import Pagination from './Pagination';

const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedSearch = useDebounce(searchQuery, 500);
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  const loadData = useCallback(async (query: string, page: number) => {
    setLoading(true);
    setError(null);
    try {
      const data =
        query.trim().length > 0
          ? await searchProducts(query.trim(), page)
          : await fetchProducts(page);
      setProducts(data.products);
      setTotalItems(data.total);
    } catch {
      setError('Erreur de chargement. Vérifiez votre connexion.');
      setProducts([]);
      setTotalItems(0);
    } finally {
      setLoading(false);
    }
  }, []);

  // Déclenché à chaque changement du debounce → reset page 1
  useEffect(() => {
    setCurrentPage(1);
    loadData(debouncedSearch, 1);
  }, [debouncedSearch, loadData]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    loadData(debouncedSearch, page);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🛍️ Produits</Text>
        {totalItems > 0 && (
          <Text style={styles.headerCount}>
            {totalItems} résultat{totalItems > 1 ? 's' : ''}
          </Text>
        )}
      </View>

      {/* Barre de recherche */}
      <View style={styles.searchWrapper}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher un produit…"
            placeholderTextColor="#bbb"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearBtn}>
              <Text style={styles.clearText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
        {searchQuery !== debouncedSearch && (
          <Text style={styles.debounceHint}>⏳ Recherche en cours…</Text>
        )}
      </View>

      {/* Contenu */}
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#6C63FF" />
          <Text style={styles.loadingText}>Chargement…</Text>
        </View>
      ) : error ? (
        <View style={styles.centered}>
          <Text style={styles.bigEmoji}>⚠️</Text>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity
            style={styles.retryBtn}
            onPress={() => loadData(debouncedSearch, currentPage)}>
            <Text style={styles.retryText}>Réessayer</Text>
          </TouchableOpacity>
        </View>
      ) : products.length === 0 ? (
        <View style={styles.centered}>
          <Text style={styles.bigEmoji}>🔎</Text>
          <Text style={styles.emptyTitle}>Aucun produit trouvé</Text>
          {debouncedSearch.length > 0 && (
            <Text style={styles.emptySubtitle}>pour « {debouncedSearch} »</Text>
          )}
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => <ProductCard product={item} />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f4f4fb',
    paddingTop: Platform.OS === 'android' ? 30 : 0,
  },
  header: {
    backgroundColor: '#6C63FF',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#fff',
  },
  headerCount: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
    marginBottom: 2,
  },
  searchWrapper: {
    backgroundColor: '#6C63FF',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 5,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: {
    flex: 1,
    height: 46,
    fontSize: 15,
    color: '#1a1a1a',
  },
  clearBtn: { padding: 8 },
  clearText: { fontSize: 14, color: '#aaa', fontWeight: '700' },
  debounceHint: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 11,
    marginTop: 6,
    marginLeft: 4,
  },
  list: {
    paddingTop: 10,
    paddingBottom: 24,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    gap: 10,
  },
  bigEmoji: { fontSize: 52 },
  loadingText: { fontSize: 15, color: '#888', marginTop: 8 },
  errorText: {
    fontSize: 15,
    color: '#e53935',
    textAlign: 'center',
    lineHeight: 22,
  },
  retryBtn: {
    backgroundColor: '#6C63FF',
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 8,
  },
  retryText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  emptyTitle: { fontSize: 17, fontWeight: '700', color: '#333' },
  emptySubtitle: { fontSize: 14, color: '#888' },
});

export default ProductList;

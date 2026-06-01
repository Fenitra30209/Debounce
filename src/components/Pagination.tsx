import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<Props> = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const getPages = (): (number | '...')[] => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages: (number | '...')[] = [1];
    if (currentPage > 3) pages.push('...');
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(i);
    }
    if (currentPage < totalPages - 2) pages.push('...');
    pages.push(totalPages);
    return pages;
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
        <TouchableOpacity
          style={[styles.btn, currentPage === 1 && styles.disabled]}
          onPress={() => currentPage > 1 && onPageChange(currentPage - 1)}
          disabled={currentPage === 1}>
          <Text style={styles.arrow}>‹</Text>
        </TouchableOpacity>

        {getPages().map((page, i) =>
          page === '...' ? (
            <View key={`d${i}`} style={styles.dots}><Text style={styles.dotsText}>…</Text></View>
          ) : (
            <TouchableOpacity
              key={page}
              style={[styles.btn, currentPage === page && styles.active]}
              onPress={() => onPageChange(page as number)}>
              <Text style={[styles.btnText, currentPage === page && styles.activeText]}>
                {page}
              </Text>
            </TouchableOpacity>
          )
        )}

        <TouchableOpacity
          style={[styles.btn, currentPage === totalPages && styles.disabled]}
          onPress={() => currentPage < totalPages && onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: 16,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 6,
  },
  btn: {
    minWidth: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f8',
    paddingHorizontal: 10,
  },
  active: {
    backgroundColor: '#6C63FF',
  },
  disabled: {
    opacity: 0.3,
  },
  btnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  activeText: {
    color: '#fff',
  },
  arrow: {
    fontSize: 20,
    fontWeight: '700',
    color: '#6C63FF',
  },
  dots: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 24,
  },
  dotsText: {
    fontSize: 14,
    color: '#aaa',
  },
});

export default Pagination;

import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Platform,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { Provider, useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import store from './src/store/index.js';
import { setBagItems } from './src/store/bagSlice.js';
import ProductCard from './src/components/ProductCard.js';
import SortModal from './src/components/SortModal.js';
import FilterModal from './src/components/FilterModal.js';
import BagScreen from './src/components/BagScreen.js';

const API_BASE_URL = 'http://192.168.1.3:5000';


function MainApp() {
  const dispatch = useDispatch();
  const [currentView, setCurrentView] = useState('products');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters & Sorting state
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [gender, setGender] = useState('');
  const [sort, setSort] = useState('newest');

  // Modals visibility
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const bagItems = useSelector(state => state.bag.items);
  const totalBagItemsCount = bagItems.reduce((acc, item) => acc + item.quantity, 0);

  // 1. Load persisted bag items on launch
  useEffect(() => {
    const loadBag = async () => {
      try {
        const storedBag = await AsyncStorage.getItem('shopping_bag');
        if (storedBag) {
          dispatch(setBagItems(JSON.parse(storedBag)));
        }
      } catch (err) {
        console.error('Error loading bag from AsyncStorage:', err);
      }
    };
    loadBag();
  }, [dispatch]);

  // 2. Fetch categories
  useEffect(() => {
    fetch(`${API_BASE_URL}/api/products/categories`)
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Error fetching categories:', err));
  }, []);

  // 3. Fetch products on filter/sort change
  const fetchProducts = () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (gender) params.append('gender', gender);
    if (sort) params.append('sort', sort);
    if (search) params.append('search', search);

    fetch(`${API_BASE_URL}/api/products?${params.toString()}`)
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching products:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProducts();
  }, [category, gender, sort, search]);

  const handleApplyFilters = (newCategory, newGender) => {
    setCategory(newCategory);
    setGender(newGender);
  };

  const handleClearFilters = () => {
    setCategory('');
    setGender('');
  };

  if (currentView === 'bag') {
    return <BagScreen onBack={() => setCurrentView('products')} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Top Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>Vaymp</Text>
        
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.headerIcon}>♡</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setCurrentView('bag')} style={styles.iconButton}>
            <Text style={styles.headerIcon}>🛒</Text>
            {totalBagItemsCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{totalBagItemsCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Input Bar */}
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          placeholder="Search products, brands..."
          placeholderTextColor="#9ca3af"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* Product count and active filters */}
      <View style={styles.filterInfoRow}>
        <Text style={styles.resultsText}>Showing {products.length} results</Text>
        {(category || gender) && (
          <TouchableOpacity onPress={handleClearFilters}>
            <Text style={styles.clearFiltersBtn}>Clear Filters</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Active filters chips list */}
      <View style={styles.chipsRow}>
        {category ? (
          <View style={styles.chip}>
            <Text style={styles.chipText}>Cat: {category}</Text>
            <TouchableOpacity onPress={() => setCategory('')}>
              <Text style={styles.chipClose}>✕</Text>
            </TouchableOpacity>
          </View>
        ) : null}
        {gender ? (
          <View style={styles.chip}>
            <Text style={styles.chipText}>Gender: {gender}</Text>
            <TouchableOpacity onPress={() => setGender('')}>
              <Text style={styles.chipClose}>✕</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </View>

      {/* Products Grid */}
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#4f46e5" />
          <Text style={styles.loadingText}>Loading catalog...</Text>
        </View>
      ) : products.length === 0 ? (
        <View style={styles.centered}>
          <Text style={styles.emptyTitle}>🛍️</Text>
          <Text style={styles.emptySubtitle}>No products found</Text>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item._id}
          numColumns={2}
          renderItem={({ item }) => <ProductCard product={item} />}
          contentContainerStyle={styles.listContent}
        />
      )}

      {/* Sticky Bottom Actions Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity onPress={() => setSortOpen(true)} style={styles.barButton}>
          <Text style={styles.barButtonIcon}>⇅</Text>
          <Text style={styles.barButtonText}>Sort by</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setFilterOpen(true)} style={[styles.barButton, styles.barButtonPrimary]}>
          <Text style={styles.barButtonIconPrimary}>☉</Text>
          <Text style={styles.barButtonTextPrimary}>Filters</Text>
        </TouchableOpacity>
      </View>

      {/* Sort Sheet */}
      <SortModal
        isOpen={sortOpen}
        onClose={() => setSortOpen(false)}
        selectedSort={sort}
        onSelectSort={setSort}
      />

      {/* Filter Sheet */}
      <FilterModal
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
        categories={categories}
        selectedCategory={category}
        selectedGender={gender}
        onApplyFilters={handleApplyFilters}
        onClearFilters={handleClearFilters}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <MainApp />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#f3f4f6'
  },
  logo: {
    fontSize: 22,
    fontWeight: '900',
    color: '#4f46e5',
    letterSpacing: -0.5
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  iconButton: {
    padding: 8,
    marginLeft: 8,
    position: 'relative'
  },
  headerIcon: {
    fontSize: 20,
    color: '#374151'
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#ef4444',
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center'
  },
  badgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: 'bold'
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 12
  },
  searchIcon: {
    fontSize: 14,
    color: '#9ca3af',
    marginRight: 8
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 13,
    color: '#1f2937'
  },
  filterInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8
  },
  resultsText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#9ca3af',
    textTransform: 'uppercase',
    letterSpacing: 0.5
  },
  clearFiltersBtn: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4f46e5'
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    marginBottom: 4
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#dbeafe',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
    marginBottom: 8
  },
  chipText: {
    fontSize: 10,
    color: '#2563eb',
    fontWeight: '600'
  },
  chipClose: {
    fontSize: 9,
    color: '#2563eb',
    fontWeight: 'bold',
    marginLeft: 6
  },
  listContent: {
    paddingHorizontal: 10,
    paddingBottom: 90
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80
  },
  loadingText: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '600',
    marginTop: 12
  },
  emptyTitle: {
    fontSize: 32
  },
  emptySubtitle: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: 'bold',
    marginTop: 12
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#f3f4f6',
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    gap: 12
  },
  barButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 16,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8
  },
  barButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4b5563'
  },
  barButtonIcon: {
    fontSize: 14,
    color: '#6b7280'
  },
  barButtonPrimary: {
    backgroundColor: '#4f46e5',
    borderColor: '#4f46e5'
  },
  barButtonTextPrimary: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff'
  },
  barButtonIconPrimary: {
    fontSize: 14,
    color: '#fff'
  }
});

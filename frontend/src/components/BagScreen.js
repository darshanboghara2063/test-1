import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromBag, increaseQuantity, decreaseQuantity } from '../store/bagSlice.js';

export default function BagScreen({ onBack }) {
  const dispatch = useDispatch();
  const bagItems = useSelector(state => state.bag.items);

  const [selectedItems, setSelectedItems] = useState(
    bagItems.reduce((acc, item) => ({ ...acc, [item._id]: true }), {})
  );

  const toggleItemSelection = (id) => {
    setSelectedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleDeselectAll = () => {
    const allDeselected = Object.keys(selectedItems).reduce((acc, id) => ({ ...acc, [id]: false }), {});
    setSelectedItems(allDeselected);
  };

  const activeBagItems = bagItems.filter(item => selectedItems[item._id]);
  const subtotal = activeBagItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const totalOriginal = activeBagItems.reduce((acc, item) => acc + ((item.originalPrice || item.price) * item.quantity), 0);
  const totalItemsCount = activeBagItems.reduce((acc, item) => acc + item.quantity, 0);
  const discountAmount = totalOriginal - subtotal;

  if (bagItems.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Bag</Text>
          <TouchableOpacity style={styles.favBtn}>
            <Text style={styles.favIcon}>♡</Text>
          </TouchableOpacity>
        </View>

        {/* Empty state content */}
        <View style={styles.emptyContent}>
          <Text style={styles.emptyTitle}>OOPS 😕</Text>
          <Text style={styles.emptySubtitle}>Your bag is empty.</Text>
          
          {/* Box graphic */}
          <View style={styles.boxWrapper}>
            <Text style={styles.boxEmoji}>📦</Text>
          </View>

          <Text style={styles.emptyPrompt}>Add items to your bag now</Text>
          
          <TouchableOpacity onPress={onBack} style={styles.shoppingBtn}>
            <Text style={styles.shoppingBtnText}>Start shopping</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bag</Text>
        <TouchableOpacity style={styles.favBtn}>
          <Text style={styles.favIcon}>♡</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {/* Delivery banner */}
        <View style={styles.deliveryCard}>
          <View style={styles.deliveryIconWrapper}>
            <Text style={styles.deliveryPin}>📍</Text>
          </View>
          <View style={styles.deliveryInfo}>
            <View style={styles.deliveryHeaderRow}>
              <Text style={styles.deliveryTitle}>Delivering in just 60 min</Text>
              <Text style={styles.arrowIcon}>▼</Text>
            </View>
            <Text style={styles.deliveryAddress} numberOfLines={1}>
              Full address - 29 Aparna Complex, Gurgaon...
            </Text>
          </View>
        </View>

        {/* Free Shipping Alert */}
        <View style={styles.promoBanner}>
          <Text style={styles.promoBadge}>✓</Text>
          <Text style={styles.promoText}>Yayy! Your order is eligible for FREE delivery.</Text>
        </View>

        {/* Deselect bar */}
        <View style={styles.deselectBar}>
          <TouchableOpacity onPress={handleDeselectAll}>
            <Text style={styles.deselectText}>Deselect all items</Text>
          </TouchableOpacity>
        </View>

        {/* Items list */}
        <View style={styles.itemsList}>
          {bagItems.map((item) => (
            <View key={item._id} style={styles.itemCard}>
              {/* Checkbox */}
              <TouchableOpacity
                onPress={() => toggleItemSelection(item._id)}
                style={[
                  styles.checkbox,
                  selectedItems[item._id] && styles.checkboxChecked
                ]}
              >
                {selectedItems[item._id] && <Text style={styles.checkboxCheck}>✓</Text>}
              </TouchableOpacity>

              {/* Product Image */}
              <Image source={{ uri: item.image }} style={styles.itemImage} resizeMode="cover" />

              {/* Product Details */}
              <View style={styles.itemDetails}>
                <Text style={styles.itemBrand}>{item.brand}</Text>
                <Text style={styles.itemTitle} numberOfLines={2}>{item.title}</Text>
                
                <View style={styles.itemPriceRow}>
                  <Text style={styles.itemPrice}>₹{item.price}</Text>
                  {item.originalPrice && item.originalPrice > item.price && (
                    <Text style={styles.itemOriginalPrice}>₹{item.originalPrice}</Text>
                  )}
                  {item.tryAndBuy && (
                    <View style={styles.badgeWrapper}>
                      <Text style={styles.badgeText}>TRY N BUY</Text>
                    </View>
                  )}
                </View>

                {/* Counter controls */}
                <View style={styles.counter}>
                  <TouchableOpacity
                    onPress={() => dispatch(decreaseQuantity(item._id))}
                    style={styles.counterBtn}
                  >
                    <Text style={styles.counterBtnText}>{item.quantity === 1 ? '🗑' : '−'}</Text>
                  </TouchableOpacity>
                  <Text style={styles.counterValue}>{item.quantity}</Text>
                  <TouchableOpacity
                    onPress={() => dispatch(increaseQuantity(item._id))}
                    style={styles.counterBtn}
                  >
                    <Text style={styles.counterBtnText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Bill summary */}
        {activeBagItems.length > 0 && (
          <View style={styles.billCard}>
            <Text style={styles.billHeader}>Bill Details</Text>
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Bag Total ({totalItemsCount} items)</Text>
              <Text style={styles.billValue}>₹{totalOriginal}</Text>
            </View>
            {discountAmount > 0 && (
              <View style={styles.billRow}>
                <Text style={[styles.billLabel, styles.discountText]}>Bag Discount</Text>
                <Text style={styles.discountValue}>-₹{discountAmount}</Text>
              </View>
            )}
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Delivery Fee</Text>
              <Text style={styles.freeText}>FREE</Text>
            </View>
            <View style={[styles.billRow, styles.grandTotalRow]}>
              <Text style={styles.grandTotalLabel}>Grand Total</Text>
              <Text style={styles.grandTotalValue}>₹{subtotal}</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Checkout Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          disabled={activeBagItems.length === 0}
          style={[
            styles.checkoutBtn,
            activeBagItems.length === 0 && styles.checkoutBtnDisabled
          ]}
        >
          <Text style={styles.checkoutBtnText}>Proceed to pay</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb'
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#fff'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 44,
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#f3f4f6'
  },
  backBtn: {
    padding: 8
  },
  backIcon: {
    fontSize: 20,
    color: '#374151',
    fontWeight: 'bold'
  },
  headerTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1f2937',
    marginRight: 8
  },
  favBtn: {
    padding: 8
  },
  favIcon: {
    fontSize: 20,
    color: '#374151'
  },
  emptyContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    textTransform: 'uppercase',
    letterSpacing: 1
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '600',
    marginTop: 4,
    marginBottom: 32
  },
  boxWrapper: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32
  },
  boxEmoji: {
    fontSize: 64
  },
  emptyPrompt: {
    fontSize: 11,
    color: '#9ca3af',
    fontWeight: '500',
    marginBottom: 24
  },
  shoppingBtn: {
    width: '100%',
    maxWidth: 260,
    backgroundColor: '#4f46e5',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    elevation: 2
  },
  shoppingBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold'
  },
  scroll: {
    flex: 1
  },
  scrollContent: {
    paddingBottom: 100
  },
  deliveryCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderColor: '#f3f4f6'
  },
  deliveryIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#fef3c7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },
  deliveryPin: {
    fontSize: 16
  },
  deliveryInfo: {
    flex: 1
  },
  deliveryHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  deliveryTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1f2937'
  },
  arrowIcon: {
    fontSize: 8,
    color: '#9ca3af',
    transform: [{ rotate: '90deg' }]
  },
  deliveryAddress: {
    fontSize: 10,
    color: '#9ca3af',
    marginTop: 2
  },
  promoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eff6ff',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: '#dbeafe'
  },
  promoBadge: {
    fontSize: 11,
    color: '#2563eb',
    fontWeight: 'bold',
    marginRight: 6
  },
  promoText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#1d4ed8'
  },
  deselectBar: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#f3f4f6'
  },
  deselectText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2563eb'
  },
  itemsList: {
    padding: 16
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    elevation: 1
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#d1d5db',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginRight: 12
  },
  checkboxChecked: {
    backgroundColor: '#4f46e5',
    borderColor: '#4f46e5'
  },
  checkboxCheck: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold'
  },
  itemImage: {
    width: 72,
    height: 88,
    borderRadius: 12,
    backgroundColor: '#f9fafb',
    marginRight: 12
  },
  itemDetails: {
    flex: 1
  },
  itemBrand: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1f2937'
  },
  itemTitle: {
    fontSize: 10,
    color: '#6b7280',
    marginTop: 2
  },
  itemPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6
  },
  itemPrice: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#111827'
  },
  itemOriginalPrice: {
    textDecorationLine: 'line-through',
    fontSize: 9,
    color: '#9ca3af',
    marginLeft: 6
  },
  badgeWrapper: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 2,
    marginLeft: 6
  },
  badgeText: {
    color: '#2563eb',
    fontSize: 7,
    fontWeight: 'bold'
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#f3f4f6',
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 2,
    width: 72,
    justifyContent: 'space-between',
    marginTop: 10
  },
  counterBtn: {
    paddingHorizontal: 6
  },
  counterBtnText: {
    fontSize: 12,
    color: '#4b5563',
    fontWeight: 'bold'
  },
  counterValue: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151'
  },
  billCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: '#f0f0f0'
  },
  billHeader: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1f2937',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4
  },
  billLabel: {
    fontSize: 11,
    color: '#6b7280'
  },
  billValue: {
    fontSize: 11,
    color: '#374151'
  },
  discountText: {
    color: '#16a34a',
    fontWeight: '500'
  },
  discountValue: {
    fontSize: 11,
    color: '#16a34a',
    fontWeight: '500'
  },
  freeText: {
    fontSize: 11,
    color: '#16a34a',
    fontWeight: 'bold'
  },
  grandTotalRow: {
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#e5e7eb',
    marginTop: 8,
    paddingTop: 8
  },
  grandTotalLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#111827'
  },
  grandTotalValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#111827'
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 16,
    borderTopWidth: 1,
    borderColor: '#f3f4f6'
  },
  checkoutBtn: {
    backgroundColor: '#4f46e5',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    elevation: 2
  },
  checkoutBtnDisabled: {
    backgroundColor: '#e5e7eb',
    elevation: 0
  },
  checkoutBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold'
  }
});

import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { addToBag, removeFromBag } from '../store/bagSlice.js';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const bagItems = useSelector(state => state.bag.items);
  const isInBag = bagItems.some(item => item._id === product._id);

  const calculateDiscount = () => {
    if (!product.originalPrice || product.originalPrice <= product.price) return null;
    const discount = ((product.originalPrice - product.price) / product.originalPrice) * 100;
    return Math.round(discount);
  };

  const discountPercent = calculateDiscount();

  const handleBagAction = () => {
    if (isInBag) {
      dispatch(removeFromBag(product._id));
    } else {
      dispatch(addToBag(product));
    }
  };

  return (
    <View style={styles.card}>
      {/* Image container */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
        
        {/* Heart Wishlist button */}
        <TouchableOpacity style={styles.heartButton}>
          <Text style={styles.heartIcon}>♡</Text>
        </TouchableOpacity>

        {/* Try N Buy overlay */}
        {product.tryAndBuy && (
          <View style={styles.tryAndBuyBadge}>
            <Text style={styles.tryAndBuyText}>TRY N BUY</Text>
          </View>
        )}
      </View>

      {/* Details info */}
      <View style={styles.details}>
        <Text style={styles.brand} numberOfLines={1}>{product.brand}</Text>
        <Text style={styles.title} numberOfLines={1}>{product.title}</Text>
        
        {/* Prices row */}
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{product.price}</Text>
          {product.originalPrice && product.originalPrice > product.price && (
            <>
              <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
              {discountPercent && (
                <Text style={styles.discountText}>{discountPercent}% OFF</Text>
              )}
            </>
          )}
        </View>

        {/* Add/Remove Action Button */}
        <TouchableOpacity
          onPress={handleBagAction}
          style={[styles.button, isInBag ? styles.buttonInBag : styles.buttonAdd]}
        >
          <Text style={[styles.buttonText, isInBag ? styles.buttonTextInBag : styles.buttonTextAdd]}>
            {isInBag ? 'Remove from Bag' : 'Add to Bag'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    margin: 6,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#f0f0f0',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 }
  },
  imageContainer: {
    aspectRatio: 0.8,
    backgroundColor: '#f9f9f9',
    position: 'relative'
  },
  image: {
    width: '100%',
    height: '100%'
  },
  heartButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 20,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2
  },
  heartIcon: {
    fontSize: 18,
    color: '#888',
    marginTop: -2
  },
  tryAndBuyBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: '#2563eb',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4
  },
  tryAndBuyText: {
    color: '#fff',
    fontSize: 8,
    fontWeight: 'bold'
  },
  details: {
    padding: 10
  },
  brand: {
    fontWeight: 'bold',
    fontSize: 12,
    color: '#1f2937'
  },
  title: {
    color: '#6b7280',
    fontSize: 10,
    marginTop: 2
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 6
  },
  price: {
    fontWeight: 'bold',
    fontSize: 13,
    color: '#111827'
  },
  originalPrice: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
    fontSize: 10,
    marginLeft: 4
  },
  discountText: {
    color: '#f97316',
    fontSize: 8,
    fontWeight: 'bold',
    marginLeft: 4
  },
  button: {
    marginTop: 10,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center'
  },
  buttonAdd: {
    backgroundColor: '#4f46e5'
  },
  buttonInBag: {
    backgroundColor: '#f3f4f6'
  },
  buttonText: {
    fontSize: 11,
    fontWeight: '600'
  },
  buttonTextAdd: {
    color: '#fff'
  },
  buttonTextInBag: {
    color: '#374151'
  }
});

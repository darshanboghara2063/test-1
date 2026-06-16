import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';

export default function SortModal({ isOpen, onClose, selectedSort, onSelectSort }) {
  const options = [
    { label: 'Newest arrivals', value: 'newest' },
    { label: 'Price - low to high', value: 'price_asc' },
    { label: 'Price - high to low', value: 'price_desc' },
    { label: 'Rating - high to low', value: 'rating_desc' },
  ];

  return (
    <Modal
      transparent
      visible={isOpen}
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <View style={styles.bottomSheet} onStartShouldSetResponder={() => true}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Sort by</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Options */}
          <View style={styles.optionsList}>
            {options.map((option) => (
              <TouchableOpacity
                key={option.value}
                onPress={() => {
                  onSelectSort(option.value);
                  onClose();
                }}
                style={styles.optionItem}
              >
                <Text
                  style={[
                    styles.optionLabel,
                    selectedSort === option.value && styles.optionLabelSelected
                  ]}
                >
                  {option.label}
                </Text>
                {selectedSort === option.value && (
                  <View style={styles.selectedIndicator} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end'
  },
  bottomSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '50%'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'between',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderColor: '#f3f4f6'
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    flex: 1
  },
  closeBtn: {
    padding: 4
  },
  closeText: {
    fontSize: 16,
    color: '#9ca3af',
    fontWeight: 'bold'
  },
  optionsList: {
    marginTop: 8
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: '#f9fafb'
  },
  optionLabel: {
    fontSize: 14,
    color: '#4b5563',
    fontWeight: '500'
  },
  optionLabelSelected: {
    color: '#4f46e5',
    fontWeight: '700'
  },
  selectedIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4f46e5'
  }
});

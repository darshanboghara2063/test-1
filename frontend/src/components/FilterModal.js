import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView } from 'react-native';

export default function FilterModal({
  isOpen,
  onClose,
  categories,
  selectedCategory,
  selectedGender,
  onApplyFilters,
  onClearFilters
}) {
  const [activeTab, setActiveTab] = useState('category');
  const [tempCategory, setTempCategory] = useState(selectedCategory);
  const [tempGender, setTempGender] = useState(selectedGender);

  const tabs = [
    { id: 'category', label: 'Category' },
    { id: 'gender', label: 'Gender' },
    { id: 'brand', label: 'Brand (Static)' },
    { id: 'price', label: 'Price (Static)' },
  ];

  const genders = ['Men', 'Women', 'Boys', 'Girls', 'Unisex'];

  const handleApply = () => {
    onApplyFilters(tempCategory, tempGender);
    onClose();
  };

  const handleClear = () => {
    setTempCategory('');
    setTempGender('');
    onClearFilters();
    onClose();
  };

  return (
    <Modal
      transparent
      visible={isOpen}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Filters</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Body */}
          <View style={styles.body}>
            {/* Left Sidebar */}
            <View style={styles.sidebar}>
              {tabs.map((tab) => (
                <TouchableOpacity
                  key={tab.id}
                  onPress={() => setActiveTab(tab.id)}
                  style={[
                    styles.tabButton,
                    activeTab === tab.id && styles.tabButtonActive
                  ]}
                >
                  <Text
                    style={[
                      styles.tabLabel,
                      activeTab === tab.id && styles.tabLabelActive
                    ]}
                  >
                    {tab.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Right Pane */}
            <ScrollView style={styles.pane} contentContainerStyle={styles.paneContent}>
              {activeTab === 'category' && (
                <View>
                  <Text style={styles.paneTitle}>Select Category</Text>
                  <TouchableOpacity
                    onPress={() => setTempCategory('')}
                    style={[
                      styles.optionButton,
                      tempCategory === '' && styles.optionButtonActive
                    ]}
                  >
                    <Text style={[styles.optionLabel, tempCategory === '' && styles.optionLabelActive]}>
                      All Categories
                    </Text>
                  </TouchableOpacity>
                  {categories.map((cat) => (
                    <TouchableOpacity
                      key={cat}
                      onPress={() => setTempCategory(cat)}
                      style={[
                        styles.optionButton,
                        tempCategory === cat && styles.optionButtonActive
                      ]}
                    >
                      <Text style={[styles.optionLabel, tempCategory === cat && styles.optionLabelActive]}>
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              {activeTab === 'gender' && (
                <View>
                  <Text style={styles.paneTitle}>Select Gender</Text>
                  <View style={styles.grid}>
                    {genders.map((g) => (
                      <TouchableOpacity
                        key={g}
                        onPress={() => setTempGender(g)}
                        style={[
                          styles.genderCard,
                          tempGender === g && styles.genderCardActive
                        ]}
                      >
                        <Text style={[styles.genderText, tempGender === g && styles.genderTextActive]}>
                          {g}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}

              {activeTab !== 'category' && activeTab !== 'gender' && (
                <View style={styles.placeholderContainer}>
                  <Text style={styles.placeholder}>This filter is static for demo purposes.</Text>
                </View>
              )}
            </ScrollView>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <TouchableOpacity onPress={handleClear} style={styles.clearBtn}>
              <Text style={styles.clearBtnText}>Clear all</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleApply} style={styles.applyBtn}>
              <Text style={styles.applyBtnText}>Apply Filter</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end'
  },
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '75%',
    flexDirection: 'column'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'between',
    padding: 20,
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
  body: {
    flex: 1,
    flexDirection: 'row'
  },
  sidebar: {
    width: '35%',
    backgroundColor: '#f9fafb',
    borderRightWidth: 1,
    borderColor: '#f3f4f6'
  },
  tabButton: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderLeftWidth: 4,
    borderColor: 'transparent'
  },
  tabButtonActive: {
    backgroundColor: '#fff',
    borderColor: '#4f46e5'
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280'
  },
  tabLabelActive: {
    color: '#4f46e5'
  },
  pane: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16
  },
  paneContent: {
    paddingBottom: 24
  },
  paneTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#9ca3af',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12
  },
  optionButton: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#f3f4f6'
  },
  optionButtonActive: {
    backgroundColor: '#eff6ff',
    borderColor: '#bfdbfe'
  },
  optionLabel: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '500'
  },
  optionLabelActive: {
    color: '#2563eb',
    fontWeight: '600'
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    margin: -4
  },
  genderCard: {
    width: '46%',
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingVertical: 12,
    margin: '2%',
    alignItems: 'center'
  },
  genderCardActive: {
    backgroundColor: '#4f46e5',
    borderColor: '#4f46e5'
  },
  genderText: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '600'
  },
  genderTextActive: {
    color: '#fff'
  },
  placeholderContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40
  },
  placeholder: {
    fontSize: 11,
    color: '#9ca3af',
    textAlign: 'center'
  },
  footer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderColor: '#f3f4f6',
    gap: 12
  },
  clearBtn: {
    flex: 1,
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center'
  },
  clearBtnText: {
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '600'
  },
  applyBtn: {
    flex: 1,
    backgroundColor: '#4f46e5',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center'
  },
  applyBtnText: {
    fontSize: 13,
    color: '#fff',
    fontWeight: '600'
  }
});

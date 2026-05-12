/**
 * ShowChallanScreen - List of all challans with search and filter
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useApp } from '../../context/AppContext';
import { Typography } from '../../utils/typography';
import { formatCurrency } from '../../utils/formatters';
import GradientHeader from '../../widgets/GradientHeader';
import EmptyState from '../../widgets/EmptyState';
import { SkeletonCard } from '../../widgets/SkeletonLoader';

const ShowChallanScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const { challans } = useApp();
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
      setFilteredData(challans);
    }, 1000);
    return () => clearTimeout(timer);
  }, [challans]);

  useEffect(() => {
    if (!search.trim()) {
      setFilteredData(challans);
    } else {
      const q = search.toLowerCase();
      setFilteredData(
        challans.filter(
          (c) =>
            c.challanNumber.toLowerCase().includes(q) ||
            c.partyName.toLowerCase().includes(q) ||
            c.description?.toLowerCase().includes(q)
        )
      );
    }
  }, [search, challans]);

  const renderChallanCard = ({ item, index }) => {
    return (
      <Animated.View>
        <TouchableOpacity
          style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
          activeOpacity={0.7}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.challanBadge, { backgroundColor: colors.primary + '15' }]}>
              <Text style={[styles.challanBadgeText, { color: colors.primary }]}>
                {item.challanNumber}
              </Text>
            </View>
            <Text style={[styles.cardDate, { color: colors.textSecondary }]}>{item.date}</Text>
          </View>

          <View style={styles.cardBody}>
            <View style={styles.cardRow}>
              <Ionicons name="business-outline" size={16} color={colors.textTertiary} />
              <Text style={[styles.cardParty, { color: colors.text }]} numberOfLines={1}>
                {item.partyName}
              </Text>
            </View>
            {item.description && (
              <Text style={[styles.cardDesc, { color: colors.textSecondary }]} numberOfLines={2}>
                {item.description}
              </Text>
            )}
          </View>

          <View style={styles.cardFooter}>
            <View style={[styles.amountBox, { backgroundColor: colors.accent + '15' }]}>
              <Text style={[styles.amountText, { color: colors.accent }]}>
                {formatCurrency(item.amount)}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <GradientHeader
        title="Challans"
        subtitle={`${challans.length} total records`}
        showBack
        onBack={() => navigation.goBack()}
        rightIcon="add-circle-outline"
        onRightPress={() => navigation.navigate('AddChallan')}
      />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={20} color={colors.textTertiary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search challans..."
            placeholderTextColor={colors.textTertiary}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={20} color={colors.textTertiary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {loading ? (
        <View style={styles.listContent}>
          {[1, 2, 3, 4].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </View>
      ) : filteredData.length === 0 ? (
        <EmptyState
          icon="document-text-outline"
          title="No Challans Found"
          message={search ? 'Try a different search term' : 'Start by adding your first challan'}
          actionLabel="Add Challan"
          onAction={() => navigation.navigate('AddChallan')}
        />
      ) : (
        <FlatList
          data={filteredData}
          renderItem={renderChallanCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchContainer: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: 14, paddingHorizontal: 14, height: 48,
    borderWidth: 1,
  },
  searchInput: { flex: 1, ...Typography.body2, marginLeft: 10, paddingVertical: 0 },
  listContent: { paddingHorizontal: 20, paddingBottom: 24 },
  card: {
    borderRadius: 16, padding: 18, marginBottom: 14,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 12,
  },
  challanBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  challanBadgeText: { ...Typography.subtitle2, fontSize: 13 },
  cardDate: { ...Typography.caption },
  cardBody: { marginBottom: 14 },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  cardParty: { ...Typography.subtitle1, flex: 1 },
  cardDesc: { ...Typography.body2, marginTop: 4, lineHeight: 20 },
  cardFooter: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  amountBox: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  amountText: { ...Typography.subtitle2 },
});

export default ShowChallanScreen;

/**
 * ShowBiltyScreen - Card-based list of all bilties with route info
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../context/ThemeContext';
import { useApp } from '../../context/AppContext';
import { Typography } from '../../utils/typography';
import { formatCurrency } from '../../utils/formatters';
import GradientHeader from '../../widgets/GradientHeader';
import EmptyState from '../../widgets/EmptyState';
import { SkeletonCard } from '../../widgets/SkeletonLoader';

const ShowBiltyScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const { bilties } = useApp();
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      setFilteredData(bilties);
    }, 1000);
    return () => clearTimeout(timer);
  }, [bilties]);

  useEffect(() => {
    if (!search.trim()) {
      setFilteredData(bilties);
    } else {
      const q = search.toLowerCase();
      setFilteredData(
        bilties.filter(
          (b) =>
            b.biltyNumber.toLowerCase().includes(q) ||
            b.fromLocation.toLowerCase().includes(q) ||
            b.toLocation.toLowerCase().includes(q) ||
            b.goodsType.toLowerCase().includes(q)
        )
      );
    }
  }, [search, bilties]);

  const renderBiltyCard = ({ item }) => {
    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
        activeOpacity={0.7}
      >
        {/* Card Header */}
        <View style={styles.cardHeader}>
          <View style={[styles.biltyBadge, { backgroundColor: colors.primary + '15' }]}>
            <Ionicons name="receipt-outline" size={14} color={colors.primary} />
            <Text style={[styles.biltyBadgeText, { color: colors.primary }]}>
              {item.biltyNumber}
            </Text>
          </View>
          <Text style={[styles.cardDate, { color: colors.textTertiary }]}>{item.date}</Text>
        </View>

        {/* Route Section */}
        <View style={styles.routeSection}>
          <View style={styles.routePoint}>
            <View style={[styles.routeDot, { backgroundColor: colors.success }]} />
            <View>
              <Text style={[styles.routeLabel, { color: colors.textTertiary }]}>FROM</Text>
              <Text style={[styles.routeCity, { color: colors.text }]}>{item.fromLocation}</Text>
            </View>
          </View>

          <View style={styles.routeLine}>
            <View style={[styles.routeDash, { borderColor: colors.textTertiary }]} />
            <Ionicons name="arrow-forward" size={16} color={colors.textTertiary} />
            <View style={[styles.routeDash, { borderColor: colors.textTertiary }]} />
          </View>

          <View style={styles.routePoint}>
            <View style={[styles.routeDot, { backgroundColor: colors.accent }]} />
            <View>
              <Text style={[styles.routeLabel, { color: colors.textTertiary }]}>TO</Text>
              <Text style={[styles.routeCity, { color: colors.text }]}>{item.toLocation}</Text>
            </View>
          </View>
        </View>

        {/* Details Row */}
        <View style={[styles.detailsRow, { borderTopColor: colors.borderLight }]}>
          <View style={styles.detailItem}>
            <Ionicons name="cube-outline" size={16} color={colors.textTertiary} />
            <Text style={[styles.detailText, { color: colors.textSecondary }]}>{item.goodsType}</Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="barbell-outline" size={16} color={colors.textTertiary} />
            <Text style={[styles.detailText, { color: colors.textSecondary }]}>{item.weight}</Text>
          </View>
          <View style={[styles.chargesBox, { backgroundColor: colors.accent + '15' }]}>
            <Text style={[styles.chargesText, { color: colors.accent }]}>
              {formatCurrency(item.charges)}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <GradientHeader
        title="Bilties"
        subtitle={`${bilties.length} consignment notes`}
        showBack
        onBack={() => navigation.goBack()}
        rightIcon="add-circle-outline"
        onRightPress={() => navigation.navigate('AddBilty')}
      />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={20} color={colors.textTertiary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search bilties..."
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
          {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
        </View>
      ) : filteredData.length === 0 ? (
        <EmptyState
          icon="car-outline"
          title="No Bilties Found"
          message={search ? 'Try a different search term' : 'Add your first consignment note'}
          actionLabel="Add Bilty"
          onAction={() => navigation.navigate('AddBilty')}
        />
      ) : (
        <FlatList
          data={filteredData}
          renderItem={renderBiltyCard}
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
    borderRadius: 14, paddingHorizontal: 14, height: 48, borderWidth: 1,
  },
  searchInput: { flex: 1, ...Typography.body2, marginLeft: 10, paddingVertical: 0 },
  listContent: { paddingHorizontal: 20, paddingBottom: 24 },
  card: {
    borderRadius: 18, padding: 18, marginBottom: 14, borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 16,
  },
  biltyBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8,
  },
  biltyBadgeText: { ...Typography.subtitle2, fontSize: 13 },
  cardDate: { ...Typography.caption },
  routeSection: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    marginBottom: 16,
  },
  routePoint: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  routeDot: { width: 10, height: 10, borderRadius: 5 },
  routeLabel: { ...Typography.overline, fontSize: 9 },
  routeCity: { ...Typography.subtitle2, marginTop: 1 },
  routeLine: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    marginHorizontal: 8,
  },
  routeDash: { width: 16, borderTopWidth: 1.5, borderStyle: 'dashed' },
  detailsRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: 14, borderTopWidth: 1,
  },
  detailItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  detailText: { ...Typography.caption },
  chargesBox: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  chargesText: { ...Typography.subtitle2 },
});

export default ShowBiltyScreen;

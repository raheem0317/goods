/**
 * ShowLedgerScreen - List of ledger entries with running balance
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
import { useTheme } from '../../context/ThemeContext';
import { useApp } from '../../context/AppContext';
import { Typography } from '../../utils/typography';
import { formatCurrency } from '../../utils/formatters';
import GradientHeader from '../../widgets/GradientHeader';
import EmptyState from '../../widgets/EmptyState';
import { SkeletonCard } from '../../widgets/SkeletonLoader';

const ShowLedgerScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const { ledgerEntries } = useApp();
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [filteredData, setFilteredData] = useState([]);

  // Calculate running balance
  const totalDebit = ledgerEntries
    .filter((e) => e.type === 'debit')
    .reduce((sum, e) => sum + e.amount, 0);
  const totalCredit = ledgerEntries
    .filter((e) => e.type === 'credit')
    .reduce((sum, e) => sum + e.amount, 0);
  const balance = totalDebit - totalCredit;

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      setFilteredData(ledgerEntries);
    }, 1000);
    return () => clearTimeout(timer);
  }, [ledgerEntries]);

  useEffect(() => {
    if (!search.trim()) {
      setFilteredData(ledgerEntries);
    } else {
      const q = search.toLowerCase();
      setFilteredData(
        ledgerEntries.filter(
          (e) =>
            e.partyName.toLowerCase().includes(q) ||
            e.notes?.toLowerCase().includes(q)
        )
      );
    }
  }, [search, ledgerEntries]);

  const renderLedgerCard = ({ item }) => {
    const isDebit = item.type === 'debit';
    const typeColor = isDebit ? colors.debit : colors.credit;
    const typeIcon = isDebit ? 'arrow-up-circle' : 'arrow-down-circle';

    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
        activeOpacity={0.7}
      >
        <View style={styles.cardLeft}>
          <View style={[styles.typeIcon, { backgroundColor: typeColor + '15' }]}>
            <Ionicons name={typeIcon} size={24} color={typeColor} />
          </View>
        </View>
        <View style={styles.cardCenter}>
          <Text style={[styles.cardParty, { color: colors.text }]} numberOfLines={1}>
            {item.partyName}
          </Text>
          <Text style={[styles.cardNotes, { color: colors.textSecondary }]} numberOfLines={1}>
            {item.notes || 'No notes'}
          </Text>
          <Text style={[styles.cardDateText, { color: colors.textTertiary }]}>{item.date}</Text>
        </View>
        <View style={styles.cardRight}>
          <Text style={[styles.cardAmount, { color: typeColor }]}>
            {isDebit ? '+' : '-'} {formatCurrency(item.amount)}
          </Text>
          <View style={[styles.typeBadge, { backgroundColor: typeColor + '15' }]}>
            <Text style={[styles.typeBadgeText, { color: typeColor }]}>
              {item.type.toUpperCase()}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <GradientHeader
        title="Ledger"
        subtitle={`${ledgerEntries.length} transactions`}
        showBack
        onBack={() => navigation.goBack()}
        rightIcon="add-circle-outline"
        onRightPress={() => navigation.navigate('AddLedger')}
      />

      {/* Balance Summary */}
      <View style={styles.summaryRow}>
        <View style={[styles.summaryCard, { backgroundColor: colors.debit + '12' }]}>
          <Ionicons name="arrow-up-circle" size={18} color={colors.debit} />
          <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Debit</Text>
          <Text style={[styles.summaryValue, { color: colors.debit }]}>
            {formatCurrency(totalDebit)}
          </Text>
        </View>
        <View style={[styles.summaryCard, { backgroundColor: colors.credit + '12' }]}>
          <Ionicons name="arrow-down-circle" size={18} color={colors.credit} />
          <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Credit</Text>
          <Text style={[styles.summaryValue, { color: colors.credit }]}>
            {formatCurrency(totalCredit)}
          </Text>
        </View>
        <View style={[styles.summaryCard, { backgroundColor: colors.primary + '12' }]}>
          <Ionicons name="wallet" size={18} color={colors.primary} />
          <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Balance</Text>
          <Text style={[styles.summaryValue, { color: colors.primary }]}>
            {formatCurrency(Math.abs(balance))}
          </Text>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={20} color={colors.textTertiary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search ledger..."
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
          {[1, 2, 3, 4].map((i) => <SkeletonCard key={i} />)}
        </View>
      ) : filteredData.length === 0 ? (
        <EmptyState
          icon="book-outline"
          title="No Ledger Entries"
          message={search ? 'No matching transactions' : 'Add your first transaction'}
          actionLabel="Add Entry"
          onAction={() => navigation.navigate('AddLedger')}
        />
      ) : (
        <FlatList
          data={filteredData}
          renderItem={renderLedgerCard}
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
  summaryRow: {
    flexDirection: 'row', gap: 10,
    paddingHorizontal: 20, paddingTop: 16,
  },
  summaryCard: {
    flex: 1, borderRadius: 14, padding: 12, alignItems: 'center', gap: 4,
  },
  summaryLabel: { ...Typography.caption },
  summaryValue: { ...Typography.subtitle2, fontSize: 13 },
  searchContainer: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 6 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: 14, paddingHorizontal: 14, height: 48, borderWidth: 1,
  },
  searchInput: { flex: 1, ...Typography.body2, marginLeft: 10, paddingVertical: 0 },
  listContent: { paddingHorizontal: 20, paddingBottom: 24 },
  card: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1,
  },
  cardLeft: { marginRight: 14 },
  typeIcon: {
    width: 46, height: 46, borderRadius: 14,
    justifyContent: 'center', alignItems: 'center',
  },
  cardCenter: { flex: 1 },
  cardParty: { ...Typography.subtitle2, marginBottom: 2 },
  cardNotes: { ...Typography.caption, marginBottom: 2 },
  cardDateText: { ...Typography.caption, fontSize: 11 },
  cardRight: { alignItems: 'flex-end' },
  cardAmount: { ...Typography.subtitle2, marginBottom: 4 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  typeBadgeText: { ...Typography.overline, fontSize: 9 },
});

export default ShowLedgerScreen;

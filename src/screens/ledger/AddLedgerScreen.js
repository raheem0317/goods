/**
 * AddLedgerScreen - Form to add a new ledger entry with debit/credit toggle
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useApp } from '../../context/AppContext';
import { Typography } from '../../utils/typography';
import { formatDate } from '../../utils/formatters';
import GradientHeader from '../../widgets/GradientHeader';
import CustomTextField from '../../widgets/CustomTextField';
import CustomButton from '../../widgets/CustomButton';

const AddLedgerScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const { addLedgerEntry } = useApp();
  const [partyName, setPartyName] = useState('');
  const [type, setType] = useState('debit'); // debit or credit
  const [amount, setAmount] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!partyName.trim()) e.partyName = 'Party name is required';
    if (!amount.trim()) e.amount = 'Amount is required';
    else if (isNaN(amount)) e.amount = 'Amount must be a number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      addLedgerEntry({
        partyName,
        type,
        amount: parseFloat(amount),
        notes,
        date: formatDate(new Date()),
      });
      setLoading(false);
      Alert.alert('Success', 'Ledger entry added successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    }, 800);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <GradientHeader
        title="Add Ledger"
        subtitle="Create a new ledger entry"
        showBack
        onBack={() => navigation.goBack()}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.form}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.card, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
            <CustomTextField
              label="Party Name"
              value={partyName}
              onChangeText={setPartyName}
              placeholder="Enter party name"
              icon="business-outline"
              error={errors.partyName}
            />

            {/* Debit/Credit Toggle */}
            <Text style={[styles.toggleLabel, { color: colors.textSecondary }]}>
              Transaction Type
            </Text>
            <View style={styles.toggleRow}>
              <TouchableOpacity
                style={[
                  styles.toggleBtn,
                  {
                    backgroundColor: type === 'debit' ? colors.debit + '15' : colors.surface,
                    borderColor: type === 'debit' ? colors.debit : colors.border,
                  },
                ]}
                onPress={() => setType('debit')}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="arrow-up-circle"
                  size={22}
                  color={type === 'debit' ? colors.debit : colors.textTertiary}
                />
                <Text
                  style={[
                    styles.toggleText,
                    { color: type === 'debit' ? colors.debit : colors.textSecondary },
                  ]}
                >
                  Debit
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.toggleBtn,
                  {
                    backgroundColor: type === 'credit' ? colors.credit + '15' : colors.surface,
                    borderColor: type === 'credit' ? colors.credit : colors.border,
                  },
                ]}
                onPress={() => setType('credit')}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="arrow-down-circle"
                  size={22}
                  color={type === 'credit' ? colors.credit : colors.textTertiary}
                />
                <Text
                  style={[
                    styles.toggleText,
                    { color: type === 'credit' ? colors.credit : colors.textSecondary },
                  ]}
                >
                  Credit
                </Text>
              </TouchableOpacity>
            </View>

            <CustomTextField
              label="Amount (₹)"
              value={amount}
              onChangeText={setAmount}
              placeholder="Enter amount"
              icon="cash-outline"
              keyboardType="numeric"
              error={errors.amount}
            />
            <CustomTextField
              label="Notes"
              value={notes}
              onChangeText={setNotes}
              placeholder="Add notes (optional)"
              icon="create-outline"
              multiline
              numberOfLines={3}
            />

            <CustomButton
              title="Save Entry"
              onPress={handleSave}
              loading={loading}
              icon="checkmark-circle-outline"
              style={{ marginTop: 8 }}
            />
            <CustomButton
              title="Cancel"
              onPress={() => navigation.goBack()}
              variant="outline"
              style={{ marginTop: 10 }}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  form: { padding: 20, paddingBottom: 40 },
  card: {
    borderRadius: 20, padding: 24,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08, shadowRadius: 16, elevation: 4,
  },
  toggleLabel: {
    ...Typography.subtitle2,
    marginBottom: 10,
    marginLeft: 4,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  toggleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  toggleText: {
    ...Typography.subtitle2,
  },
});

export default AddLedgerScreen;

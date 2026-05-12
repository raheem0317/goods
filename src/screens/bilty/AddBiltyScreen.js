/**
 * AddBiltyScreen - Form to create a new bilty (consignment note)
 */

import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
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
import { useTheme } from '../../context/ThemeContext';
import { useApp } from '../../context/AppContext';
import { formatDate } from '../../utils/formatters';
import GradientHeader from '../../widgets/GradientHeader';
import CustomTextField from '../../widgets/CustomTextField';
import CustomButton from '../../widgets/CustomButton';

const AddBiltyScreen = ({ navigation, route }) => {
  const { colors } = useTheme();
  const { addBilty, bilties, ledgerEntries, addLedgerEntry } = useApp();
  
  // Get unique party names from existing ledger entries
  const uniqueParties = [...new Set(ledgerEntries.map(e => e.partyName))];

  // Get target challan from params or fallback to the most recent one
  const targetChallan = route.params?.challanNumber || 'General';

  // Count how many bilties exist for this specific challan to get the next index
  const existingBiltiesCount = bilties.filter(b => b.challanNumber === targetChallan).length;

  const [biltyNumber] = useState(`${targetChallan}-BL-${existingBiltiesCount}`);
  const [biltyRent, setBiltyRent] = useState('');
  const [isExistingLedger, setIsExistingLedger] = useState(true);
  const [selectedParty, setSelectedParty] = useState('');
  const [newPartyName, setNewPartyName] = useState('');
  const [transactionType, setTransactionType] = useState('debit');
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!biltyRent.trim()) e.biltyRent = 'Bilty rent is required';
    else if (isNaN(biltyRent)) e.biltyRent = 'Rent must be a number';
    
    if (isExistingLedger) {
      if (!selectedParty) e.party = 'Please select a ledger';
    } else {
      if (!newPartyName.trim()) e.party = 'Party name is required';
    }
    
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    const partyName = isExistingLedger ? selectedParty : newPartyName;
    setLoading(true);
    setTimeout(() => {
      // Save Bilty
      addBilty({
        biltyNumber,
        challanNumber: targetChallan,
        biltyRent: parseFloat(biltyRent),
        partyName,
        transactionType,
        date: formatDate(new Date()),
      });
      
      // Save corresponding Ledger Entry
      addLedgerEntry({
        partyName,
        type: transactionType,
        amount: parseFloat(biltyRent),
        notes: `Auto-generated from Bilty ${biltyNumber}`,
        date: formatDate(new Date()),
      });

      setLoading(false);
      Alert.alert('Success', 'Bilty and Ledger entry added successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    }, 800);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <GradientHeader
        title="Add Bilty"
        subtitle="Create a new consignment note"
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
              label="Bilty Number"
              value={biltyNumber}
              editable={false}
              icon="receipt-outline"
            />
            <CustomTextField
              label="Associated Challan"
              value={targetChallan}
              editable={false}
              icon="document-text-outline"
            />
            <CustomTextField
              label="Bilty Rent (Rs)"
              value={biltyRent}
              onChangeText={setBiltyRent}
              placeholder="Enter rent amount"
              icon="cash-outline"
              keyboardType="numeric"
              error={errors.biltyRent}
            />

            {/* Ledger Section */}
            <View style={styles.divider} />
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Ledger Details</Text>
            
            <View style={styles.toggleRow}>
              <TouchableOpacity
                style={[
                  styles.toggleHalf,
                  { backgroundColor: isExistingLedger ? colors.primary + '15' : colors.surface, borderColor: isExistingLedger ? colors.primary : colors.border }
                ]}
                onPress={() => { setIsExistingLedger(true); setShowDropdown(false); }}
              >
                <Text style={[styles.toggleText, { color: isExistingLedger ? colors.primary : colors.textSecondary }]}>Existing Ledger</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.toggleHalf,
                  { backgroundColor: !isExistingLedger ? colors.primary + '15' : colors.surface, borderColor: !isExistingLedger ? colors.primary : colors.border }
                ]}
                onPress={() => { setIsExistingLedger(false); setShowDropdown(false); }}
              >
                <Text style={[styles.toggleText, { color: !isExistingLedger ? colors.primary : colors.textSecondary }]}>New Ledger</Text>
              </TouchableOpacity>
            </View>

            {isExistingLedger ? (
              <View>
                <TouchableOpacity 
                  style={[styles.dropdownTrigger, { backgroundColor: colors.surface, borderColor: colors.border }]}
                  onPress={() => setShowDropdown(!showDropdown)}
                >
                  <Ionicons name="people-outline" size={20} color={colors.textTertiary} />
                  <Text style={[styles.dropdownValue, { color: selectedParty ? colors.text : colors.textTertiary }]}>
                    {selectedParty || 'Select Party Name'}
                  </Text>
                  <Ionicons name={showDropdown ? 'chevron-up' : 'chevron-down'} size={20} color={colors.textTertiary} />
                </TouchableOpacity>
                
                {showDropdown && (
                  <View style={[styles.dropdownMenu, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <ScrollView style={{ maxHeight: 150 }} nestedScrollEnabled>
                      {uniqueParties.map((party, index) => (
                        <TouchableOpacity 
                          key={index} 
                          style={styles.dropdownItem}
                          onPress={() => {
                            setSelectedParty(party);
                            setShowDropdown(false);
                          }}
                        >
                          <Text style={{ color: colors.text }}>{party}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                )}
                {errors.party && <Text style={[styles.errorText, { color: colors.error }]}>{errors.party}</Text>}
              </View>
            ) : (
              <CustomTextField
                label="New Party Name"
                value={newPartyName}
                onChangeText={setNewPartyName}
                placeholder="Enter party name"
                icon="person-add-outline"
                error={errors.party}
              />
            )}

            <View style={[styles.toggleRow, { marginTop: 12 }]}>
              <TouchableOpacity
                style={[
                  styles.toggleHalf,
                  { backgroundColor: transactionType === 'debit' ? colors.debit + '15' : colors.surface, borderColor: transactionType === 'debit' ? colors.debit : colors.border }
                ]}
                onPress={() => setTransactionType('debit')}
              >
                <Ionicons name="arrow-up-circle" size={18} color={transactionType === 'debit' ? colors.debit : colors.textTertiary} />
                <Text style={[styles.toggleText, { color: transactionType === 'debit' ? colors.debit : colors.textSecondary }]}>Debit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.toggleHalf,
                  { backgroundColor: transactionType === 'credit' ? colors.credit + '15' : colors.surface, borderColor: transactionType === 'credit' ? colors.credit : colors.border }
                ]}
                onPress={() => setTransactionType('credit')}
              >
                <Ionicons name="arrow-down-circle" size={18} color={transactionType === 'credit' ? colors.credit : colors.textTertiary} />
                <Text style={[styles.toggleText, { color: transactionType === 'credit' ? colors.credit : colors.textSecondary }]}>Credit</Text>
              </TouchableOpacity>
            </View>

            <CustomButton
              title="Save Bilty"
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
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  toggleHalf: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    gap: 6,
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '600',
  },
  dropdownTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    height: 52,
    borderRadius: 12,
    borderWidth: 1.5,
    marginBottom: 8,
  },
  dropdownValue: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  dropdownMenu: {
    borderRadius: 12,
    borderWidth: 1,
    marginTop: -4,
    marginBottom: 12,
    overflow: 'hidden',
    zIndex: 1000,
  },
  dropdownItem: {
    padding: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: '#F3F4F6',
  },
  errorText: {
    fontSize: 12,
    marginLeft: 4,
    marginBottom: 8,
  },
});

export default AddBiltyScreen;

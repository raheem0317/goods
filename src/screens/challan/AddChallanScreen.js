/**
 * AddChallanScreen - Form to create a new challan entry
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
import { formatDate, formatCurrency } from '../../utils/formatters';
import { Typography } from '../../utils/typography';
import GradientHeader from '../../widgets/GradientHeader';
import CustomTextField from '../../widgets/CustomTextField';
import CustomButton from '../../widgets/CustomButton';

const AddChallanScreen = ({ navigation }) => {
  const { colors, isDarkMode } = useTheme();
  const { addChallan, challans, bilties } = useApp();
  
  // Filter bilties for this specific challan
  const associatedBilties = bilties.filter(b => b.challanNumber === nextChallanNumber);
  const nextChallanNumber = `CH-${(challans.length + 1).toString().padStart(3, '0')}`;
  const [challanNumber] = useState(nextChallanNumber);
  const [date] = useState(formatDate(new Date()));
  
  // Refilter with state value just to be safe
  const currentBilties = bilties.filter(b => b.challanNumber === challanNumber);
  const totalBiltyRent = currentBilties.reduce((sum, b) => sum + b.biltyRent, 0);
  
  const [loadAmount, setLoadAmount] = useState('');
  const [biltyExpenses, setBiltyExpenses] = useState('');
  
  const [truckRent, setTruckRent] = useState('');
  const [unloadAmount, setUnloadAmount] = useState('');
  const [damageCharges, setDamageCharges] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const totalChallan = totalBiltyRent + (parseFloat(loadAmount) || 0) + (parseFloat(biltyExpenses) || 0);
  const totalExpense = (parseFloat(truckRent) || 0) + (parseFloat(unloadAmount) || 0) + (parseFloat(damageCharges) || 0);
  const saving = totalChallan - totalExpense;

  const validate = () => {
    return true; // No manual fields to validate anymore
  };

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      addChallan({
        challanNumber,
        date,
        partyName: 'N/A',
        amount: totalChallan,
        loadAmount: parseFloat(loadAmount) || 0,
        biltyExpenses: parseFloat(biltyExpenses) || 0,
        biltyRentTotal: totalBiltyRent,
        truckRent: parseFloat(truckRent) || 0,
        unloadAmount: parseFloat(unloadAmount) || 0,
        damageCharges: parseFloat(damageCharges) || 0,
        totalExpense,
        saving,
      });
      setLoading(false);
      Alert.alert('Success', 'Challan added successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    }, 800);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <GradientHeader
        title="Add Challan"
        subtitle="Create a new challan entry"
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
              label="Challan Number"
              value={challanNumber}
              editable={false}
              icon="document-text-outline"
            />
            <CustomTextField
              label="Date"
              value={date}
              editable={false}
              icon="calendar-outline"
            />

            <CustomTextField
              label="Load (Rs)"
              value={loadAmount}
              onChangeText={setLoadAmount}
              placeholder="Enter load amount"
              icon="bus-outline"
              keyboardType="numeric"
            />

            <CustomTextField
              label="Bilty Expenses (Rs)"
              value={biltyExpenses}
              onChangeText={setBiltyExpenses}
              placeholder="Enter expenses"
              icon="construct-outline"
              keyboardType="numeric"
            />

            <CustomTextField
              label="Total Challan (Rs)"
              value={formatCurrency(totalChallan)}
              editable={false}
              icon="calculator-outline"
            />

            <View style={styles.divider} />
            <Text style={styles.sectionTitleInCard}>Expense Details</Text>

            <CustomTextField
              label="Truck Rent (Rs)"
              value={truckRent}
              onChangeText={setTruckRent}
              placeholder="Enter truck rent"
              icon="car-sport-outline"
              keyboardType="numeric"
            />

            <CustomTextField
              label="Unload (Rs)"
              value={unloadAmount}
              onChangeText={setUnloadAmount}
              placeholder="Enter unload charges"
              icon="arrow-down-circle-outline"
              keyboardType="numeric"
            />

            <CustomTextField
              label="Damage / Deduction (Rs)"
              value={damageCharges}
              onChangeText={setDamageCharges}
              placeholder="Enter deductions"
              icon="alert-circle-outline"
              keyboardType="numeric"
            />

            <CustomTextField
              label="Total Expense (Rs)"
              value={formatCurrency(totalExpense)}
              editable={false}
              icon="trending-down-outline"
            />

            <CustomTextField
              label="Saving (Rs)"
              value={formatCurrency(saving)}
              editable={false}
              icon="star-outline"
              style={{ backgroundColor: isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)' }}
            />

            {/* Associated Bilties List (Above Buttons) */}
            {currentBilties.length > 0 && (
              <View style={styles.biltySectionInCard}>
                <View style={[styles.divider, { backgroundColor: colors.border }]} />
                <Text style={[styles.sectionTitleInCard, { color: colors.textSecondary }]}>Associated Bilties</Text>
                {currentBilties.map((bilty, idx) => (
                  <View 
                    key={idx} 
                    style={[styles.biltyItemInCard, { backgroundColor: colors.background }]}
                  >
                    <View style={styles.biltyInfo}>
                      <Text style={[styles.biltyIdInCard, { color: colors.text }]}>{bilty.biltyNumber}</Text>
                      <Text style={[styles.biltyDateInCard, { color: colors.textSecondary }]}>{bilty.date}</Text>
                    </View>
                    <Text style={[styles.biltyAmountInCard, { color: colors.primary }]}>
                      {formatCurrency(bilty.biltyRent)}
                    </Text>
                  </View>
                ))}
                
                <View style={[styles.divider, { backgroundColor: colors.border }]} />
              </View>
            )}

            <CustomButton
              title="Save Challan"
              onPress={handleSave}
              loading={loading}
              icon="checkmark-circle-outline"
              style={{ marginTop: 8 }}
            />
            <CustomButton
              title="Add Bilty for this Challan"
              onPress={() => navigation.navigate('AddBilty', { challanNumber })}
              variant="accent"
              icon="car-outline"
              style={{ marginTop: 10 }}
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
    marginVertical: 20,
  },
  biltySectionInCard: {
    marginTop: 10,
  },
  sectionTitleInCard: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  biltyItemInCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  biltyInfo: {
    flex: 1,
  },
  biltyIdInCard: {
    fontSize: 14,
    fontWeight: '600',
  },
  biltyDateInCard: {
    fontSize: 11,
    marginTop: 2,
  },
  biltyAmountInCard: {
    fontSize: 15,
    fontWeight: '700',
  },
  totalRowInCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  totalLabelInCard: {
    fontSize: 13,
    fontWeight: '600',
  },
  totalValueInCard: {
    fontSize: 18,
    fontWeight: '800',
  },
});

export default AddChallanScreen;

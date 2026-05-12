/**
 * EmptyState - Beautiful empty state component with illustration
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { Typography } from '../utils/typography';
import CustomButton from './CustomButton';

const EmptyState = ({ icon = 'file-tray-outline', title, message, actionLabel, onAction }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.iconCircle, { backgroundColor: colors.primaryGradientEnd + '15' }]}>
        <View style={[styles.iconInner, { backgroundColor: colors.primaryGradientEnd + '25' }]}>
          <Ionicons name={icon} size={48} color={colors.primary} />
        </View>
      </View>
      <Text style={[styles.title, { color: colors.text }]}>{title || 'No Data Yet'}</Text>
      <Text style={[styles.message, { color: colors.textSecondary }]}>
        {message || 'Start by adding your first entry.'}
      </Text>
      {actionLabel && onAction && (
        <CustomButton
          title={actionLabel}
          onPress={onAction}
          size="medium"
          fullWidth={false}
          style={{ marginTop: 20, paddingHorizontal: 32 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    minHeight: 300,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  iconInner: {
    width: 88,
    height: 88,
    borderRadius: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...Typography.h4,
    textAlign: 'center',
    marginBottom: 8,
  },
  message: {
    ...Typography.body2,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 260,
  },
});

export default EmptyState;

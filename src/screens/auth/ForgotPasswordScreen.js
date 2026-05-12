/**
 * ForgotPasswordScreen - Password reset with email input
 */

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Animated,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { Typography } from '../../utils/typography';
import CustomTextField from '../../widgets/CustomTextField';
import CustomButton from '../../widgets/CustomButton';

const ForgotPasswordScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleReset = () => {
    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  };

  return (
    <LinearGradient
      colors={[colors.primaryGradientStart, colors.primaryGradientEnd, colors.background]}
      locations={[0, 0.3, 0.6]}
      style={styles.gradient}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Animated.View style={[styles.header, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
              <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Reset Password</Text>
            <Text style={styles.headerSubtitle}>
              Enter your email to receive reset instructions
            </Text>
          </Animated.View>

          <Animated.View
            style={[
              styles.formCard,
              { backgroundColor: colors.surface, shadowColor: colors.shadowDark, opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
            ]}
          >
            {sent ? (
              <View style={styles.successContainer}>
                <View style={[styles.successIcon, { backgroundColor: colors.successLight }]}>
                  <Ionicons name="checkmark-circle" size={56} color={colors.success} />
                </View>
                <Text style={[styles.successTitle, { color: colors.text }]}>Email Sent!</Text>
                <Text style={[styles.successMessage, { color: colors.textSecondary }]}>
                  We've sent a password reset link to {email}. Please check your inbox.
                </Text>
                <CustomButton
                  title="Back to Login"
                  onPress={() => navigation.navigate('Login')}
                  icon="arrow-back-outline"
                  style={{ marginTop: 24 }}
                />
              </View>
            ) : (
              <>
                <View style={[styles.iconBox, { backgroundColor: colors.primary + '15' }]}>
                  <Ionicons name="key-outline" size={40} color={colors.primary} />
                </View>
                <Text style={[styles.formTitle, { color: colors.text }]}>Forgot your password?</Text>
                <Text style={[styles.formSubtitle, { color: colors.textSecondary }]}>
                  No worries, we'll send you a reset link to your registered email address.
                </Text>

                <CustomTextField
                  label="Email Address"
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your registered email"
                  icon="mail-outline"
                  keyboardType="email-address"
                  error={error}
                />

                <CustomButton
                  title="Send Reset Link"
                  onPress={handleReset}
                  loading={loading}
                  icon="send-outline"
                  style={{ marginTop: 8 }}
                />

                <TouchableOpacity
                  onPress={() => navigation.goBack()}
                  style={styles.backLink}
                >
                  <Ionicons name="arrow-back" size={16} color={colors.primary} />
                  <Text style={[styles.backLinkText, { color: colors.primary }]}>
                    Back to Login
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  gradient: { flex: 1 },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
    justifyContent: 'center',
  },
  header: { marginBottom: 28 },
  backBtn: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center', marginBottom: 16,
  },
  headerTitle: { ...Typography.h2, color: '#FFFFFF', fontWeight: '800' },
  headerSubtitle: { ...Typography.body1, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  formCard: {
    borderRadius: 24, padding: 28,
    shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.12, shadowRadius: 24, elevation: 10,
  },
  iconBox: {
    width: 72, height: 72, borderRadius: 20,
    justifyContent: 'center', alignItems: 'center',
    alignSelf: 'center', marginBottom: 20,
  },
  formTitle: { ...Typography.h4, textAlign: 'center', marginBottom: 8 },
  formSubtitle: { ...Typography.body2, textAlign: 'center', marginBottom: 28, lineHeight: 22 },
  backLink: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 24,
  },
  backLinkText: { ...Typography.subtitle2, marginLeft: 6 },
  successContainer: { alignItems: 'center', paddingVertical: 12 },
  successIcon: {
    width: 96, height: 96, borderRadius: 48,
    justifyContent: 'center', alignItems: 'center', marginBottom: 20,
  },
  successTitle: { ...Typography.h3, marginBottom: 8 },
  successMessage: { ...Typography.body2, textAlign: 'center', lineHeight: 22, maxWidth: 280 },
});

export default ForgotPasswordScreen;

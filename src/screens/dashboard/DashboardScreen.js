/**
 * DashboardScreen - Business analytics dashboard with cards and grid menu
 */

import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  StatusBar,
  Platform,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useApp } from '../../context/AppContext';
import { Typography } from '../../utils/typography';
import { formatCurrency } from '../../utils/formatters';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 64) / 2;

const menuItems = [
  { id: '1', title: 'Add Challan', icon: 'add-circle-outline', screen: 'AddChallan', color: '#0D7377', gradient: ['#0D7377', '#14A3A8'] },
  { id: '2', title: 'Show Challan', icon: 'document-text-outline', screen: 'ShowChallan', color: '#3B82F6', gradient: ['#3B82F6', '#60A5FA'] },
  { id: '3', title: 'Add Ledger', icon: 'journal-outline', screen: 'AddLedger', color: '#8B5CF6', gradient: ['#8B5CF6', '#A78BFA'] },
  { id: '4', title: 'Show Ledger', icon: 'book-outline', screen: 'ShowLedger', color: '#EC4899', gradient: ['#EC4899', '#F472B6'] },
  { id: '6', title: 'Show Bilty', icon: 'map-outline', screen: 'ShowBilty', color: '#10B981', gradient: ['#10B981', '#34D399'] },
];

const DashboardScreen = ({ navigation }) => {
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const { user, totalOutstanding, challans, ledgerEntries, bilties, logout } = useApp();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const cardAnims = useRef(menuItems.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();

    // Stagger menu card animations
    const staggerAnims = cardAnims.map((anim, index) =>
      Animated.timing(anim, {
        toValue: 1,
        duration: 400,
        delay: index * 80,
        useNativeDriver: true,
      })
    );
    Animated.stagger(80, staggerAnims).start();
  }, []);

  const renderStatCard = (title, value, icon, color, bgColor) => (
    <View style={[styles.statCard, { backgroundColor: bgColor }]}>
      <View style={[styles.statIconCircle, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={22} color={color} />
      </View>
      <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{title}</Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <LinearGradient
        colors={[colors.primaryGradientStart, colors.primaryGradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
        <View style={styles.headerContent}>
          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.userName}>{user?.name || 'User'} 👋</Text>
          </Animated.View>
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={toggleTheme} style={styles.headerBtn}>
              <Ionicons
                name={isDarkMode ? 'sunny-outline' : 'moon-outline'}
                size={22}
                color="#FFFFFF"
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={logout} style={styles.headerBtn}>
              <Ionicons name="log-out-outline" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Outstanding Amount Card */}
        <Animated.View
          style={[
            styles.outstandingCard,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <View style={styles.outstandingLeft}>
            <Text style={styles.outstandingLabel}>Total Outstanding</Text>
            <Text style={styles.outstandingAmount}>{formatCurrency(totalOutstanding)}</Text>
            <View style={styles.outstandingBadge}>
              <Ionicons name="trending-up" size={14} color="#10B981" />
              <Text style={styles.outstandingBadgeText}>Active Records</Text>
            </View>
          </View>
          <View style={styles.outstandingIconBox}>
            <Ionicons name="wallet-outline" size={36} color="rgba(255,255,255,0.9)" />
          </View>
        </Animated.View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Quick Stats */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Overview</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.statsRow}
        >
          {renderStatCard('Challans', challans.length, 'document-text', '#3B82F6', colors.surface)}
          {renderStatCard('Ledger', ledgerEntries.length, 'book', '#8B5CF6', colors.surface)}
          {/* {renderStatCard('Bilties', bilties.length, 'car', '#10B981', colors.surface)} */}
        </ScrollView>

        {/* Menu Grid */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
        <View style={styles.menuGrid}>
          {menuItems.map((item, index) => (
            <Animated.View
              key={item.id}
              style={[
                styles.menuCardWrapper,
                {
                  opacity: cardAnims[index],
                  transform: [
                    {
                      translateY: cardAnims[index].interpolate({
                        inputRange: [0, 1],
                        outputRange: [30, 0],
                      }),
                    },
                    {
                      scale: cardAnims[index].interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.9, 1],
                      }),
                    },
                  ],
                },
              ]}
            >
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => navigation.navigate(item.screen)}
                style={[styles.menuCard, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}
              >
                <LinearGradient
                  colors={item.gradient}
                  style={styles.menuIconCircle}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Ionicons name={item.icon} size={26} color="#FFFFFF" />
                </LinearGradient>
                <Text style={[styles.menuTitle, { color: colors.text }]}>{item.title}</Text>
                <Ionicons name="chevron-forward" size={16} color={colors.textTertiary} style={{ marginTop: 4 }} />
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        {/* Recent Activity */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Activity</Text>
        {challans.slice(0, 3).map((challan, idx) => (
          <TouchableOpacity
            key={challan.id}
            style={[styles.activityCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={() => navigation.navigate('ShowChallan')}
            activeOpacity={0.7}
          >
            <View style={[styles.activityDot, { backgroundColor: menuItems[0].gradient[0] }]} />
            <View style={styles.activityContent}>
              <Text style={[styles.activityTitle, { color: colors.text }]} numberOfLines={1}>
                {challan.challanNumber} - {challan.partyName}
              </Text>
              <Text style={[styles.activitySubtitle, { color: colors.textSecondary }]}>
                {challan.date} • {formatCurrency(challan.amount)}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
          </TouchableOpacity>
        ))}

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingTop: Platform.OS === 'ios' ? 58 : (StatusBar.currentHeight || 24) + 16,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greeting: { ...Typography.body2, color: 'rgba(255,255,255,0.8)' },
  userName: { ...Typography.h2, color: '#FFFFFF', fontWeight: '800', marginTop: 2 },
  headerActions: { flexDirection: 'row', gap: 8 },
  headerBtn: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center',
  },
  outstandingCard: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  outstandingLeft: { flex: 1 },
  outstandingLabel: { ...Typography.caption, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: 1 },
  outstandingAmount: { ...Typography.h1, color: '#FFFFFF', fontWeight: '800', marginTop: 4 },
  outstandingBadge: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(16,185,129,0.2)', paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 12, marginTop: 10, alignSelf: 'flex-start',
  },
  outstandingBadgeText: { ...Typography.caption, color: '#34D399', marginLeft: 4 },
  outstandingIconBox: {
    width: 64, height: 64, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center', alignItems: 'center',
  },
  scrollContent: { paddingHorizontal: 20, paddingTop: 24 },
  sectionTitle: { ...Typography.h4, marginBottom: 16, marginTop: 8 },
  statsRow: { gap: 16, paddingBottom: 12, paddingRight: 20 },
  statCard: {
    width: 160, borderRadius: 20, padding: 20,
    shadowColor: 'rgba(0,0,0,0.08)', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1, shadowRadius: 12, elevation: 4,
  },
  statIconCircle: {
    width: 48, height: 48, borderRadius: 16,
    justifyContent: 'center', alignItems: 'center', marginBottom: 14,
  },
  statValue: { ...Typography.h2, fontWeight: '800' },
  statLabel: { ...Typography.caption, marginTop: 4, fontSize: 13 },
  menuGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  menuCardWrapper: { width: CARD_WIDTH, marginBottom: 14 },
  menuCard: {
    borderRadius: 18, padding: 18, alignItems: 'center',
    shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08,
    shadowRadius: 12, elevation: 3,
  },
  menuIconCircle: {
    width: 54, height: 54, borderRadius: 18,
    justifyContent: 'center', alignItems: 'center', marginBottom: 12,
  },
  menuTitle: { ...Typography.subtitle2, textAlign: 'center' },
  activityCard: {
    flexDirection: 'row', alignItems: 'center',
    padding: 16, borderRadius: 14, marginBottom: 10,
    borderWidth: 1,
  },
  activityDot: {
    width: 10, height: 10, borderRadius: 5, marginRight: 14,
  },
  activityContent: { flex: 1 },
  activityTitle: { ...Typography.subtitle2 },
  activitySubtitle: { ...Typography.caption, marginTop: 2 },
});

export default DashboardScreen;

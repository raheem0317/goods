/**
 * CustomButton - Premium gradient button with loading state
 */

import React, { useRef } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  Animated,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { Typography } from '../utils/typography';

const CustomButton = ({
  title,
  onPress,
  variant = 'primary', // primary, secondary, outline, ghost
  icon,
  loading = false,
  disabled = false,
  style,
  textStyle,
  fullWidth = true,
  size = 'large', // large, medium, small
}) => {
  const { colors } = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
      tension: 100,
      friction: 5,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 100,
      friction: 5,
    }).start();
  };

  const sizeStyles = {
    large: { height: 54, paddingHorizontal: 24, borderRadius: 14 },
    medium: { height: 46, paddingHorizontal: 20, borderRadius: 12 },
    small: { height: 38, paddingHorizontal: 16, borderRadius: 10 },
  };

  const getContent = () => {
    if (loading) {
      return (
        <ActivityIndicator
          color={variant === 'outline' || variant === 'ghost' ? colors.primary : '#FFF'}
          size="small"
        />
      );
    }

    const textColor =
      variant === 'outline' || variant === 'ghost'
        ? colors.primary
        : variant === 'secondary'
        ? colors.text
        : '#FFFFFF';

    return (
      <View style={styles.content}>
        {icon && (
          <Ionicons
            name={icon}
            size={size === 'small' ? 16 : 20}
            color={textColor}
            style={styles.icon}
          />
        )}
        <Text
          style={[
            size === 'small' ? Typography.buttonSmall : Typography.button,
            { color: textColor },
            textStyle,
          ]}
        >
          {title}
        </Text>
      </View>
    );
  };

  if (variant === 'primary') {
    return (
      <Animated.View
        style={[
          { transform: [{ scale: scaleAnim }] },
          fullWidth && styles.fullWidth,
          style,
        ]}
      >
        <TouchableOpacity
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          disabled={disabled || loading}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={
              disabled
                ? [colors.textTertiary, colors.textTertiary]
                : [colors.primary, colors.primaryLight]
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[
              styles.button,
              sizeStyles[size],
              styles.shadow,
              { shadowColor: colors.primary },
            ]}
          >
            {getContent()}
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  if (variant === 'accent') {
    return (
      <Animated.View
        style={[
          { transform: [{ scale: scaleAnim }] },
          fullWidth && styles.fullWidth,
          style,
        ]}
      >
        <TouchableOpacity
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          disabled={disabled || loading}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[colors.accent, colors.accentLight]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[
              styles.button,
              sizeStyles[size],
              styles.shadow,
              { shadowColor: colors.accent },
            ]}
          >
            {getContent()}
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  return (
    <Animated.View
      style={[
        { transform: [{ scale: scaleAnim }] },
        fullWidth && styles.fullWidth,
        style,
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        activeOpacity={0.7}
        style={[
          styles.button,
          sizeStyles[size],
          variant === 'outline' && {
            backgroundColor: 'transparent',
            borderWidth: 1.5,
            borderColor: colors.primary,
          },
          variant === 'secondary' && {
            backgroundColor: colors.borderLight,
          },
          variant === 'ghost' && {
            backgroundColor: 'transparent',
          },
        ]}
      >
        {getContent()}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  fullWidth: {
    width: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: 8,
  },
  shadow: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
});

export default CustomButton;

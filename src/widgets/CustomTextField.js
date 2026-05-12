/**
 * CustomTextField - Premium reusable text input component
 * Features glassmorphism styling, icons, and smooth animations
 */

import React, { useState, useRef } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { Typography } from '../utils/typography';

const CustomTextField = ({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
  secureTextEntry = false,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  error,
  editable = true,
  onPress,
  rightIcon,
  onRightIconPress,
  style,
}) => {
  const { colors } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const animatedBorder = useRef(new Animated.Value(0)).current;

  const handleFocus = () => {
    setIsFocused(true);
    Animated.spring(animatedBorder, {
      toValue: 1,
      useNativeDriver: false,
      tension: 50,
      friction: 7,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    Animated.spring(animatedBorder, {
      toValue: 0,
      useNativeDriver: false,
      tension: 50,
      friction: 7,
    }).start();
  };

  const borderColor = animatedBorder.interpolate({
    inputRange: [0, 1],
    outputRange: [error ? colors.error : colors.border, colors.primary],
  });

  const Container = onPress ? TouchableOpacity : View;

  return (
    <View style={[styles.container, style]}>
      {label && (
        <Text style={[styles.label, { color: isFocused ? colors.primary : colors.textSecondary }]}>
          {label}
        </Text>
      )}
      <Container onPress={onPress} activeOpacity={0.7}>
        <Animated.View
          style={[
            styles.inputContainer,
            {
              backgroundColor: colors.surface,
              borderColor: borderColor,
              shadowColor: isFocused ? colors.primary : 'transparent',
              shadowOpacity: isFocused ? 0.15 : 0,
              shadowRadius: isFocused ? 8 : 0,
              elevation: isFocused ? 3 : 0,
            },
          ]}
        >
          {icon && (
            <Ionicons
              name={icon}
              size={20}
              color={isFocused ? colors.primary : colors.textTertiary}
              style={styles.icon}
            />
          )}
          <TextInput
            style={[
              styles.input,
              {
                color: colors.text,
                minHeight: multiline ? numberOfLines * 24 : undefined,
                textAlignVertical: multiline ? 'top' : 'center',
              },
            ]}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder || label}
            placeholderTextColor={colors.textTertiary}
            secureTextEntry={secureTextEntry && !showPassword}
            keyboardType={keyboardType}
            multiline={multiline}
            numberOfLines={numberOfLines}
            onFocus={handleFocus}
            onBlur={handleBlur}
            editable={editable && !onPress}
          />
          {secureTextEntry && (
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.rightIconBtn}
            >
              <Ionicons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color={colors.textTertiary}
              />
            </TouchableOpacity>
          )}
          {rightIcon && (
            <TouchableOpacity
              onPress={onRightIconPress}
              style={styles.rightIconBtn}
            >
              <Ionicons name={rightIcon} size={20} color={colors.textTertiary} />
            </TouchableOpacity>
          )}
        </Animated.View>
      </Container>
      {error && (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={14} color={colors.error} />
          <Text style={[styles.errorText, { color: colors.error }]}>{error}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },
  label: {
    ...Typography.subtitle2,
    marginBottom: 8,
    marginLeft: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 14,
    minHeight: 52,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    ...Typography.body1,
    paddingVertical: 12,
  },
  rightIconBtn: {
    padding: 6,
    marginLeft: 4,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    marginLeft: 4,
  },
  errorText: {
    ...Typography.caption,
    marginLeft: 4,
  },
});

export default CustomTextField;

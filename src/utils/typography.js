/**
 * Typography configuration
 * Uses system fonts with fallback styling
 */

import { Platform } from 'react-native';

const fontFamily = Platform.select({
  ios: 'System',
  android: 'Roboto',
  default: 'System',
});

export const Typography = {
  h1: {
    fontFamily,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  h2: {
    fontFamily,
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  h3: {
    fontFamily,
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  h4: {
    fontFamily,
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0,
  },
  subtitle1: {
    fontFamily,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  subtitle2: {
    fontFamily,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  body1: {
    fontFamily,
    fontSize: 16,
    fontWeight: '400',
    letterSpacing: 0.2,
    lineHeight: 24,
  },
  body2: {
    fontFamily,
    fontSize: 14,
    fontWeight: '400',
    letterSpacing: 0.15,
    lineHeight: 20,
  },
  caption: {
    fontFamily,
    fontSize: 12,
    fontWeight: '400',
    letterSpacing: 0.3,
    lineHeight: 16,
  },
  overline: {
    fontFamily,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  button: {
    fontFamily,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  buttonSmall: {
    fontFamily,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
};

export default Typography;

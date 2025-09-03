import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { THEME } from '../../constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  style?: any;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
}) => {
  const buttonStyle = [
    styles.button,
    styles[variant],
    styles[size],
    disabled && styles.disabled,
    style,
  ];

  const textStyle = [
    styles.text,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    disabled && styles.disabledText,
  ];

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={THEME.colors.WHITE} size="small" />
      ) : (
        <Text style={textStyle}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: THEME.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  primary: {
    backgroundColor: THEME.colors.GREEN,
  },
  secondary: {
    backgroundColor: THEME.colors.GOLD,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: THEME.colors.GREEN,
  },
  small: {
    paddingVertical: THEME.spacing.sm,
    paddingHorizontal: THEME.spacing.md,
    minHeight: 36,
  },
  medium: {
    paddingVertical: THEME.spacing.md,
    paddingHorizontal: THEME.spacing.lg,
    minHeight: 48,
  },
  large: {
    paddingVertical: THEME.spacing.lg,
    paddingHorizontal: THEME.spacing.xl,
    minHeight: 56,
  },
  disabled: {
    backgroundColor: THEME.colors.LIGHT_GRAY,
    borderColor: THEME.colors.LIGHT_GRAY,
  },
  text: {
    fontWeight: THEME.fontWeight.medium,
  },
  primaryText: {
    color: THEME.colors.WHITE,
  },
  secondaryText: {
    color: THEME.colors.BLACK,
  },
  outlineText: {
    color: THEME.colors.GREEN,
  },
  smallText: {
    fontSize: THEME.fontSize.sm,
  },
  mediumText: {
    fontSize: THEME.fontSize.md,
  },
  largeText: {
    fontSize: THEME.fontSize.lg,
  },
  disabledText: {
    color: THEME.colors.GRAY,
  },
});
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { THEME } from '../../constants/theme';

interface CardProps {
  children: React.ReactNode;
  style?: any;
  padding?: 'small' | 'medium' | 'large';
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  padding = 'medium',
}) => {
  const cardStyle = [
    styles.card,
    styles[padding],
    style,
  ];

  return <View style={cardStyle}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: THEME.colors.CARD_BACKGROUND,
    borderRadius: THEME.borderRadius.lg,
    ...THEME.shadows.md,
  },
  small: {
    padding: THEME.spacing.md,
  },
  medium: {
    padding: THEME.spacing.lg,
  },
  large: {
    padding: THEME.spacing.xl,
  },
});
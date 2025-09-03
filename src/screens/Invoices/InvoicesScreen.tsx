import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/common/Card';
import { THEME } from '../../constants/theme';
import { t } from '../../services/translationService';

interface InvoicesScreenProps {
  navigation: any;
}

export const InvoicesScreen: React.FC<InvoicesScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Card style={styles.card}>
          <Text style={styles.title}>{t('invoicesTitle')}</Text>
          <Text style={styles.subtitle}>Phase 2 - Coming Soon</Text>
          <Text style={styles.description}>
            This feature will allow you to generate invoices, save invoice history locally, 
            and export invoices as PDF. Search and filter invoices by customer or date.
          </Text>
        </Card>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.BACKGROUND,
  },
  content: {
    flex: 1,
    padding: THEME.spacing.md,
    justifyContent: 'center',
  },
  card: {
    alignItems: 'center',
    padding: THEME.spacing.xl,
  },
  title: {
    fontSize: THEME.fontSize.xxl,
    fontWeight: THEME.fontWeight.bold,
    color: THEME.colors.PRIMARY_TEXT,
    marginBottom: THEME.spacing.md,
  },
  subtitle: {
    fontSize: THEME.fontSize.lg,
    fontWeight: THEME.fontWeight.semibold,
    color: THEME.colors.GOLD,
    marginBottom: THEME.spacing.lg,
  },
  description: {
    fontSize: THEME.fontSize.md,
    color: THEME.colors.SECONDARY_TEXT,
    textAlign: 'center',
    lineHeight: 24,
  },
});
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { THEME } from '../../constants/theme';
import { t } from '../../services/translationService';

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const menuItems = [
    {
      title: t('calculator'),
      description: 'Calculate VAT for your transactions',
      icon: '🧮',
      screen: 'Calculator',
      color: THEME.colors.GREEN,
    },
    {
      title: t('invoices'),
      description: 'Generate and manage invoices',
      icon: '📄',
      screen: 'Invoices',
      color: THEME.colors.GOLD,
    },
    {
      title: t('dashboard'),
      description: 'View your business insights',
      icon: '📊',
      screen: 'Dashboard',
      color: THEME.colors.DARK_GREEN,
    },
    {
      title: t('aiAssistant'),
      description: 'Get AI-powered tax advice',
      icon: '🤖',
      screen: 'AIAssistant',
      color: THEME.colors.BLACK,
    },
  ];

  const handleMenuPress = (screen: string) => {
    navigation.navigate(screen);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>E-VAT Co-Pilot</Text>
          <Text style={styles.subtitle}>Your Smart VAT Assistant</Text>
        </View>

        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => handleMenuPress(item.screen)}
              activeOpacity={0.8}
            >
              <Card style={styles.menuCard}>
                <View style={styles.menuIconContainer}>
                  <Text style={styles.menuIcon}>{item.icon}</Text>
                </View>
                <View style={styles.menuContent}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuDescription}>{item.description}</Text>
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionButtons}>
            <Button
              title="Quick VAT Calc"
              onPress={() => navigation.navigate('Calculator')}
              variant="primary"
              size="small"
              style={styles.actionButton}
            />
            <Button
              title="New Invoice"
              onPress={() => navigation.navigate('Invoices')}
              variant="secondary"
              size="small"
              style={styles.actionButton}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.BACKGROUND,
  },
  scrollContent: {
    padding: THEME.spacing.md,
  },
  header: {
    alignItems: 'center',
    marginBottom: THEME.spacing.xl,
    paddingTop: THEME.spacing.lg,
  },
  title: {
    fontSize: THEME.fontSize.xxxl,
    fontWeight: THEME.fontWeight.bold,
    color: THEME.colors.GREEN,
    marginBottom: THEME.spacing.xs,
  },
  subtitle: {
    fontSize: THEME.fontSize.lg,
    color: THEME.colors.SECONDARY_TEXT,
    textAlign: 'center',
  },
  menuContainer: {
    gap: THEME.spacing.md,
    marginBottom: THEME.spacing.xl,
  },
  menuItem: {
    marginBottom: THEME.spacing.sm,
  },
  menuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: THEME.spacing.lg,
  },
  menuIconContainer: {
    width: 60,
    height: 60,
    borderRadius: THEME.borderRadius.full,
    backgroundColor: THEME.colors.LIGHT_GOLD,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: THEME.spacing.md,
  },
  menuIcon: {
    fontSize: 24,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: THEME.fontSize.lg,
    fontWeight: THEME.fontWeight.semibold,
    color: THEME.colors.PRIMARY_TEXT,
    marginBottom: THEME.spacing.xs,
  },
  menuDescription: {
    fontSize: THEME.fontSize.sm,
    color: THEME.colors.SECONDARY_TEXT,
    lineHeight: 20,
  },
  quickActions: {
    marginTop: THEME.spacing.lg,
  },
  sectionTitle: {
    fontSize: THEME.fontSize.lg,
    fontWeight: THEME.fontWeight.semibold,
    color: THEME.colors.PRIMARY_TEXT,
    marginBottom: THEME.spacing.md,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: THEME.spacing.md,
  },
  actionButton: {
    flex: 1,
  },
});
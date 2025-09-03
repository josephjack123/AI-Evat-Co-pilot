import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/common/Card';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { THEME } from '../../constants/theme';
import { t, setLanguage, getCurrentLanguage, getAvailableLanguages } from '../../services/translationService';
import { getSetting, saveSetting } from '../../services/databaseService';

interface SettingsScreenProps {
  navigation: any;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const [businessName, setBusinessName] = useState('');
  const [businessPhone, setBusinessPhone] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [vatNumber, setVatNumber] = useState('');
  const [currentLang, setCurrentLang] = useState(getCurrentLanguage());

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const savedBusinessName = await getSetting('businessName');
      const savedBusinessPhone = await getSetting('businessPhone');
      const savedBusinessEmail = await getSetting('businessEmail');
      const savedVatNumber = await getSetting('vatNumber');
      const savedLanguage = await getSetting('language');

      if (savedBusinessName) setBusinessName(savedBusinessName);
      if (savedBusinessPhone) setBusinessPhone(savedBusinessPhone);
      if (savedBusinessEmail) setBusinessEmail(savedBusinessEmail);
      if (savedVatNumber) setVatNumber(savedVatNumber);
      if (savedLanguage) {
        setLanguage(savedLanguage as 'en' | 'twi');
        setCurrentLang(savedLanguage);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const handleSaveSettings = async () => {
    try {
      await saveSetting('businessName', businessName);
      await saveSetting('businessPhone', businessPhone);
      await saveSetting('businessEmail', businessEmail);
      await saveSetting('vatNumber', vatNumber);
      await saveSetting('language', currentLang);

      Alert.alert(t('success'), t('settingsSaved'));
    } catch (error) {
      Alert.alert(t('error'), 'Failed to save settings');
    }
  };

  const handleLanguageChange = (language: 'en' | 'twi') => {
    setLanguage(language);
    setCurrentLang(language);
  };

  const languages = getAvailableLanguages();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>{t('settingsTitle')}</Text>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>{t('businessInfo')}</Text>
          
          <Input
            label={t('businessName')}
            placeholder="Enter your business name"
            value={businessName}
            onChangeText={setBusinessName}
          />

          <Input
            label={t('businessPhone')}
            placeholder="Enter your business phone"
            value={businessPhone}
            onChangeText={setBusinessPhone}
            keyboardType="phone-pad"
          />

          <Input
            label={t('businessEmail')}
            placeholder="Enter your business email"
            value={businessEmail}
            onChangeText={setBusinessEmail}
            keyboardType="email-address"
          />

          <Input
            label={t('vatNumber')}
            placeholder="Enter your VAT number"
            value={vatNumber}
            onChangeText={setVatNumber}
          />
        </Card>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>{t('language')}</Text>
          
          <View style={styles.languageContainer}>
            {languages.map((lang) => (
              <Button
                key={lang.code}
                title={`${lang.name} (${lang.nativeName})`}
                onPress={() => handleLanguageChange(lang.code as 'en' | 'twi')}
                variant={currentLang === lang.code ? 'primary' : 'outline'}
                size="small"
                style={styles.languageButton}
              />
            ))}
          </View>
        </Card>

        <Button
          title={t('save')}
          onPress={handleSaveSettings}
          variant="primary"
          style={styles.saveButton}
        />

        <View style={styles.versionInfo}>
          <Text style={styles.versionText}>E-VAT Co-Pilot v1.0.0</Text>
          <Text style={styles.versionText}>Phase 1 - VAT Calculator</Text>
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
  title: {
    fontSize: THEME.fontSize.xxl,
    fontWeight: THEME.fontWeight.bold,
    color: THEME.colors.PRIMARY_TEXT,
    marginBottom: THEME.spacing.lg,
    textAlign: 'center',
  },
  section: {
    marginBottom: THEME.spacing.lg,
  },
  sectionTitle: {
    fontSize: THEME.fontSize.lg,
    fontWeight: THEME.fontWeight.semibold,
    color: THEME.colors.PRIMARY_TEXT,
    marginBottom: THEME.spacing.md,
  },
  languageContainer: {
    gap: THEME.spacing.sm,
  },
  languageButton: {
    marginBottom: THEME.spacing.xs,
  },
  saveButton: {
    marginTop: THEME.spacing.lg,
  },
  versionInfo: {
    marginTop: THEME.spacing.xl,
    alignItems: 'center',
  },
  versionText: {
    fontSize: THEME.fontSize.sm,
    color: THEME.colors.SECONDARY_TEXT,
    marginBottom: THEME.spacing.xs,
  },
});
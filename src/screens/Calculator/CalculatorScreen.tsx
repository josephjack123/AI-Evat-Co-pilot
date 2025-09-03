import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VATCalculator } from '../../components/forms/VATCalculator';
import { THEME } from '../../constants/theme';
import { VATCalculation } from '../../types';

interface CalculatorScreenProps {
  navigation: any;
}

export const CalculatorScreen: React.FC<CalculatorScreenProps> = ({ navigation }) => {
  const handleCalculationComplete = (calculation: VATCalculation) => {
    // You can add navigation to invoice creation here in Phase 2
    console.log('VAT calculation completed:', calculation);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <VATCalculator onCalculationComplete={handleCalculationComplete} />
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
    flexGrow: 1,
  },
});
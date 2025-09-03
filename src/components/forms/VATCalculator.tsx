import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { Card } from '../common/Card';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { THEME } from '../../constants/theme';
import { calculateVAT, formatCurrency, validateAmount } from '../../services/vatService';
import { t } from '../../services/translationService';
import { VATCalculation } from '../../types';

interface VATCalculatorProps {
  onCalculationComplete?: (calculation: VATCalculation) => void;
}

export const VATCalculator: React.FC<VATCalculatorProps> = ({
  onCalculationComplete,
}) => {
  const [amount, setAmount] = useState('');
  const [calculation, setCalculation] = useState<VATCalculation | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    
    if (!amount.trim()) {
      setError(t('required'));
      return;
    }

    if (!validateAmount(amount)) {
      setError(t('invalidAmount'));
      return;
    }

    try {
      const numAmount = parseFloat(amount);
      const result = calculateVAT(numAmount);
      setCalculation(result);
      onCalculationComplete?.(result);
    } catch (err) {
      setError(t('calculationError'));
      Alert.alert(t('error'), t('calculationError'));
    }
  };

  const handleClear = () => {
    setAmount('');
    setCalculation(null);
    setError('');
  };

  return (
    <Card style={styles.container}>
      <Text style={styles.title}>{t('vatCalculator')}</Text>
      
      <Input
        label={t('enterAmount')}
        placeholder="0.00"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        error={error}
      />

      <View style={styles.buttonContainer}>
        <Button
          title={t('calculateVAT')}
          onPress={handleCalculate}
          variant="primary"
          style={styles.calculateButton}
        />
        <Button
          title={t('clear')}
          onPress={handleClear}
          variant="outline"
          style={styles.clearButton}
        />
      </View>

      {calculation && (
        <View style={styles.resultsContainer}>
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>{t('amount')}</Text>
            <Text style={styles.resultValue}>
              {formatCurrency(calculation.amount)}
            </Text>
          </View>

          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>{t('vatAmount')}</Text>
            <Text style={styles.resultValue}>
              {formatCurrency(calculation.vatAmount)}
            </Text>
          </View>

          <View style={[styles.resultCard, styles.totalCard]}>
            <Text style={styles.totalLabel}>{t('totalAmount')}</Text>
            <Text style={styles.totalValue}>
              {formatCurrency(calculation.total)}
            </Text>
          </View>
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: THEME.spacing.md,
  },
  title: {
    fontSize: THEME.fontSize.xl,
    fontWeight: THEME.fontWeight.bold,
    color: THEME.colors.PRIMARY_TEXT,
    marginBottom: THEME.spacing.lg,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: THEME.spacing.md,
    marginBottom: THEME.spacing.lg,
  },
  calculateButton: {
    flex: 1,
  },
  clearButton: {
    flex: 1,
  },
  resultsContainer: {
    gap: THEME.spacing.md,
  },
  resultCard: {
    backgroundColor: THEME.colors.WHITE,
    padding: THEME.spacing.md,
    borderRadius: THEME.borderRadius.md,
    borderWidth: 1,
    borderColor: THEME.colors.LIGHT_GRAY,
  },
  totalCard: {
    backgroundColor: THEME.colors.LIGHT_GOLD,
    borderColor: THEME.colors.GOLD,
  },
  resultLabel: {
    fontSize: THEME.fontSize.sm,
    color: THEME.colors.SECONDARY_TEXT,
    marginBottom: THEME.spacing.xs,
  },
  resultValue: {
    fontSize: THEME.fontSize.lg,
    fontWeight: THEME.fontWeight.semibold,
    color: THEME.colors.PRIMARY_TEXT,
  },
  totalLabel: {
    fontSize: THEME.fontSize.sm,
    color: THEME.colors.DARK_GREEN,
    fontWeight: THEME.fontWeight.medium,
    marginBottom: THEME.spacing.xs,
  },
  totalValue: {
    fontSize: THEME.fontSize.xl,
    fontWeight: THEME.fontWeight.bold,
    color: THEME.colors.DARK_GREEN,
  },
});
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, MOCK_USER, PAYMENT_METHODS, RECHARGE_VALUES } from '../constants';
import { ScreenName } from '../types';
import GradientButton from '../components/GradientButton';

interface RechargeScreenProps {
  onNavigate: (screen: ScreenName) => void;
}

const RechargeScreen: React.FC<RechargeScreenProps> = ({ onNavigate }) => {
  const [selectedValue, setSelectedValue] = useState<number | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string | null>(null);

  const handleRecharge = () => {
    if (!selectedValue || !selectedPaymentMethod) {
      Alert.alert('Atenção', 'Selecione um valor e um método de pagamento');
      return;
    }

    Alert.alert(
      'Recarga Confirmada!',
      `Valor de R$ ${selectedValue.toFixed(2)} será adicionado ao seu saldo.`,
      [
        { text: 'OK', onPress: () => onNavigate('Home') }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onNavigate('Home')}>
          <Ionicons name="chevron-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recarga</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        {/* Current Balance */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Saldo atual</Text>
          <Text style={styles.balanceValue}>R$ {MOCK_USER.balance.toFixed(2)}</Text>
        </View>

        {/* Value Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Escolha o valor</Text>
          <View style={styles.valuesGrid}>
            {RECHARGE_VALUES.map((value) => (
              <TouchableOpacity
                key={value}
                style={[
                  styles.valueButton,
                  selectedValue === value && styles.valueButtonSelected
                ]}
                onPress={() => setSelectedValue(value)}
              >
                <Text style={[
                  styles.valueText,
                  selectedValue === value && styles.valueTextSelected
                ]}>
                  R$ {value}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Payment Methods */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Forma de pagamento</Text>
          
          {PAYMENT_METHODS.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentMethod,
                selectedPaymentMethod === method.id && styles.paymentMethodSelected
              ]}
              onPress={() => setSelectedPaymentMethod(method.id)}
            >
              <Text style={styles.paymentEmoji}>{method.emoji}</Text>
              <View style={styles.paymentInfo}>
                <Text style={styles.paymentName}>{method.name}</Text>
                <Text style={styles.paymentDescription}>
                  {method.type === 'pix' && 'Transferência instantânea'}
                  {method.type === 'credit' && 'Visa, Master, Elo'}
                  {method.type === 'debit' && 'Débito em conta'}
                </Text>
              </View>
              {selectedPaymentMethod === method.id && (
                <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Recharge Button */}
        <GradientButton
          title="Continuar Recarga"
          onPress={handleRecharge}
          disabled={!selectedValue || !selectedPaymentMethod}
          fullWidth
          style={styles.rechargeButton}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  balanceCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 32,
  },
  balanceLabel: {
    color: COLORS.textSecondary,
    fontSize: 16,
    marginBottom: 8,
  },
  balanceValue: {
    color: COLORS.success,
    fontSize: 32,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  valuesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  valueButton: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 20,
    width: '48%',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  valueButtonSelected: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.cardLight,
  },
  valueText: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  valueTextSelected: {
    color: COLORS.accent,
  },
  paymentMethod: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  paymentMethodSelected: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.cardLight,
  },
  paymentEmoji: {
    fontSize: 24,
    marginRight: 16,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentName: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  paymentDescription: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  rechargeButton: {
    marginTop: 'auto',
    marginBottom: 20,
  },
});

export default RechargeScreen; 
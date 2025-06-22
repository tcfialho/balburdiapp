import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, MOCK_USER } from '../constants';
import { ScreenName } from '../types';

interface CardScreenProps {
  onNavigate: (screen: ScreenName) => void;
}

const CardScreen: React.FC<CardScreenProps> = ({ onNavigate }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onNavigate('Home')}>
          <Ionicons name="chevron-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cartão</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.qrCard}>
          <View style={styles.qrCodeContainer}>
            <Ionicons name="qr-code" size={200} color={COLORS.primary} />
          </View>
          
          <Text style={styles.qrTitle}>Código para Pagamento</Text>
          <Text style={styles.qrSubtitle}>Mostre este código no caixa</Text>
          
          <Text style={styles.cardNumber}>Nº {MOCK_USER.cardNumber}</Text>
        </View>

        <View style={styles.balanceInfo}>
          <Text style={styles.balanceLabel}>Saldo atual</Text>
          <Text style={styles.balanceValue}>R$ {MOCK_USER.balance.toFixed(2)}</Text>
          
          <TouchableOpacity 
            style={styles.rechargeButton}
            onPress={() => onNavigate('Recarga')}
          >
            <Ionicons name="add-circle" size={20} color={COLORS.primary} />
            <Text style={styles.rechargeButtonText}>Recarregar Cartão</Text>
          </TouchableOpacity>
        </View>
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  qrCard: {
    backgroundColor: COLORS.text,
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    marginBottom: 32,
    width: '100%',
    maxWidth: 320,
  },
  qrCodeContainer: {
    backgroundColor: COLORS.text,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrTitle: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  qrSubtitle: {
    color: COLORS.cardLight,
    fontSize: 14,
    marginBottom: 16,
    textAlign: 'center',
  },
  cardNumber: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  balanceInfo: {
    alignItems: 'center',
  },
  balanceLabel: {
    color: COLORS.textSecondary,
    fontSize: 16,
    marginBottom: 8,
  },
  balanceValue: {
    color: COLORS.success,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  rechargeButton: {
    backgroundColor: '#F59E0B',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  rechargeButtonText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default CardScreen; 
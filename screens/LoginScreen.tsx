import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, GRADIENTS } from '../constants';
import GradientButton from '../components/GradientButton';

interface LoginScreenProps {
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  return (
    <View style={styles.container}>
      <View style={styles.logoSection}>
        <Text style={styles.logoEmoji}>🍺</Text>
        <Text style={styles.logoTitle}>BALBÚRDIA</Text>
        <Text style={styles.logoSubtitle}>Aqui é Balbúrdia Porra!®</Text>
      </View>

      <View style={styles.loginCard}>
        <LinearGradient
          colors={GRADIENTS.primary}
          style={styles.fingerprintContainer}
        >
          <Ionicons name="finger-print" size={40} color={COLORS.primary} />
        </LinearGradient>

        <Text style={styles.welcomeText}>Bem-vindo de volta</Text>
        
        <GradientButton
          title="Entrar com Digital"
          onPress={onLogin}
          style={styles.loginButton}
          fullWidth
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 60,
  },
  logoEmoji: {
    fontSize: 80,
    marginBottom: 16,
  },
  logoTitle: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  logoSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 16,
    textAlign: 'center',
  },
  loginCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    width: '100%',
    maxWidth: 320,
  },
  fingerprintContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  welcomeText: {
    color: COLORS.text,
    fontSize: 18,
    marginBottom: 24,
    textAlign: 'center',
  },
  loginButton: {
    width: '100%',
  },
});

export default LoginScreen; 
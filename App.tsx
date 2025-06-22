import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import { ScreenName } from './types';
import { COLORS } from './constants';

import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import EventsScreen from './screens/EventsScreen';
import MenuScreen from './screens/MenuScreen';
import CardScreen from './screens/CardScreen';
import RechargeScreen from './screens/RechargeScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('Login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentScreen('Home');
  };

  const handleNavigate = (screen: ScreenName) => {
    setCurrentScreen(screen);
  };

  if (!isLoggedIn) {
    return (
      <SafeAreaProvider>
        <StatusBar style="light" backgroundColor={COLORS.primary} />
        <LoginScreen onLogin={handleLogin} />
      </SafeAreaProvider>
    );
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Home':
        return <HomeScreen onNavigate={handleNavigate} />;
      case 'Eventos':
        return <EventsScreen onNavigate={handleNavigate} />;
      case 'Cardapio':
        return <MenuScreen onNavigate={handleNavigate} />;
      case 'Cartao':
        return <CardScreen onNavigate={handleNavigate} />;
      case 'Recarga':
        return <RechargeScreen onNavigate={handleNavigate} />;
      default:
        return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor={COLORS.primary} />
      <View style={styles.container}>
        {renderScreen()}
        
        {/* Bottom Navigation */}
        {!['Cartao', 'Recarga'].includes(currentScreen) && (
          <View style={styles.bottomNav}>
            <View style={styles.tabBar}>
              <TabButton
                icon="home"
                label="Home"
                isActive={currentScreen === 'Home'}
                onPress={() => handleNavigate('Home')}
              />
              <TabButton
                icon="calendar"
                label="Eventos"
                isActive={currentScreen === 'Eventos'}
                onPress={() => handleNavigate('Eventos')}
              />
              <TabButton
                icon="restaurant"
                label="Cardápio"
                isActive={currentScreen === 'Cardapio'}
                onPress={() => handleNavigate('Cardapio')}
              />
              <TabButton
                icon="qr-code"
                label="Cartão"
                isActive={currentScreen === 'Cartao'}
                onPress={() => handleNavigate('Cartao')}
              />
            </View>
          </View>
        )}
      </View>
    </SafeAreaProvider>
  );
}

interface TabButtonProps {
  icon: string;
  label: string;
  isActive: boolean;
  onPress: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ icon, label, isActive, onPress }) => {
  return (
    <TouchableOpacity style={styles.tabButton} onPress={onPress}>
      <Ionicons 
        name={icon as any} 
        size={24} 
        color={isActive ? COLORS.accent : COLORS.textSecondary} 
      />
      <Text style={[
        styles.tabText,
        { color: isActive ? COLORS.accent : COLORS.textSecondary }
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.cardLight,
  },
  tabBar: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
});

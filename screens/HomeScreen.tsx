import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, GRADIENTS, MOCK_USER, MOCK_WEEK_EVENTS, MOCK_SPECIAL_EVENTS } from '../constants';
import { ScreenName } from '../types';
import EventCard from '../components/EventCard';
import GradientButton from '../components/GradientButton';

interface HomeScreenProps {
  onNavigate: (screen: ScreenName) => void;
}

const QuickActionButton = ({ icon, label, onPress }: { icon: any; label: string; onPress: () => void }) => (
  <TouchableOpacity style={styles.quickActionButton} onPress={onPress}>
    <View style={styles.quickActionIconContainer}>
      <Ionicons name={icon} size={24} color={COLORS.accent} />
    </View>
    <Text style={styles.quickActionLabel}>{label}</Text>
  </TouchableOpacity>
);

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const [showBalance, setShowBalance] = useState(true);
  const [likedEvents, setLikedEvents] = useState<string[]>([]);

  const handleLike = (eventId: string) => {
    setLikedEvents(prev => 
      prev.includes(eventId) 
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
    );
  };

  // Função para obter os próximos 2 dias úteis (excluindo segunda-feira)
  const getNextTwoBusinessDays = () => {
    const today = new Date();
    const currentDay = today.getDay(); // 0 = Domingo, 1 = Segunda, ..., 6 = Sábado
    
    // Mapear dias da semana para os eventos (Terça = 0, Quarta = 1, ..., Domingo = 5)
    // Segunda-feira foi removida dos MOCK_WEEK_EVENTS
    const dayMap = ['Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
    
    let nextDays = [];
    let dayOffset = 0;
    
    while (nextDays.length < 2) {
      dayOffset++;
      const nextDay = (currentDay + dayOffset) % 7;
      
      // Pular segunda-feira (dia 1)
      if (nextDay === 1) continue;
      
      // Mapear para o índice do array MOCK_WEEK_EVENTS
      let eventIndex;
      switch (nextDay) {
        case 2: eventIndex = 0; break; // Terça
        case 3: eventIndex = 1; break; // Quarta
        case 4: eventIndex = 2; break; // Quinta
        case 5: eventIndex = 3; break; // Sexta
        case 6: eventIndex = 4; break; // Sábado
        case 0: eventIndex = 5; break; // Domingo
        default: continue;
      }
      
      if (eventIndex !== undefined && MOCK_WEEK_EVENTS[eventIndex]) {
        nextDays.push(MOCK_WEEK_EVENTS[eventIndex]);
      }
    }
    
    return nextDays;
  };

  // Combina os próximos 2 dias úteis com 2 eventos especiais para os destaques
  const highlightEvents = [
    ...getNextTwoBusinessDays(),
    ...MOCK_SPECIAL_EVENTS.slice(0, 2), // Primeiros 2 eventos especiais
  ];

  const eventsWithLikes = highlightEvents.map(event => ({
    ...event,
    isLiked: likedEvents.includes(event.id),
    likes: event.likes + (likedEvents.includes(event.id) ? 1 : 0),
  }));

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoEmoji}>🍺</Text>
              <View>
                <Text style={styles.logo}>Balbúrdia</Text>
                <Text style={styles.location}>Itajaí • Agora</Text>
              </View>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.notificationButton}>
              <Ionicons name="notifications-outline" size={24} color={COLORS.text} />
            </TouchableOpacity>
            <LinearGradient
              colors={GRADIENTS.primary}
              style={styles.avatar}
            >
              <Text style={styles.avatarText}>T</Text>
            </LinearGradient>
          </View>
        </View>

        {/* Balance Card */}
        <LinearGradient
          colors={GRADIENTS.balanceCard}
          style={styles.balanceCard}
        >
          <View>
            <Text style={styles.balanceLabel}>Saldo disponível</Text>
            <View style={styles.balanceValueRow}>
              <Text style={styles.balanceValue}>
                {showBalance ? `R$ ${MOCK_USER.balance.toFixed(2)}` : 'R$ ••••••'}
              </Text>
              <TouchableOpacity 
                onPress={() => setShowBalance(!showBalance)}
                style={styles.eyeButton}
              >
                <Ionicons 
                  name={showBalance ? "eye-off-outline" : "eye-outline"} 
                  size={22} 
                  color={COLORS.textSecondary} 
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.balanceActions}>
            <TouchableOpacity 
              style={styles.qrButton}
              onPress={() => onNavigate('Cartao')}
            >
              <Ionicons name="qr-code-outline" size={24} color={COLORS.text} />
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => onNavigate('Recarga')}>
              <LinearGradient
                colors={GRADIENTS.primary}
                style={styles.rechargeButtonCompact}
              >
                <Text style={styles.rechargeButtonText}>Recarregar</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <QuickActionButton icon="restaurant-outline" label="Cardápio" onPress={() => onNavigate('Cardapio')} />
          <QuickActionButton icon="calendar-outline" label="Eventos" onPress={() => onNavigate('Eventos')} />
          <QuickActionButton icon="location-outline" label="Local" onPress={() => onNavigate('Home')} />
        </View>

        {/* Events Section */}
        <View style={styles.eventsSection}>
          <View style={styles.sectionHeader}>
            <Ionicons name="star" size={20} color={COLORS.accent} />
            <Text style={styles.sectionTitle}>Destaques</Text>
          </View>
          
          {eventsWithLikes.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onLike={handleLike}
            />
          ))}
        </View>
      </ScrollView>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  headerLeft: {
    flex: 1,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoEmoji: {
    fontSize: 28,
    marginRight: 12,
  },
  logo: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  location: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notificationButton: {
    marginRight: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: 'bold',
  },
  balanceCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  balanceLabel: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginBottom: 4,
  },
  balanceValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  balanceValue: {
    color: COLORS.success,
    fontSize: 22,
    fontWeight: 'bold',
    marginRight: 8,
  },
  eyeButton: {
    padding: 4,
  },
  balanceActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qrButton: {
    backgroundColor: COLORS.cardLight,
    padding: 8,
    borderRadius: 12,
    marginRight: 12,
  },
  rechargeButtonCompact: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  rechargeButtonText: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 20,
    marginBottom: 24,
  },
  quickActionButton: {
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    width: '30%',
  },
  quickActionIconContainer: {
    marginBottom: 8,
  },
  quickActionLabel: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  eventsSection: {
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default HomeScreen; 
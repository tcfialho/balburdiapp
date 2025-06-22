import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, MOCK_WEEK_EVENTS, MOCK_SPECIAL_EVENTS } from '../constants';
import { ScreenName } from '../types';
import EventCard from '../components/EventCard';
import GradientButton from '../components/GradientButton';

interface EventsScreenProps {
  onNavigate: (screen: ScreenName) => void;
}

const EventsScreen: React.FC<EventsScreenProps> = ({ onNavigate }) => {
  const [likedEvents, setLikedEvents] = useState<string[]>([]);

  const handleLike = (eventId: string) => {
    setLikedEvents(prev => 
      prev.includes(eventId) 
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
    );
  };



  const handleBuyTicket = (eventId: string) => {
    console.log('Buy ticket for event:', eventId);
  };

  const weekEventsWithLikes = MOCK_WEEK_EVENTS.map(event => ({
    ...event,
    isLiked: likedEvents.includes(event.id),
    likes: event.likes + (likedEvents.includes(event.id) ? 1 : 0),
  }));

  const specialEventsWithLikes = MOCK_SPECIAL_EVENTS.map(event => ({
    ...event,
    isLiked: likedEvents.includes(event.id),
    likes: event.likes + (likedEvents.includes(event.id) ? 1 : 0),
  }));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onNavigate('Home')}>
          <Ionicons name="chevron-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Programação</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Weekly Events */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="musical-notes" size={24} color={COLORS.accent} />
            <Text style={styles.sectionTitle}>Eventos da Semana</Text>
          </View>
          
          {weekEventsWithLikes.map((event) => (
                         <EventCard
               key={event.id}
               event={event}
               onLike={handleLike}
             />
          ))}
        </View>

        {/* Special Events */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="star" size={24} color={COLORS.accent} />
            <Text style={styles.sectionTitle}>Eventos Especiais</Text>
          </View>
          
                    {specialEventsWithLikes.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onLike={handleLike}
              onBuyTicket={handleBuyTicket}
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
  section: {
    paddingHorizontal: 20,
    marginBottom: 32,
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
    marginLeft: 12,
  },

});

export default EventsScreen; 
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Event } from '../types';
import { COLORS, GRADIENTS } from '../constants';

interface EventCardProps {
  event: Event;
  onLike: (eventId: string) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onLike }) => {
  return (
    <View style={styles.container}>
      {event.isSpecial && (
        <LinearGradient
          colors={GRADIENTS.primary}
          style={styles.specialBadge}
        >
          <Text style={styles.specialText}>EVENTO ESPECIAL</Text>
        </LinearGradient>
      )}
      
      <View style={styles.content}>
        <View style={styles.header}>
            <LinearGradient
              colors={GRADIENTS.purple}
              style={styles.avatar}
            >
              <Text style={styles.emoji}>{event.emoji}</Text>
            </LinearGradient>

            <View style={styles.eventInfo}>
              <Text style={styles.title}>{event.title}</Text>
              <Text style={styles.dayTime}>{event.day} • {event.time}</Text>
            </View>
          
            <View style={styles.priceContainer}>
              {event.price > 0 ? (
                <Text style={styles.price}>R$ {event.price.toFixed(2)}</Text>
              ) : (
                <Text style={styles.free}>Grátis</Text>
              )}
            </View>
        </View>

        <Text style={styles.description}>{event.description}</Text>

        <View style={styles.actions}>
          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={() => onLike(event.id)}
          >
            <Ionicons 
              name={event.isLiked ? "heart" : "heart-outline"} 
              size={20} 
              color={event.isLiked ? COLORS.error : COLORS.textSecondary} 
            />
            <Text style={styles.actionText}>{event.likes}</Text>
          </TouchableOpacity>
          
          <View style={styles.actionButton}>
            <Ionicons name="people-outline" size={20} color={COLORS.textSecondary} />
            <Text style={styles.actionText}>{event.interested} interessados</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
  },
  specialBadge: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  specialText: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  emoji: {
    fontSize: 24,
  },
  eventInfo: {
    flex: 1,
  },
  title: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  dayTime: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    color: COLORS.success,
    fontSize: 16,
    fontWeight: 'bold',
  },
  free: {
    color: COLORS.success,
    fontSize: 16,
    fontWeight: 'bold',
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 16,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.cardLight,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginLeft: 6,
  },
});

export default EventCard; 
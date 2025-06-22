import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MenuItem } from '../types';
import { COLORS } from '../constants';

interface MenuItemCardProps {
  item: MenuItem;
  onLike: (itemId: string) => void;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onLike }) => {
  const getCategoryTag = () => {
    switch (item.category) {
      case 'cerveja': return null; // Cervejas não precisam de tag
      case 'principal': return 'Principal';
      case 'petisco': return 'Petisco';
      default: return null;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.emoji}>{item.emoji}</Text>
        <View style={styles.itemInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{item.name}</Text>
            {getCategoryTag() && (
              <View style={styles.categoryTag}>
                <Text style={styles.categoryText}>{getCategoryTag()}</Text>
              </View>
            )}
          </View>
          {item.category === 'cerveja' && (
            <View style={styles.beerInfo}>
              <Text style={styles.specs}>ABV: {item.abv}</Text>
              <Text style={styles.specs}>IBU: {item.ibu}</Text>
            </View>
          )}
        </View>
      </View>

      <Text style={styles.description}>{item.description}</Text>

      <View style={styles.actions}>
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={() => onLike(item.id)}
        >
          <Ionicons 
            name={item.isLiked ? "heart" : "heart-outline"} 
            size={18} 
            color={item.isLiked ? COLORS.error : COLORS.textSecondary} 
          />
          <Text style={styles.actionText}>{item.likes}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.cardLight,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  emoji: {
    fontSize: 40,
    marginRight: 16,
  },
  itemInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  categoryTag: {
    backgroundColor: COLORS.cardLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    marginLeft: 8,
  },
  categoryText: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '600',
  },
  beerInfo: {
    flexDirection: 'row',
  },
  specs: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginRight: 12,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.cardLight,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  actionText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginLeft: 4,
  },
});

export default MenuItemCard; 
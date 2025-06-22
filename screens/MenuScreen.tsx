import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, MOCK_MENU_ITEMS } from '../constants';
import { ScreenName } from '../types';
import MenuItemCard from '../components/MenuItemCard';

interface MenuScreenProps {
  onNavigate: (screen: ScreenName) => void;
}

const MenuScreen: React.FC<MenuScreenProps> = ({ onNavigate }) => {
  const [likedItems, setLikedItems] = useState<string[]>([]);

  const handleLike = (itemId: string) => {
    setLikedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };



  const itemsWithLikes = MOCK_MENU_ITEMS.map(item => ({
    ...item,
    isLiked: likedItems.includes(item.id),
    likes: item.likes + (likedItems.includes(item.id) ? 1 : 0),
  }));

  const cervejas = itemsWithLikes.filter(item => item.category === 'cerveja');
  const petiscos = itemsWithLikes.filter(item => item.category === 'petisco');
  const principais = itemsWithLikes.filter(item => item.category === 'principal');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onNavigate('Home')}>
          <Ionicons name="chevron-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cardápio</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Cervejas Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="beer" size={24} color={COLORS.accent} />
            <Text style={styles.sectionTitle}>Nossas Cervejas</Text>
          </View>
          
          {cervejas.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              onLike={handleLike}
            />
          ))}
        </View>

        {/* Pratos Principais */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="restaurant" size={24} color={COLORS.accentGradient} />
            <Text style={styles.sectionTitle}>Pratos Principais</Text>
          </View>
          
                     {principais.map((item) => (
             <MenuItemCard
               key={item.id}
               item={item}
               onLike={handleLike}
             />
           ))}
        </View>

        {/* Petiscos Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="fast-food" size={24} color={COLORS.accentGradient} />
            <Text style={styles.sectionTitle}>Petiscos</Text>
          </View>
          
                     {petiscos.map((item) => (
             <MenuItemCard
               key={item.id}
               item={item}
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

export default MenuScreen; 
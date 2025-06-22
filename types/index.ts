export type ScreenName = 'Login' | 'Home' | 'Eventos' | 'Cardapio' | 'Cartao' | 'Recarga';

export interface User {
  id: string;
  name: string;
  balance: number;
  cardNumber: string;
}

export interface MenuItem {
  id: string;
  name: string;
  emoji: string;
  category: 'cerveja' | 'petisco' | 'principal';
  description: string;
  abv?: string;
  ibu?: string;
  likes: number;
  isLiked: boolean;
}

export interface Event {
  id: string;
  title: string;
  day: string;
  time: string;
  price: number;
  description: string;
  emoji: string;
  likes: number;
  comments: number;
  shares: number;
  interested: number;
  isLiked: boolean;
  isSpecial?: boolean;
  isClosed?: boolean;
}

export interface PaymentMethod {
  id: string;
  name: string;
  emoji: string;
  type: 'pix' | 'credit' | 'debit';
}

export interface QuickAction {
  id: string;
  name: string;
  icon: string;
  color: string;
  screen: ScreenName;
} 
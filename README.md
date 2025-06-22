# 🍺 **BALBÚRDIA APP**

> **"Aqui é Balbúrdia Porra!®"**

Aplicativo mobile para a cervejaria **Balbúrdia** desenvolvido em React Native com Expo. Combina sistema de pagamento digital com rede social focada em eventos e cardápio.

## 🚀 **Como executar**

### Pré-requisitos
- Node.js instalado
- Expo CLI (`npm install -g expo-cli`)

### Instalação
```bash
npm install
```

### Executar
```bash
# Web
npm run web

# Android
npm run android

# iOS (macOS apenas)
npm run ios
```

## 📱 **Funcionalidades**

### ✨ **Principais**
- **Login biométrico** com impressão digital
- **Sistema de pagamento** via QR Code
- **Recarga de saldo** (PIX, Cartão de Crédito/Débito)
- **Feed de eventos** com interações sociais
- **Cardápio digital** com cervejas artesanais
- **Programação semanal** + eventos especiais

### 🎯 **Navegação**
- **Home**: Feed principal com eventos da semana
- **Eventos**: Programação completa + eventos especiais
- **Cardápio**: Cervejas artesanais e pratos
- **Cartão**: QR Code para pagamento

## 🎨 **Design System**

### **Cores**
- **Primária**: `#000000` (Preto)
- **Secundária**: `#1F1F1F` → `#374151` (Gradiente cinza)
- **Destaque**: `#FDE047` → `#FB923C` (Gradiente amarelo-laranja)
- **Sucesso**: `#10B981` (Verde)
- **Erro**: `#EF4444` (Vermelho)

### **Componentes**
- Cards com bordas arredondadas (12px)
- Botões com gradiente e hover scale
- Bottom navigation fixo
- Typography responsiva

## 📋 **Estrutura do Projeto**

```
BalburdiaApp/
├── screens/           # Telas principais
│   ├── LoginScreen.tsx
│   ├── HomeScreen.tsx
│   ├── EventsScreen.tsx
│   ├── MenuScreen.tsx
│   ├── CardScreen.tsx
│   └── RechargeScreen.tsx
├── components/        # Componentes reutilizáveis
│   ├── GradientButton.tsx
│   ├── EventCard.tsx
│   └── MenuItemCard.tsx
├── types/            # Definições TypeScript
├── constants/        # Dados mock e configurações
└── App.tsx          # Componente principal
```

## 📊 **Dados Mock**

### **Eventos da Semana**
- Segunda: Noite do Chopp (Grátis)
- Terça: Acústico c/ João Silva (R$ 15)
- Quarta: Quiz Night (Grátis)
- Quinta: Rock Nacional (R$ 20)
- Sexta: Banda Cover Beatles (R$ 25)
- Sábado: DJ Eletrônico (R$ 30)
- Domingo: Roda de Samba (R$ 18)

### **Eventos Especiais**
- Festival de Cervejas Especiais
- Feijoada da Balbúrdia
- Festa Junina
- Costelada

### **Cardápio**
- **Cervejas**: IPA, Pilsen, Stout, Weiss
- **Pratos**: Hambúrguer Balbúrdia, Petiscos variados

## 🔧 **Tecnologias**

- **React Native** + **Expo**
- **TypeScript**
- **React Navigation**
- **Expo Linear Gradient**
- **Safe Area Context**
- **Vector Icons**

## 🎯 **Próximas Features**

- [ ] Integração com API real
- [ ] Notificações push
- [ ] Sistema de reservas
- [ ] Chat entre usuários
- [ ] Avaliações e reviews
- [ ] Programa de fidelidade
- [ ] Integração com redes sociais

---

**Desenvolvido para a Cervejaria Balbúrdia** 🍺
*Onde cada momento é uma balbúrdia!* 
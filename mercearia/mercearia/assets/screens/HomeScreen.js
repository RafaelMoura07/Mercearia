import React from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Importando imagens das categorias
import frutasImage from '../fruits.png';
import diversosImage from '../grocery.png';
import acougueImage from '../meats.png';
import bebidasImage from '../drinks.png';

const user = {
  name: "Rafael Moura",
  city: "Taboão da Serra, SP"
};

// Todas as categorias com imagem
const categories = [
  { key: 'frutas', name: 'Frutas', image: frutasImage },
  { key: 'diversos', name: 'Diversos', image: diversosImage },
  { key: 'acougue', name: 'Açougue', image: acougueImage },
  { key: 'bebidas', name: 'Bebidas', image: bebidasImage },
];

const previousPurchases = [
  { id: '1', name: 'Compra 1', date: '05/10/2025', value: 125.50, items: 10 },
  { id: '2', name: 'Compra 2', date: '07/09/2025', value: 67.70, items: 5 },
];

export default function HomeScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} contentContainerStyle={{ padding: 16 }}>
      {/* Cabeçalho com ícone de usuário */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
        <Ionicons name="person-circle-outline" size={28} color="#333" />
        <Text style={[styles.greeting, { marginLeft: 8 }]}>Olá, {user.name}</Text>
      </View>
      <Text style={styles.city}>{user.city}</Text>

      {/* Categorias com imagem */}
      <Text style={styles.sectionTitle}>Categorias</Text>
      <View style={styles.categoriesContainer}>
        {categories.map(cat => (
          <View key={cat.key} style={styles.categoryCard}>
            <Image source={cat.image} style={styles.categoryImage} />
            <Text style={{ marginTop: 8 }}>{cat.name}</Text>
          </View>
        ))}
      </View>

      {/* Compras anteriores */}
      <Text style={styles.sectionTitle}>Compras Anteriores</Text>
      <FlatList 
        data={previousPurchases}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.purchaseItem}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
              <Ionicons name="cart-outline" size={20} color="#555" />
              <Text style={{ fontWeight: 'bold', marginLeft: 6 }}>{item.name}</Text>
            </View>
            <Text>{item.date}</Text>
            <Text>Itens: {item.items}</Text>
            <Text>R$ {item.value.toFixed(2)}</Text>
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  greeting: {
    fontSize: 20,
    fontWeight: '600',
    color: '#222',
  },
  city: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 12,
  },
  categoriesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  categoryCard: {
    alignItems: 'center',
    backgroundColor: '#eef6fc',
    padding: 14,
    borderRadius: 12,
    flex: 1,
    marginHorizontal: 5,
  },
  categoryImage: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
  },
  purchaseItem: {
    backgroundColor: '#f0f4f8',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
});

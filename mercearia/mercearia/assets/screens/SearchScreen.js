import React, { useState } from 'react';
import { View, TextInput, Text, ScrollView, StyleSheet, Image } from 'react-native';

// Importe das imagens de categoria
import frutasImg from '../fruits.png';
import diversosImg from '../grocery.png';
import acougueImg from '../meats.png';
import bebidasImg from '../drinks.png';

const categories = [
  { key: 'frutas', name: 'Frutas', image: frutasImg },
  { key: 'diversos', name: 'Diversos', image: diversosImg },
  { key: 'acougue', name: 'Açougue', image: acougueImg },
  { key: 'bebidas', name: 'Bebidas', image: bebidasImg },
];

export default function SearchScreen() {
  const [search, setSearch] = useState('');

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      <TextInput 
        style={styles.searchInput}
        placeholder="Buscar produtos..."
        value={search}
        onChangeText={setSearch}
      />

      <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Categorias</Text>
      <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 12 }}>
        {categories.map(cat => (
          <View key={cat.key} style={styles.searchCategoryCard}>
            <Image source={cat.image} style={styles.categoryImage} />
            <Text style={{ marginTop: 6 }}>{cat.name}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  searchInput: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  searchCategoryCard: {
    width: 100,
    height: 100,
    backgroundColor: '#dbeafe',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  categoryImage: {
    width: 36,
    height: 36,
    resizeMode: 'contain',
  },
});

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

// Importando imagens das categorias
import frutasImg from '../fruits.png';
import diversosImg from '../grocery.png';
import acougueImg from '../meats.png';
import bebidasImg from '../drinks.png';

const categories = [
  { key: 'frutas', name: 'Frutas', image: frutasImg },
  { key: 'diversos', name: 'Diversos', image: diversosImg },
  { key: 'acougue', name: 'Açougue', image: acougueImg },
  { key: 'bebidas', name: 'Bebidas', image: acougueImg },
];

export default function CartScreen({ navigation }) {
  const cartGroups = [
    { key: 'frutas', totalValue: 45.0, itemsCount: 5 },
    { key: 'diversos', totalValue: 30.0, itemsCount: 2 },
    { key: 'acougue', totalValue: 80.0, itemsCount: 4 },
    { key: 'bebidas', totalValue: 147.0, itemsCount: 10 },
  ];

  const totalPurchase = cartGroups.reduce((acc, cur) => acc + cur.totalValue, 0);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      <Text style={[styles.title, { marginBottom: 12 }]}>Meu Carrinho</Text>
      
      {cartGroups.map(group => {
        const category = categories.find(c => c.key === group.key);

        return (
          <View key={group.key} style={styles.cartGroup}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <Image source={category.image} style={styles.categoryImage} />
              <Text style={{ marginLeft: 8, fontWeight: 'bold', fontSize: 16 }}>
                {category.name}
              </Text>
            </View>
            <Text>{group.itemsCount} itens</Text>
            <Text>R$ {group.totalValue.toFixed(2)}</Text>
            <TouchableOpacity>
              <Text style={styles.linkText}>Editar</Text>
            </TouchableOpacity>
          </View>
        );
      })}

      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>Total: R$ {totalPurchase.toFixed(2)}</Text>
      </View>

      <TouchableOpacity 
        style={styles.payButton}
        onPress={() => navigation.navigate('Confirmation')}
      >
        <Text style={styles.payButtonText}>Pagar agora</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  cartGroup: {
    backgroundColor: '#f0f4f8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
  },
  categoryImage: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },
  linkText: {
    color: '#3b82f6',
    marginTop: 6,
    fontWeight: '600',
  },
  totalContainer: {
    borderTopWidth: 1,
    borderColor: '#ddd',
    paddingVertical: 15,
    marginTop: 10,
    alignItems: 'flex-end',
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  payButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 16,
    borderRadius: 30,
    marginTop: 20,
    alignItems: 'center',
  },
  payButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

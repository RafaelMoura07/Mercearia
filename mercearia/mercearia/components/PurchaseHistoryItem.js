import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PurchaseHistoryItem({ item }) {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{item.name}</Text>
      <Text>{item.date}</Text>
      <Text>{item.items} itens - {item.value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fafafa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderColor: '#eee',
    borderWidth: 1,
  },
  name: { fontWeight: 'bold', fontSize: 16 },
});

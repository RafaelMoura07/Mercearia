import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CategoryCard({ category }) {
  return (
    <View style={styles.card}>
      <Text style={styles.icon}>{category.icon}</Text>
      <Text style={styles.name}>{category.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 10,
    marginRight: 10,
    width: 100,
  },
  icon: { fontSize: 30 },
  name: { marginTop: 8, fontSize: 14, fontWeight: 'bold' },
});

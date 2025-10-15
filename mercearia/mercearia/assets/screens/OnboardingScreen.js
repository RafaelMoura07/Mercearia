import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function OnboardingScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image source={require('../main_image.png')} style={styles.image} />
      <Text style={styles.title}>Mercearia Súarez</Text>
      <Text style={styles.description}>Entregamos mantimentos à sua porta.</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.replace('MainTabs')}>
        <Text style={styles.buttonText}>INICIAR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  image: { width: 200, height: 200, marginBottom: 30 },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  description: { fontSize: 16, textAlign: 'center', color: '#555' },
  button: {
    marginTop: 30, backgroundColor: '#4CAF50', paddingVertical: 12,
    paddingHorizontal: 40, borderRadius: 8
  },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' }
});

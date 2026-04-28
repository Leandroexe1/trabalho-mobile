import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function SplashScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Jardim Secreto</Text>

      <Image
        source={require('../../assets/logo.png')}
        style={styles.logo}
      />

      <Text style={styles.subtitle}>
        Onde A NATUREZA revela seus pequenos segredos
      </Text>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate("Cadastro")}
      >
        <Text style={styles.buttonText}>Acessar</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F7',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4A5D23',
    marginBottom: 20,
  },

  logo: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
    marginBottom: 20,
  },

  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#4A5D23',
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#4A5D23',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
  },

  buttonText: {
    color: '#F9F9F7',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

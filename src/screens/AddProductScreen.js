// src/screens/AddProductScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

const AddProductScreen = () => {
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');

  const handleAddProduct = () => {
    if (!productName || !price) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }
    Alert.alert('Producto agregado', `${productName} - $${price}`);
    setProductName('');
    setPrice('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Agregar Producto</Text>
      <TextInput
        placeholder="Nombre del producto"
        style={styles.input}
        value={productName}
        onChangeText={setProductName}
      />
      <TextInput
        placeholder="Precio"
        style={styles.input}
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />
      <Button title="Agregar" onPress={handleAddProduct} color="#E29A2E" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5E1',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#E29A2E',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E29A2E',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
  },
});

export default AddProductScreen;

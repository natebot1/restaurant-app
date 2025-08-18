import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function DishCard({ name, category, description, price, image }) {
  return (
    <View style={styles.container}>
    {image && <Image source={image} style={styles.image} />}
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.category}>{category}</Text>
      <Text style={styles.description}>{description}</Text>
      <Text style={styles.price}>${price.toFixed(2)}</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    padding: 12, 
    marginVertical: 6, 
    borderWidth: 1, 
    borderRadius: 6, 
    borderColor: '#ccc',
    backgroundColor: '#fff',
  },
  name: { fontSize: 18, fontWeight: 'bold' },
  category: { fontSize: 12, color: 'gray', marginBottom: 4 },
  description: { fontSize: 14, marginBottom: 4 },
  price: { fontSize: 14, fontWeight: 'bold' },

  image: {
    width: '100%',
    height: 150,

    marginBottom: 8, borderRadius: 6, resizeMode: 'contain',
  },
});

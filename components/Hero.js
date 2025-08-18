import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function Hero({ description, search, setSearch }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{description}</Text>

      {}
      {setSearch && (
        <TextInput
          style={styles.input}
          placeholder="Search dishes..."
          value={search}
          onChangeText={setSearch}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#e0f7fa',
    marginBottom: 16,
    borderRadius: 8,
  },
  text: { fontSize: 16, textAlign: 'center', marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 4,
  },
});

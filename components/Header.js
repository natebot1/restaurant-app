import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function Header({ title }) {
  return (
    <View style={styles.container}>
         <Image style={styles.logo}
                    source={require('../images/logo.png')}/>
      <Text style={styles.text}>{title}</Text>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    padding: 16, 
    backgroundColor: '#f8f8f8',
    alignItems: 'center',      // centers children horizontally
    justifyContent: 'center',  // centers children vertically (I should memorize the difference)
  },
  text: { 
    fontSize: 24, 
    fontWeight: 'bold',
    marginTop: 8,
  },
  logo: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
});


//Nathan Rupie 1043510
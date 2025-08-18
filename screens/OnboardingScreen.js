import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OnboardingScreen({ setUser, navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleNext = async () => {
    const userData = { name, email };
    await AsyncStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    navigation.replace('Home');
  };

  return (

    //I was trying to implement a gif i animated but it seems to be more trouble than it's worth
    //So I shall use this logo i made instead
    
    <View style={styles.container}>
        <View style={styles.imageBox}>
            <Image style={styles.logo}
            source={require('../images/logo.png')}/>

            

        </View>
      <Text style={styles.title}>Welcome to GT Kitchen! Enter your details</Text>
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <Button title="Next" onPress={handleNext} disabled={!name || !email} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 16 },
  title: { fontSize: 18, marginBottom: 16, textAlign: 'center' },
  input: { borderWidth: 1, marginVertical: 8, padding: 8, borderRadius: 4 },
  imageBox: {flex:0.1, //justifyContent:'center',
    alignItems: 'center', marginBottom: 90},
  logo: {

    width: 150,
    height: 150,
    
    resizeMode: 'contain',
  },
});

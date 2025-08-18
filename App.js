import React, { useState, useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';

//Nathan Rupie 1043510

//Hi welcome to my restaurant app, i haven't slept in 3 days

const Stack = createNativeStackNavigator(); 

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const data = await AsyncStorage.getItem('user');
      if (data) {
        setUser(JSON.parse(data));
      }
      setLoading(false);
    };
    loadUser();
  }, []); //dependency array

  if (loading) {
    return <View />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={user ? 'Home' : 'Onboarding'}>
        
        <Stack.Screen name="Onboarding">
          {props => <OnboardingScreen {...props} setUser={setUser} />}
        </Stack.Screen>

        
        <Stack.Screen
          name="Home"
          options={({ navigation }) => ({
            title: 'GT Top Kitchen',
            headerRight: () => (
              <Pressable
                style={{ marginRight: 15 }}
                onPress={() => navigation.navigate('Profile')}
              >
                <Text style={{ color: 'blue', fontWeight: 'bold', fontSize: 16 }}>
                  Profile
                </Text>
              </Pressable>
            ),
          })}
        >
          {props => <HomeScreen {...props} user={user} setUser={setUser} />}
        </Stack.Screen>

        
        <Stack.Screen name="Profile">
          {props => <ProfileScreen {...props} user={user} setUser={setUser} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

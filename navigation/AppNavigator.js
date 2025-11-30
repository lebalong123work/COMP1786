import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import AddHikeScreen from '../screens/AddHikeScreen';
import ConfirmationScreen from '../screens/ConfirmationScreen';
import HikeDetailScreen from '../screens/HikeDetailScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'M_Hike' }}
        />
        <Stack.Screen 
          name="AddHike" 
          component={AddHikeScreen}
          options={{ title: 'Create New Hike' }}
        />
        <Stack.Screen 
          name="Confirmation" 
          component={ConfirmationScreen}
          options={{ title: 'Confirm Details' }}
        />
        <Stack.Screen 
          name="HikeDetail" 
          component={HikeDetailScreen}
          options={{ title: 'Hike Details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


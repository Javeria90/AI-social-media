import { Button, Image, Pressable, StyleSheet, Text, TextInput, View, useColorScheme } from 'react-native'
import React, { useState } from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './src/screens/Home';
import Search from './src/screens/login';
import Profile from './src/screens/Profile';
import { NavigationContainer } from '@react-navigation/native';
import FirstScreen from './src/screens/FirstScreen';
import login from './src/screens/login';
import Signup from './src/screens/Signup';
import Forget from './src/screens/Forget';
import Verification from './src/screens/Verification';
import Reset from './src/screens/Reset';

const Stack = createNativeStackNavigator();

const StackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName='Signup' screenOptions={{ headerShown: false }}>
      <Stack.Screen name='FirstScreen' component={FirstScreen} />
      <Stack.Screen name='Home' component={Home} />
      <Stack.Screen name='login' component={login} />
      <Stack.Screen name='Signup' component={Signup} />
      <Stack.Screen name='Profile' component={Profile} />
      <Stack.Screen name='Search' component={Search} />
      <Stack.Screen name='Forget' component={Forget} />
      <Stack.Screen name='Verification' component={Verification} />
      <Stack.Screen name='Reset' component={Reset} />


    </Stack.Navigator>

  )
}

const App = () => {

  return (
    <NavigationContainer>
      <StackNavigator />
    </NavigationContainer>
  )
}

export default App

const styles = StyleSheet.create({
})

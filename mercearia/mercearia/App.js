import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import OnboardingScreen from './assets/screens/OnboardingScreen';
import HomeScreen from './assets/screens/HomeScreen';
import SearchScreen from './assets/screens/SearchScreen';
import CartScreen from './assets/screens/CartScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ color, size }) => {
          switch (route.name) {
            case 'Home': return <Ionicons name="home" size={size} color={"green"} />;
            case 'Search': return <Ionicons name="search" size={size} color={"blue"} />;
            case 'History': return <Ionicons name="time" size={size} color={"yellow"} />;
            case 'Cart': return <Ionicons name="cart" size={size} color={"red"} />;
            default: return null;
          }
        }
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="History" component={HomeScreen} options={{ title: 'Histórico' }} />
      <Tab.Screen name="Cart" component={CartScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerTitleAlign: 'center' }}>
        <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false }} />
        <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}

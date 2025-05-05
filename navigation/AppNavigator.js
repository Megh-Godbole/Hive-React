import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { getAuth, signOut } from 'firebase/auth';

import LoginScreen from '../Screens/LoginScreen/LoginScreen.js';
import SignupScreen from '../Screens/SignupScreen/SignupScreen.js';
import GroupScreen from '../Screens/GroupScreen/GroupScreen.js';
import TaskScreen from '../Screens/TaskScreen/TaskScreen.js';
import InventoryScreen from '../Screens/InventoryScreen/InventoryScreen.js';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// 🔒 Logout Screen Component
const LogoutScreen = () => {
  const navigation = useNavigation();

  const handleLogout = () => {
    const auth = getAuth();
    signOut(auth)
      .then(() => {
        Alert.alert('Success', 'You have been logged out.');
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      })
      .catch((error) => {
        Alert.alert('Error', error.message);
      });
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <TouchableOpacity
        onPress={handleLogout}
        style={{
          backgroundColor: '#FF3B30',
          padding: 14,
          borderRadius: 8,
          paddingHorizontal: 24,
        }}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
};

// 🔁 Bottom Tabs
const TabNavigator = () => (
  <Tab.Navigator screenOptions={{ headerShown: false }}>
    <Tab.Screen
      name="Groups"
      component={GroupScreen}
      options={{
        tabBarIcon: ({ color }) => <Ionicons name="people" size={20} color={color} />,
      }}
    />
    <Tab.Screen
      name="Tasks"
      component={TaskScreen}
      options={{
        tabBarIcon: ({ color }) => <Ionicons name="checkmark-done" size={20} color={color} />,
      }}
    />
    <Tab.Screen
      name="Inventory"
      component={InventoryScreen}
      options={{
        tabBarIcon: ({ color }) => <Ionicons name="cube" size={20} color={color} />,
      }}
    />
    <Tab.Screen
      name="Logout"
      component={LogoutScreen}
      options={{
        tabBarIcon: ({ color }) => <Ionicons name="log-out-outline" size={20} color={color} />,
      }}
    />
  </Tab.Navigator>
);

// 🔁 Stack Navigation
const AppNavigator = () => (
  <Stack.Navigator initialRouteName="Login">
    <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />
  </Stack.Navigator>
);

export default AppNavigator;

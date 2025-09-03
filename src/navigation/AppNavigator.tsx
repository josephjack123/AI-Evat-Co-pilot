import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Text } from 'react-native';
import { THEME } from '../constants/theme';
import { initDatabase } from '../services/databaseService';
import { getSetting } from '../services/databaseService';
import { setLanguage } from '../services/translationService';

// Screens
import { HomeScreen } from '../screens/Home/HomeScreen';
import { CalculatorScreen } from '../screens/Calculator/CalculatorScreen';
import { InvoicesScreen } from '../screens/Invoices/InvoicesScreen';
import { DashboardScreen } from '../screens/Dashboard/DashboardScreen';
import { SettingsScreen } from '../screens/Settings/SettingsScreen';
import { AIAssistantScreen } from '../screens/AIAssistant/AIAssistantScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="HomeMain" 
      component={HomeScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const CalculatorStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="CalculatorMain" 
      component={CalculatorScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const InvoicesStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="InvoicesMain" 
      component={InvoicesScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const DashboardStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="DashboardMain" 
      component={DashboardScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const SettingsStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="SettingsMain" 
      component={SettingsScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const AIAssistantStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="AIAssistantMain" 
      component={AIAssistantScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          if (route.name === 'Home') {
            iconName = '🏠';
          } else if (route.name === 'Calculator') {
            iconName = '🧮';
          } else if (route.name === 'Invoices') {
            iconName = '📄';
          } else if (route.name === 'Dashboard') {
            iconName = '📊';
          } else if (route.name === 'Settings') {
            iconName = '⚙️';
          } else if (route.name === 'AI Assistant') {
            iconName = '🤖';
          } else {
            iconName = '❓';
          }

          return <Text style={{ fontSize: size, color }}>{iconName}</Text>;
        },
        tabBarActiveTintColor: THEME.colors.GREEN,
        tabBarInactiveTintColor: THEME.colors.GRAY,
        tabBarStyle: {
          backgroundColor: THEME.colors.WHITE,
          borderTopColor: THEME.colors.LIGHT_GRAY,
          borderTopWidth: 1,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Calculator" component={CalculatorStack} />
      <Tab.Screen name="Invoices" component={InvoicesStack} />
      <Tab.Screen name="Dashboard" component={DashboardStack} />
      <Tab.Screen name="AI Assistant" component={AIAssistantStack} />
      <Tab.Screen name="Settings" component={SettingsStack} />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  useEffect(() => {
    const initializeApp = async () => {
      try {
        await initDatabase();
        const savedLanguage = await getSetting('language');
        if (savedLanguage) {
          setLanguage(savedLanguage as 'en' | 'twi');
        }
      } catch (error) {
        console.error('Error initializing app:', error);
      }
    };

    initializeApp();
  }, []);

  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
};
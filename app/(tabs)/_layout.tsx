import { Tabs } from 'expo-router';
import React from 'react';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { AntDesign, Feather, FontAwesome5 } from '@expo/vector-icons';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
      }}>
      <Tabs.Screen
        name="bai1"
        options={{
          title: 'Bai1',
          tabBarIcon: ({ color }) => <Feather name="file-text" size={24} color="black" />,
        }}
      />
      <Tabs.Screen
        name="bai2"
        options={{
          title: 'Bai2',
          tabBarIcon: ({ color }) => <Feather name="file-text" size={24} color="black" />,
        }}
      />
      <Tabs.Screen
        name="bai3"
        options={{
          title: 'Bai3',
          tabBarIcon: ({ color }) => <Feather name="file-text" size={24} color="black" />,
        }}
      />
      <Tabs.Screen
        name="bai4"
        options={{
          title: 'Bai4',
          tabBarIcon: ({ color }) => <Feather name="file-text" size={24} color="black" />,
        }}
      />
      <Tabs.Screen
        name="bai5"
        options={{
          title: 'Bai5+6',
          tabBarIcon: ({ color }) => <Feather name="file-text" size={24} color="black" />,
        }}
      />
      <Tabs.Screen
        name="bai7"
        options={{
          title: 'Bai7',
          tabBarIcon: ({ color }) => <Feather name="file-text" size={24} color="black" />,
        }}
      />
      <Tabs.Screen
        name="bai8"
        options={{
          title: 'Bai8',
          tabBarIcon: ({ color }) => <Feather name="file-text" size={24} color="black" />,
        }}
      />
    </Tabs>
  );
}



import { View, Text } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import HomeScreen from '../screens/HomeScreen/Home'
import AboutScreen from '../screens/AboutScreen/About'
import SkillsScreen from '../screens/SkillsScreen/Skills'
import ProjectsScreen from '../screens/ProjectsScreen/Projects'
import BottomTabBar from '../components/BottomTabBar/BottomTabBar'
import HeaderBar from '../components/HeaderBar/HeaderBar'

export type RootTabParamList = {
  Root: undefined;
  início: undefined;
  sobre: undefined;
  skills: undefined;
  projetos: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();


export default function TabsRoutes() {
  return (
    <Tab.Navigator
      tabBar={(props) => (<BottomTabBar {...props} />)}
      screenOptions={{
        headerShown: false
      }}

    >
      <Tab.Screen name='início' component={HomeScreen}
        options={{
          animation: 'shift'
        }}
      />
      <Tab.Screen name='sobre' component={AboutScreen}
        options={{
          headerShown: true,
          header: () => <HeaderBar />,

        }} />
      <Tab.Screen name='skills' component={SkillsScreen}
        options={{
          headerShown: true,
          header: () => <HeaderBar />
        }} />

      {/* <Tab.Screen name='projetos' component={ProjectsScreen}
        options={{
          headerShown: true,
          header: () => <HeaderBar />
        }}
      /> */}
    </Tab.Navigator>
  )
}
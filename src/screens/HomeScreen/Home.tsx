import { View, Text, SafeAreaView } from 'react-native'
import React from 'react'
import { StatusBar } from 'expo-status-bar'

import { styles } from './HomeStyles'
import HomeHero from '../../components/HomeHero/HomeHero'

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style='dark' />

      <Text style={styles.title}>PORTFÓLIO</Text>

      <HomeHero />

    </SafeAreaView>
  )
}
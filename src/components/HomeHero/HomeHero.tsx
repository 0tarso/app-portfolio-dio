import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'

import { styles } from './HomeHeroStyles'
import heroImage from '../../../assets/images/HeroImage.png'
import CustomButton from '../CustomButton/CustomButton'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootTabParamList } from '../../routes/tabs.routes'



export default function HomeHero() {

  const { navigate } = useNavigation<NavigationProp<RootTabParamList>>()

  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={heroImage}
      />

      <View style={styles.subtitleContainer}>
        <Text style={styles.subtitle}>TAILISON RAMOS</Text>
        <Text style={styles.role}>Desenvolvedor Fullstack</Text>
      </View>

      <View style={styles.buttonContainer}>

        <CustomButton
          onPress={() => navigate('sobre')}
          title='conhecer'
        />

      </View>
    </View>
  )
}
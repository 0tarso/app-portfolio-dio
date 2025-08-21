import { View, Text, Image, ScrollView } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { styles } from './HeaderBarStyles'
import { BottomTabBarProps } from '@react-navigation/bottom-tabs'

import HeroImage from '../../../assets/images/HeroImage.png'
import CustomButtonLink from '../CustomButtonLink/CustomButtonLink'
import { useScroll } from '../../contexts/ScrollHeaderContext'
import HeaderLinks from '../HeaderLinks/HeaderLinks'

export default function HeaderBar() {

  return (
    <View style={styles.backgroundContainer}>

      <View style={styles.container}>

        <View style={styles.topArea}>
          {/* Perfil Image area  */}
          <View style={styles.imageContainer}>

            <View style={styles.imageTemplate}>
              <Image source={HeroImage} style={styles.image} />
            </View>
          </View>

          {/* Name & email area */}
          <View style={styles.titleContainer}>
            <Text style={styles.titleText}>Tailison Ramos </Text>
            <Text style={styles.emailText}>tailisondev@gmail.com</Text>
          </View>

        </View>

        {/* Links area*/}
        <View style={styles.linksContainer}>
          <HeaderLinks />
        </View>

      </View>
    </View>
  )
}
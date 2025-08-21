import { View, Text, TouchableOpacity, Linking, Alert } from 'react-native'
import * as WebBrowser from 'expo-web-browser'
import React from 'react'
import { styles } from './CustomButtonLinkStyles'

interface CustomButtonLinkProps {
  // onPress: () => void
  title: string
  url: string
}


export default function CustomButtonLink(props: CustomButtonLinkProps) {

  const handleOpenLink = async () => {
    await WebBrowser.openBrowserAsync(props.url)
    // const url = props.url

    // console.log(url)

    // const canOpen = await Linking.canOpenURL(url)

    // if (canOpen) {
    //   await Linking.openURL(url)
    // }
    // else {
    //   Alert.alert('Não foi possível abrir o link :(')
    // }
  }

  return (
    <TouchableOpacity style={styles.button}
      onPress={handleOpenLink}
    >
      <Text style={styles.buttonText}>{props.title}</Text>
    </TouchableOpacity>
  )
}
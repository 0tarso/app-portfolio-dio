import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './CustomButtonStyles'

interface CustomButtonProps {
  onPress: () => void
  title: string
  disabled?: boolean
}

export default function CustomButton(props: CustomButtonProps) {
  return (
    <>
      <TouchableOpacity style={styles.button}
        onPress={props.onPress}
        disabled={props.disabled}
      >
        <Text style={styles.buttonText}>{props.title}</Text>
      </TouchableOpacity>
    </>
  )
}
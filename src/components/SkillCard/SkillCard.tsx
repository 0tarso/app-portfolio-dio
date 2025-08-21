import { View, Text, Image } from 'react-native'
import React from 'react'
import { logos } from './logos'
import { styles } from './SkillCardStyles'

export interface SkillCardProps {
  id: number
  name: string
  logo: 'mysql' | 'firebase' | 'pgsql' | 'js' | 'react' | 'node' | 'expo' | 'express' | 'figma' | 'git' | 'github' | 'tailwind' | 'ts'
}

export default function SkillCard({ skill }: { skill: SkillCardProps }) {
  return (
    <View style={styles.container}>

      <View style={styles.imageContainer}>
        <Image style={styles.image}
          source={logos[skill.logo]}
        />
      </View>

      <Text style={styles.text}>{skill.name}</Text>
    </View>
  )
}
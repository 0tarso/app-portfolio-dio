import { View, Text, FlatList, ScrollView } from 'react-native'
import React from 'react'
import { styles } from './SkillsStyles'
import SkillCard, { SkillCardProps } from '../../components/SkillCard/SkillCard'
import { StatusBar } from 'expo-status-bar'


export default function SkillsScreen() {


  const frontendSkillsList: SkillCardProps[] = [
    { id: 1, name: 'React', logo: 'react' },
    { id: 2, name: 'Javascript', logo: 'js' },
    { id: 3, name: 'Typescript', logo: 'ts' },
    { id: 4, name: 'Tailwind', logo: 'tailwind' },
    { id: 5, name: 'Figma', logo: 'figma' },
  ]

  const backendSkillsList: SkillCardProps[] = [
    { id: 1, name: 'Node', logo: 'node' },
    { id: 2, name: 'Express', logo: 'express' },
    { id: 3, name: 'PostgreSQL', logo: 'pgsql' },
    { id: 4, name: 'MySQL', logo: 'mysql' },
    { id: 4, name: 'Firebase', logo: 'firebase' },
  ]

  const gitList: SkillCardProps[] = [
    { id: 1, name: 'Git', logo: 'git' },
    { id: 2, name: 'GitHub', logo: 'github' },
  ]

  const mobileList: SkillCardProps[] = [
    { id: 1, name: 'Expo', logo: 'expo' },
    { id: 2, name: 'React Native', logo: 'react' },
  ]

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false} horizontal={false}>
      <StatusBar style='dark' />
      <View>
        <Text style={styles.title}>Frontend</Text>

        <View style={styles.skillsContainer}>
          <FlatList
            data={frontendSkillsList}
            renderItem={({ item }) => (<SkillCard skill={item} />)}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            columnWrapperStyle={{ columnGap: 10, flexWrap: 'wrap' }}
            scrollEnabled={false}
          />
        </View>

        <Text style={styles.title}>Backend</Text>

        <View style={styles.skillsContainer}>
          <FlatList
            data={backendSkillsList}
            renderItem={({ item }) => (<SkillCard skill={item} />)}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            columnWrapperStyle={{ columnGap: 10, flexWrap: 'wrap' }}
            scrollEnabled={false}
          />
        </View>


        <Text style={styles.title}>Mobile</Text>

        <View style={styles.skillsContainer}>
          <FlatList
            data={mobileList}
            renderItem={({ item }) => (<SkillCard skill={item} />)}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            columnWrapperStyle={{ columnGap: 10, flexWrap: 'wrap', }}
            scrollEnabled={false}
          />
        </View>

        <Text style={styles.title}>Colaboração</Text>

        <View style={styles.skillsContainer}>
          <FlatList
            data={gitList}
            renderItem={({ item }) => (<SkillCard skill={item} />)}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            columnWrapperStyle={{ columnGap: 10, flexWrap: 'wrap' }}
            scrollEnabled={false}
          />
        </View>
      </View>
    </ScrollView>
  )
}
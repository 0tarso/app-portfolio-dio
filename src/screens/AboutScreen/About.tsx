import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import { StatusBar } from 'expo-status-bar'
import { styles } from './AboutStyles'

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style='dark' />

      <ScrollView style={styles.scrollViewText}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        <Text style={styles.title}>Um pouco sobre mim</Text>

        <Text style={styles.text}>Sou estudante de Análise e Desenvolvimento de Sistemas pela UNINTER, apaixonado por tecnologia e movido pelo desejo de aprender e construir soluções com as próprias mãos.</Text>

        <Text style={styles.text}>Iniciei meus estudos em desenvolvimento web em 2023, com foco em front-end, e desde então venho desenvolvendo projetos utilizando JavaScript, TypeScript, React e React Native. Também busco entender cada vez mais o lado do backend, trabalhando com Node.js, criação de APIs e bancos de dados tanto SQL quanto NoSQL.</Text>

        <Text style={styles.text}>Tenho experiência profissional com atendimento ao público desde os 16 anos, atuando em mercados e farmácias, o que me ajudou a desenvolver uma comunicação clara e empática no dia a dia. Em 2024, tive a oportunidade de trabalhar como designer gráfico, aplicando criatividade e senso estético em projetos visuais.</Text>

        <Text style={styles.text}>Atualmente atuo na área de atendimento ao público novamente. Em paralelo, levo meus estudos e projetos pessoais em busca de uma primeira oportunidade no mercado da tecnologia.</Text>
      </ScrollView>
    </View>
  )
}
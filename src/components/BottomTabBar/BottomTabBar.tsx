import { View, Text, StyleSheet, Animated, TouchableOpacity } from 'react-native'
import React from 'react'
import { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import { Ionicons } from "@expo/vector-icons";

import { styles } from './BottomTabBarStyles'

import colors from '../../theme/colors';
import TabItem from '../TabItem/TabItem';

export default function BottomTabBar(props: BottomTabBarProps) {
  return (
    <View style={styles.container}>

      {props.state.routes.map((route, index) => (
        <TabItem
          key={route.key}
          state={props.state}
          navigation={props.navigation}
          descriptors={props.descriptors}
          index={index}
          route={route}
        />
      ))}

    </View>
  );
}


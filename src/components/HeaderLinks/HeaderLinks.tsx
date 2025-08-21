import { View, Text, ScrollView } from 'react-native'
import React, { useEffect, useRef } from 'react'
import { styles } from './HeaderLinksStyles'
import { useScroll } from '../../contexts/ScrollHeaderContext';
import CustomButtonLink from '../CustomButtonLink/CustomButtonLink';

export default function HeaderLinks() {

  const scrollRef = useRef<ScrollView>(null);
  const { scrollX, setScrollX } = useScroll();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ x: scrollX, animated: false });
    }

  }, [scrollRef]);
  return (
    <ScrollView style={styles.linksContainer}
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      ref={scrollRef}
      onMomentumScrollEnd={(e) => setScrollX(e.nativeEvent.contentOffset.x)}
      scrollEventThrottle={16}
    >
      <CustomButtonLink
        title='LinkedIn'
        url='https://www.linkedin.com/in/0tarsodev/'
      />

      <CustomButtonLink
        title='GitHub'
        url='https://www.github.com/0tarso/'
      />

      <CustomButtonLink
        title='Portfólio'
        url='https://www.tailisondev.vercel.app'
      />

      <CustomButtonLink
        title='Currículo'
        url='https://drive.google.com/file/d/1x4IOraf6Jrqtnl7pMXo84eIwMCOVWyxL/view?usp=sharing'
      />
    </ScrollView>
  )
}
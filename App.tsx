import 'react-native-gesture-handler'
import { Routes } from './src/routes';
import { useFonts } from 'expo-font';
import { useEffect } from 'react';
import { ScrollProvider } from './src/contexts/ScrollHeaderContext';

export default function App() {

  const [fontsLoaded, error] = useFonts({
    OverpassBlack: require('./assets/fonts/Overpass-Black.ttf'),
    OverpassBold: require('./assets/fonts/Overpass-Bold.ttf'),
    OverpassRegular: require('./assets/fonts/Overpass-Regular.ttf'),
    OverpassMedium: require('./assets/fonts/Overpass-Medium.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) console.log("Fontes carregadas!")
    else console.log("Erro ao carregar => ", error)
  }, [fontsLoaded, error])

  if (!fontsLoaded) {
    return null
  }

  return (
    <>
      <ScrollProvider>
        <Routes />
      </ScrollProvider>
    </>
  );
}


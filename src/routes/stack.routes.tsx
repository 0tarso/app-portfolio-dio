import { createStackNavigator } from "@react-navigation/stack";
import TabsRoutes, { RootTabParamList } from "./tabs.routes";
import HomeScreen from "../screens/HomeScreen/Home";
import AboutScreen from "../screens/AboutScreen/About";
import HeaderBar from "../components/HeaderBar/HeaderBar";
import SkillsScreen from "../screens/SkillsScreen/Skills";
import ProjectsScreen from "../screens/ProjectsScreen/Projects";

const Stack = createStackNavigator<RootTabParamList>()

export const StackRoutes = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Root" component={TabsRoutes}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen name="sobre" component={AboutScreen} />
      <Stack.Screen name="skills" component={SkillsScreen} />
      {/* <Stack.Screen name="projetos" component={ProjectsScreen} /> */}

    </Stack.Navigator>
  )
}
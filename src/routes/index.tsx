import { NavigationContainer } from "@react-navigation/native"
import TabsRoutes from "./tabs.routes"
import { StackRoutes } from "./stack.routes"


export const Routes = () => {
  return (
    <NavigationContainer>
      <StackRoutes />
    </NavigationContainer>
  )
}
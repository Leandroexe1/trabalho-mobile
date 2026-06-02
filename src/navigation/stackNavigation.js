import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SplashScreen from "../screens/SplashScreen";
import TabNavigation from "./tabNavigation";
import RegisterScreen from "../screens/RegisterScreen"
import LoginScreen from '../screens/LoginScreen';
 
const Stack = createNativeStackNavigator();

export default function StackNavigation() {
  return (
    <Stack.Navigator>
      <Stack.Screen
      name="Splash"
      component={SplashScreen}
      options={{headerShown:false}}/>

    <Stack.Screen
    name="Login"
    component={LoginScreen}
options={{headerShown:false}}/>
    <Stack.Screen
      name="Cadastro"
      component={RegisterScreen}
      options={{headerShown: false}}/>

      <Stack.Screen
      name="Tabs"
      component={TabNavigation}
      options={{headerShown: false}}/>
    </Stack.Navigator>
  );
}
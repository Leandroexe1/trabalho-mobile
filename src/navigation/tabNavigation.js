import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import SearchScreen from "../screens/SearchScreen";
import FavoriteScreen from "../screens/FavoriteScreen";
import ProfileScreen from "../screens/ProfileScreen";
import ProductsScreens from "../screens/ProductsScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Pesquisa" component={SearchScreen} />
      <Tab.Screen name="Favoritos" component={FavoriteScreen}/>
      <Tab.Screen name="Perfil" component={ProfileScreen}/>
      <Tab.Screen name="Produtos" component={ProductsScreens}/>
    </Tab.Navigator>

  );
}
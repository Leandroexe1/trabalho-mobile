import { Ionicons } from "@expo/vector-icons";
import { View, Text, TouchableOpacity } from "react-native";

export default function ProfileScreen(){
    return(
        <View>
            <View>
                <Ionicons
                name="person-circle"
                size={120}
                color="#8DAA81"/>
                
                <Text>bray de Sato</Text>
                <Text>bray@gmail.com</Text>

            </View>

            <TouchableOpacity>
                <Text>Trocar Senha</Text>
            </TouchableOpacity>

            <TouchableOpacity>
                <Text>Vizualizar Historico</Text>
            </TouchableOpacity>

               <TouchableOpacity
                    onPress={() => navigation.navigate("Splash")}
                >
                    <Text>Desconectar</Text>
            </TouchableOpacity>
        </View>
    );
}
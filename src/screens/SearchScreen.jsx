import {View, TextInput, StyleSheet} from "react-native";
import {Ionicons} from "@expo/vector-icons";

export default function SearchScreen() {
    return(
        <View style={style.container}>
            <View style={style.searchContainer}>
                <TextInput
                 placeholder = "Pesquisar Plantas..."
                    placeholderTextColor = "#000000"
                        /> 
        
                 <Ionicons
                    name = "search"
                    size={20}
                    color="#000"
                    />
            </View>
        </View>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#fff",
    },

    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#d9e2d5",
        borderRadius: 30,
        paddingHorizontal: 15,
        height: 50,
    },
});
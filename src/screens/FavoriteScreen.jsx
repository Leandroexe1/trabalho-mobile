import {View, Text, Image, StyleSheet} from "react-native";
import {Ionicons} from "@expo/vector-icons";

export default function FavoriteScreen(){
    return(
        <View style = {styles.container}>
            <View style = {styles.card}>
                <Image
                    source={{
                        uri: "https://i1.sndcdn.com/artworks-yccwTo8HztVSuH3l-AZ4O5A-t1080x1080.jpg"
                    }}
                    style = {styles.image}
                    />
                <View style = {styles.infoConteiner}>
                    <Text style={styles.plantName}>Monstera Deliciosa</Text>
                    <Text style={styles.price}>R$ 89,99</Text>
                </View>
                <Ionicons
                    name = "heart"
                    size = {28}
                    color = "#4a5d23"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding:20,
        backgroundColor:"#fff",
    },
    image: {
        width:80,
        height:80,
        borderRadius: 10,
    },

    card: {
        flexDirection:"row",
        alignItems:"center",
        backgroundColor: "#f5f5f5",
        borderRadius: 15,
        padding: 15,
    },

    infoConteiner: {
        flex: 1,
        marginLeft: 15,
    },

    price: {
        marginTop:5, 
        frontSize: 16,
        color:"#4A5D23",
    },

    plantName: {
        fontSize: 18,
        fontWeight: "bold",
    },

});
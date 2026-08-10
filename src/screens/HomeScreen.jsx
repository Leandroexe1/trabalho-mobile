import {Text, View, Image, StyleSheet, ScrollView, } from "react-native";

export default function HomeScreen(){
  return (
    <ScrollView style={styles.container}>
    <View style={styles.container}>
        <Text style={styles.welcome}>Tela de Home 📱</Text>
        <Text style={styles.subtitle}>Encontre a planta perfeita para o seu lar.</Text>

        <Image
          source={{
            uri: "https://static.vecteezy.com/ti/fotos-gratis/t2/57068323-solteiro-fresco-vermelho-morango-em-mesa-verde-fundo-comida-fruta-doce-macro-suculento-plantar-imagem-foto.jpg"
          }}
          style = {styles.banner}
        />

        <Text style={styles.sectionTitle}>
          Produtos Populares
        </Text>
        
        <View style={styles.card}>
          <Image 
          source={{ 
            uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC4Pik61n_yl-oIjZZF17eenyty6eMt5UpXIrtMMsPpZCas6q6TRKjk_M&s=10"
          }}
          style={styles.cardImagem}/>

          <Text style={styles.plantName}> Monstera Deliciosa</Text>
          <Text style={styles.price}>
            R$ 89,90
          </Text>
        </View>
        <View style={styles.card}>
          <Image 
          source={{ 
            uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC4Pik61n_yl-oIjZZF17eenyty6eMt5UpXIrtMMsPpZCas6q6TRKjk_M&s=10"
          }}
          style={styles.cardImagem}/>

          <Text style={styles.plantName}> Monstera Deliciosa</Text>
          <Text style={styles.price}>
            R$ 89,90
          </Text>
        </View>

      </View>
      </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    padding: 20,
  },

  welcome: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#4A5d23",
  },

  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 5,
  },

  banner:{
    width: "100%",
    height: 200,
    borderRadius: 15,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop:25,
    marginBottom: 15,
    color: "#4A5D23",
  },

  card:{
    backgroundColor: "#F5f5f5",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },

  cardImagem: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    mardinBottom: 15,
  },

  plantName: {
    fontSize: 18,
    fontWeight: "bold",
  },

  price: {
    fontSize: 16,
    color: "#4a5d23",
    marginTop: 5,
  }

});
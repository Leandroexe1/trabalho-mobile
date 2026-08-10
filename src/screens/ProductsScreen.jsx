import React from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from "react-native";

export default function ProductsScreen() {
  return (
    <ScrollView style={styles.container}>
      
      <Image
        source={{
          uri: "https://http2.mlstatic.com/D_NQ_NP_888866-MLB108515155099_032026-O.webp",
        }}
        style={styles.image}
      />
      <Text style={styles.nome}>Cacto Rabo de Gato</Text>
      <Text style={styles.preco}>R$ 99,90</Text>
      <View style={styles.sobreContainer}>
        <Text style={styles.titulo}>Sobre o produto</Text>

        <Text style={styles.descricao}>
          Esta espécie é uma planta ornamental de pequeno porte, muito usada em jardins, bordaduras ou vasos pendentes.
           {"\n"}Aspecto: 
          {"\n"}- Altura baixa, entre 15 a 20 cm, com crescimento rasteiro ou pendente.
           {"\n"}Flores: 
           {"\n"}- Inflorescências longas, felpudas e vermelhas intensas que lembram a cauda de um felino.
           {"\n"}Luz: 
           {"\n"}- Prefere sol pleno ou meia-sombra.
           {"\n"}Ciclo: 
           {"\n"}- Planta perene de clima tropical.
        </Text>
      </View>

      <TouchableOpacity style={styles.botao}>
        <Text style={styles.textoBotao}> Adicionar ao carrinho</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },

  image: {
    width: "100%",
    height: 300,
    resizeMode: "contain",
    marginBottom: 30,
  },

  nome: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 30,
  },

  preco: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#036c0aff",
    marginBottom: 30,
  },

  sobreContainer: {
    marginBottom: 30,
  },

  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#000",
  },

  descricao: {
    fontSize: 16,
    lineHeight: 24,
    color: "#000",
  },

  botao: {
    backgroundColor: "#265b2aff",
    padding: 16,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 30,
  },

  textoBotao: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
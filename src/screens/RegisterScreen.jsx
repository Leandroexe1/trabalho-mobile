import { StyleSheet, TextInput, TouchableOpacity, Text, View, } from "react-native";

export default function ResgisterScreen(navigation) {
    return(
    <View>
        <Text> Crie sua conta</Text>
        <Text>Nome</Text>
        <TextInput placeholder="Digite seu nome"/>
        <Text>E-mail</Text>
        <TextInput placeholder="Digite seu e-mail"/>
        <Text>Senha</Text>
        <TextInput placeholder="Digite sua senha"/>
        <Text>Confirme sua senha</Text>
        <TextInput placeholder="Digite sua senha"/>
        <TouchableOpacity 
              style={styles.button}
              onPress={() => navigation.navigation("tabs")}
            >
              <Text style={styles.buttonText}>Registrar</Text>
            </TouchableOpacity>
    </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F7',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4A5D23',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#4A5D23',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#4A5D23',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  buttonText: {
    color: '#F9F9F7',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
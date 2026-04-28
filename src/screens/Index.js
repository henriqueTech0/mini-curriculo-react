import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function App() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <Image 
            style={styles.imagemPerfil} 
            source={require('../../assets/meu-perfil.jpeg')} 
        />
        <Text style={styles.nome}>Manoel Henrique</Text>
        <Text style={styles.subtitulo}>MEU PORTFÓLIO</Text>
      </View>

      {/* Menu de Navegação */}
      <View style={styles.menu}>
          <TouchableOpacity
            style={styles.botao}
            onPress={() => navigation.navigate('Perfil')}  
          >
          <Text style={styles.textoBotao}>Perfil</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botao}
            onPress={() => navigation.navigate('Formacao')}
          >
            <Text style={styles.textoBotao}>Formação</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botao}
            onPress={() => navigation.navigate('Cursos')}
          >
            <Text style={styles.textoBotao}>Cursos</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botao}
            onPress={() => navigation.navigate('Conhecimentos')}
          >
            <Text style={styles.textoBotao}>Conhecimentos</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botao}
            onPress={() => navigation.navigate('Links')}
          >
            <Text style={styles.textoBotao}>Links</Text>
          </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', 
    alignItems: 'center',
    justifyContent: 'space-evenly', 
    paddingVertical: 30,
  },
  header: {
    alignItems: 'center',
  },
  imagemPerfil: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 15,
  },
  nome: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  subtitulo: {
    fontSize: 13,
    color: '#888',
    letterSpacing: 2, 
    marginTop: 4,
  },
  menu: {
    width: '100%',
    alignItems: 'center',
  },
  botao: {
    backgroundColor: '#1A1A1A', 
    width: '75%', 
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  }, 
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  }
});
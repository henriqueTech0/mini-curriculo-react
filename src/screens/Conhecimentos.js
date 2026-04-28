import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function App() {
    const navigation = useNavigation();

    return (
        <View style={style.container}>
            
            <View style={style.header}>
                <Image 
                    style={style.imagemPerfil} 
                    source={require('../../assets/meu-perfil.jpeg')} 
                />
                <Text style={style.titulo}>Conhecimentos</Text>
            </View>

            <View style={style.lista}>
                <Text style={style.item}>• JavaScript (ES6+)</Text>
                <Text style={style.item}>• HTML5 & CSS3</Text>
                <Text style={style.item}>• Git & GitHub</Text>
                <Text style={style.item}>• Lógica de Programação</Text>
                <Text style={style.item}>• React Native</Text>
                <Text style={style.item}>• Java</Text>
                <Text style={style.item}>• MySQL</Text>
            </View>

            <TouchableOpacity
                style={style.botao}
                onPress={() => navigation.navigate('Index')}
            >
                <Text style={style.textoBotao}>Voltar</Text>
            </TouchableOpacity>
            
        </View>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingVertical: 40,
    },
    header: {
        alignItems: 'center',
    },
    imagemPerfil: {
        width: 130,
        height: 130,
        borderRadius: 65,
        backgroundColor: '#EEE', 
        marginBottom: 15,
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    lista: {
        width: '80%', 
    },
    item: {
        fontSize: 18,
        color: '#444',
        marginBottom: 10, 
        borderBottomWidth: 1, 
        borderBottomColor: '#e9e9e9', 
        paddingBottom: 5,
    },
    botao: {
        backgroundColor: '#1A1A1A', 
        width: '70%',
        paddingVertical: 12,
        borderRadius: 8, 
        alignItems: 'center',
    },
    textoBotao: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '500',
    }
});
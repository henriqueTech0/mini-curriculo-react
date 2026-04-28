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
                <Text style={style.nome}>Manoel Henrique</Text>
                <Text style={style.curso}>Sistemas para Internet (IFRN)</Text>
            </View>

            
            <View style={style.card}>
                <View style={style.itemInfo}>
                    <Text style={style.label}>IDADE E LOCAL</Text>
                    <Text style={style.valor}>22 anos • Canguaretama - RN</Text>
                </View>

                <View style={style.itemInfo}>
                    <Text style={style.label}>ATUALMENTE</Text>
                    <Text style={style.valor}>Jovem Aprendiz de TI na Usina</Text>
                </View>

                <View style={style.itemInfo}>
                    <Text style={style.label}>FOCO</Text>
                    <Text style={style.valor}>Redes • Programação • Segurança</Text>
                </View>
            </View>

           
            <TouchableOpacity
                style={style.botao}
                onPress={() => navigation.navigate('Index')}
            >
                <Text style={style.textoBotao}>Voltar ao Início</Text>
            </TouchableOpacity>
            
        </View>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0F2F5', 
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
        borderWidth: 4,
        borderColor: '#007AFF', 
        marginBottom: 10,
    },
    nome: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1A1A1A',
    },
    curso: {
        fontSize: 16,
        color: '#007AFF',
        fontWeight: '500',
    },
    card: {
        backgroundColor: '#FFFFFF',
        width: '85%',
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    itemInfo: {
        marginBottom: 15,
    },
    label: {
        fontSize: 11,
        color: '#999',
        fontWeight: 'bold',
        letterSpacing: 1,
        marginBottom: 2,
    },
    valor: {
        fontSize: 15,
        color: '#333',
        lineHeight: 22,
    },
    botao: {
        backgroundColor: '#1A1A1A', 
        paddingHorizontal: 40,
        paddingVertical: 15,
        borderRadius: 12,
    },
    textoBotao: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    }
});
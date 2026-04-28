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
                <Text style={style.titulo}>Minha Formação</Text>
            </View>

            <View style={style.lista}>
                
                <View style={style.itemFormacao}>
                    <View style={style.indicadorAtivo} />
                    <View>
                        <Text style={style.curso}>Sistemas para Internet</Text>
                        <Text style={style.instituicao}>IFRN • Cursando</Text>
                    </View>
                </View>

                <View style={style.itemFormacao}>
                    <View style={style.indicadorAtivo} />
                    <View>
                        <Text style={style.curso}>Assistente Administrativo</Text>
                        <Text style={style.instituicao}>Instituição • Cursando</Text>
                    </View>
                </View>

                
                <View style={style.itemFormacao}>
                    <View style={style.indicadorConcluido} />
                    <View>
                        <Text style={style.curso}>Ensino Médio</Text>
                        <Text style={style.instituicao}>Escola • Concluído</Text>
                    </View>
                </View>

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
        backgroundColor: '#F5F5F5',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 50,
    },
    header: {
        alignItems: 'center',
    },
    imagemPerfil: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 10,
        borderWidth: 2,
        borderColor: '#6200EA',
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
    },
    lista: {
        width: '85%',
    },
    itemFormacao: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: 15,
        borderRadius: 12,
        marginBottom: 15,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    indicadorAtivo: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#00C853', 
        marginRight: 15,
    },
    indicadorConcluido: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#BDBDBD', 
        marginRight: 15,
    },
    curso: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#444',
    },
    instituicao: {
        fontSize: 14,
        color: '#888',
    },
    botao: {
        backgroundColor: '#6200EA',
        width: '80%',
        paddingVertical: 15,
        borderRadius: 30,
        alignItems: 'center',
    },
    textoBotao: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    }
});
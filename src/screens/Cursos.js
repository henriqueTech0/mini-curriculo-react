import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function App(){
    const navigation = useNavigation();

    return(
        <View style={style.container}>
            
            <View style={style.header}>
                <Image 
                    style={style.imagemPerfil} 
                    source={require('../../assets/meu-perfil.jpeg')} 
                />
                <Text style={style.titulo}>Cursos Atuais</Text>
            </View>

            <View style={style.listaCursos}>
               
                <View style={style.itemCurso}>
                    <Text style={style.nomeCurso}>Sistemas para Internet</Text>
                    <Text style={style.status}>• Cursando</Text>
                </View>

                <View style={style.itemCurso}>
                    <Text style={style.nomeCurso}>Assistente Administrativo</Text>
                    <Text style={style.status}>• Cursando</Text>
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
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingVertical: 40,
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
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    listaCursos: {
        width: '85%',
    },
    itemCurso: {
        marginBottom: 25,
        borderLeftWidth: 3,
        borderLeftColor: '#1A1A1A',
        paddingLeft: 15,
    },
    nomeCurso: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
    },
    status: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    botao: {
        backgroundColor: '#1A1A1A', 
        width: '70%',
        paddingVertical: 14,
        borderRadius: 6,
        alignItems: 'center',
    }, 
    textoBotao: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    }
});
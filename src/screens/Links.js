import { View, Text, Linking, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function App() {
    const navigation = useNavigation();

    const abrirWhatsapp = () => {
        Linking.openURL('https://wa.me/qr/PPYTUHKDIT2YD1');
    };

    const abrirGithub = () => {
        Linking.openURL('https://github.com/henriqueTech0');
    };

    const abrirInstagram = () => {
        Linking.openURL('https://www.instagram.com/henrique.s7_/');
    };

    return (
        <View style={style.container}>
           
            <View style={style.header}>
                <Image 
                    style={style.imagemPerfil} 
                    source={require('../../assets/meu-perfil.jpeg')} 
                />
                <Text style={style.titulo}>Meus Links</Text>
            </View>

            <View style={style.areaBotoes}>
                <TouchableOpacity style={style.botaoLink} onPress={abrirWhatsapp}>
                    <Text style={style.textoBotao}>WhatsApp</Text>
                </TouchableOpacity>

                <TouchableOpacity style={style.botaoLink} onPress={abrirGithub}>
                    <Text style={style.textoBotao}>GitHub</Text>
                </TouchableOpacity>

                <TouchableOpacity style={style.botaoLink} onPress={abrirInstagram}>
                    <Text style={style.textoBotao}>Instagram</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={style.botaoVoltar}
                onPress={() => navigation.navigate('Index')}
            >
                <Text style={style.textoVoltar}>Voltar ao Início</Text>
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
    areaBotoes: {
        width: '100%',
        alignItems: 'center',
    },

    botaoLink: {
        backgroundColor: '#1A1A1A', 
        width: '75%',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 15,
        elevation: 2,  
    },
    textoBotao: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },

    botaoVoltar: {
        width: '75%',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#CCC',
    },
    textoVoltar: {
        color: '#555',
        fontSize: 16,
        fontWeight: 'bold',
    }
});
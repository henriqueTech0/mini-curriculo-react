import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Index from './src/screens/Index';
import Perfil from './src/screens/Perfil';
import Formacao from './src/screens/Formacao';
import Cursos from './src/screens/Cursos';
import Conhecimentos from './src/screens/Conhecimentos';
import Links from './src/screens/Links';

const Stack = createNativeStackNavigator();

export default function App (){
  return(
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Index'>
        <Stack.Screen name="Index" component={Index} />
        <Stack.Screen name="Perfil" component={Perfil} />
        <Stack.Screen name="Formacao" component={Formacao} />
        <Stack.Screen name="Cursos" component={Cursos} />
        <Stack.Screen name="Links" component={Links} />
        <Stack.Screen name="Conhecimentos" component={Conhecimentos} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
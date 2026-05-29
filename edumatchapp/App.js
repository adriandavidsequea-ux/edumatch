// Importamos el contenedor principal de navegación (es como el "marco" que envuelve toda la app)
import { NavigationContainer } from '@react-navigation/native';

// Estas dos funciones crean los dos tipos de navegación que usamos:
// - Stack: apila pantallas una encima de otra (como un mazo de cartas)
// - BottomTabs: la barra de navegación de abajo con íconos
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Importamos todas las pantallas de la app
import AcademicInfoScreen from './AcademicInfoScreen';
import BasicInfoScreen from './BasicInfoScreen';
import HomeScreen from './HomeScreen';
import LoginScreen from './LoginScreen';
import RegisterRoleScreen from './RegisterRoleScreen';
import ClassesScreen from './ClassesScreen';
import SearchScreen from './SearchScreen';
import ProfileScreen from './ProfileScreen';

// AppProvider es el "almacén global" de datos (rol, formulario, etc.)
// Cualquier pantalla dentro de él puede leer y escribir esos datos
import { AppProvider } from './appContext';
import { Text } from 'react-native';

// Creamos los navegadores — son como los "controladores" de cada tipo de navegación
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Esta función define la barra de navegación inferior (CLASES / BÚSQUEDA / PERFIL)
// Se trata como una pantalla más dentro del Stack principal
function MainTabs() {
  return (
    // Tab.Navigator agrupa las pestañas y define su apariencia general
    <Tab.Navigator
      screenOptions={{
        headerShown: false, // oculta el encabezado superior en todas las tabs
        tabBarActiveTintColor: '#1E4DB7', // color azul para la tab seleccionada
        tabBarStyle: {
          backgroundColor: 'white',
          height: 120, // altura total de la barra
          paddingBottom: 25, // espacio extra abajo para no chocar con los botones del celular
          paddingTop: 8,
        },
      }}>
      <Tab.Screen
        name="Clases"
        component={ClassesScreen}
        options={{ tabBarIcon: () => <Text>📋</Text>, title: 'CLASES' }}
      />
      <Tab.Screen
        name="Busqueda"
        component={SearchScreen}
        options={{ tabBarIcon: () => <Text>🔍</Text>, title: 'BÚSQUEDA' }}
      />
      <Tab.Screen
        name="Perfil"
        component={ProfileScreen}
        options={{ tabBarIcon: () => <Text>👤</Text>, title: 'PERFIL' }}
      />
    </Tab.Navigator>
  );
}

// Componente principal de la app
export default function App() {
  return (
    // AppProvider envuelve todo para que cualquier pantalla acceda a los datos globales
    <AppProvider>
      {/* NavigationContainer es obligatorio sin él la navegación no funciona */}
      <NavigationContainer>
        {/* Stack.Navigator maneja las pantallas que se apilan (registro, login, etc.) */}
        <Stack.Navigator initialRouteName="Home">
          {/* "Home" es la primera pantalla que se muestra */}
          {/* Cada Stack.Screen registra una pantalla con su nombre y componente */}
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ headerShown: false }} // sin encabezado — la pantalla maneja su propio diseño
          />
          <Stack.Screen
            name="RegisterRole"
            component={RegisterRoleScreen}
            options={{ title: 'Crear cuenta' }} // título que aparece en el encabezado
          />
          <Stack.Screen
            name="BasicInfo"
            component={BasicInfoScreen}
            options={{ title: 'Información básica' }}
          />
          <Stack.Screen
            name="AcademicInfo"
            component={AcademicInfoScreen}
            options={{ title: 'Información académica' }}
          />
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: 'Inicia Sesion' }}
          />
          {/* "Main" no es una pantalla normal — es el grupo de tabs completo
              Una vez que el usuario inicia sesión, viene aquí y ve la barra inferior */}
          <Stack.Screen
            name="Main"
            component={MainTabs}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}

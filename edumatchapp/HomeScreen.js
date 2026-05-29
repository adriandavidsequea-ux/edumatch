// Importamos los componentes nativos de React Native que vamos a usar:
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Image se importa por separado — sirve para mostrar imágenes locales o de internet
import { Image } from 'react-native';

// useFonts es un hook de Expo que nos permite cargar fuentes personalizadas
import { useFonts } from 'expo-font';

// "navigation" es una prop que React Navigation inyecta automáticamente
// en cada pantalla registrada en el Stack — nos permite movernos entre pantallas
export default function HomeScreen({ navigation }) {
  // Cargamos la fuente Bangers desde la carpeta assets
  // fontsLoaded es true cuando la fuente ya está lista para usarse
  const [fontsLoaded] = useFonts({
    Bangers: require('./assets/font/Bangers-Regular.ttf'),
  });

  // Mientras la fuente carga, no mostramos nada (null = pantalla vacía)
  // Esto evita que el texto aparezca con la fuente incorrecta por un momento
  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>

      <View style={styles.topSection}>
        <Image
          style={styles.LogoImg}
          source={require('./assets/img/EduLogo.png')}
        />

        <Text style={styles.title}>
          EDU
          <Text style={{ color: '#FFD34B' }}>MATCH</Text>
        </Text>
      </View>

      <Image
        style={styles.centerImg}
        source={require('./assets/img/EduMatchFront.png')}
      />


      <TouchableOpacity
        style={styles.createButton}
        onPress={() => navigation.navigate('RegisterRole')}>
        <Text style={styles.buttonTextDark}>CREAR CUENTA</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => navigation.navigate('Login')}>
        <Text style={styles.buttonText}>INICIAR SESIÓN</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E4DB7',
    alignItems: 'center', // centra los hijos horizontalmente
    padding: 20,
    flexDirection: 'column', // los hijos se apilan de arriba hacia abajo
    justifyContent: 'space-between', // distribuye el espacio entre los elementos verticalmente
    overflow: 'hidden',
    width: '100%',
    height: '100%',
  },

  topSection: {
    alignItems: 'center', // centra el logo y el título entre sí
  },

  LogoImg: {
    width: 280,
    height: 280,
    resizeMode: 'contain', // escala la imagen sin recortarla ni distorsionarla
    marginBottom: 8,
  },

  title: {
    fontFamily: 'Bangers', // fuente personalizada que cargamos arriba
    fontSize: 84,
    color: 'black',
    marginBottom: 'auto',
  },

  centerImg: {
    width: '80%',
    height: undefined, // obligatorio cuando se usa aspectRatio asi calcula la altura solo
    aspectRatio: 1, // 1 = imagen cuadrada (ancho = alto)
    resizeMode: 'contain',
    marginBottom: 'auto',
  },

  createButton: {
    backgroundColor: '#FFD43B',
    width: '90%',
    padding: 15,
    borderRadius: 12, // esquinas redondeadas
    marginBottom: 20,
  },

  loginButton: {
    backgroundColor: '#111',
    width: '90%',
    padding: 15,
    borderRadius: 12,
    marginBottom: 50, // espacio extra abajo para no pegar con el borde del cel
  },

  buttonText: {
    color: 'yellow',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  buttonTextDark: {
    color: 'blue',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

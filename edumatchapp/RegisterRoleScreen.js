import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'react-native';

// Hook para cargar fuentes personalizadas
import { useFonts } from 'expo-font';

// useApp nos da acceso al almacén global — aquí lo usamos para guardar el rol que el usuario elije
import { useApp } from './appContext';

export default function RegisterRoleScreen({ navigation }) {

  // Extraemos setRole del contexto global para poder guardar el rol que elija el usuario
  const { setRole } = useApp();

  // Esta función se ejecuta cuando el usuario toca una de las tarjetas de rol
  // Guarda el rol en el contexto global y navega a la siguiente pantalla
  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole); // guarda 'Tutor' o 'Estudiante' globalmente
    navigation.navigate('BasicInfo'); // navega a la pantalla de información básica
  };

  // Cargamos la fuente Bangers 
  const [fontsLoaded] = useFonts({
    Bangers: require('./assets/font/Bangers-Regular.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* Sección superior con logo y título — igual que en HomeScreen */}
      <View style={styles.topSection}>
        <Image
          style={styles.LogoImg}
          source={require('./assets/img/EduLogo.png')}
        />
        <Text style={styles.title}>
          EDU<Text style={{ color: '#FFD34B' }}>MATCH</Text>
        </Text>
      </View>

      <Text style={styles.subtitle}>Crea Tu Cuenta</Text>
      <Text style={styles.subtitle}>
        Únete a una comunidad y conecta para aprender y enseñar
      </Text>
      <Text style={styles.choose}>¿Qué rol vas a elegir?</Text>

      {/* Tarjeta de Tutor — al presionar llama handleRoleSelect con 'Tutor' */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => handleRoleSelect('Tutor')}>
        <Text style={styles.cardTitle}>Soy Tutor</Text>
        <Text style={styles.cardText}>Enseña lo que sabes</Text>
      </TouchableOpacity>

      {/* Tarjeta de Estudiante — igual que la de Tutor pero con 'Estudiante' */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => handleRoleSelect('Estudiante')}>
        <Text style={styles.cardTitle}>Soy Estudiante</Text>
        <Text style={styles.cardText}>Encuentra apoyo académico</Text>
      </TouchableOpacity>

      {/* Texto clickeable para ir al login si ya tiene cuenta*/}
      <Text
        style={styles.signtext}
        onPress={() => navigation.navigate('Login')}>
        ¿Ya tienes cuenta?
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // ocupa toda la pantalla
    backgroundColor: '#1E4DB7',
    justifyContent: 'center', // centra el contenido verticalmente
    padding: 20,
  },

  topSection: {
    alignItems: 'center', // centra logo y título horizontalmente entre sí
  },

  LogoImg: {
    width: 160,
    height: 160,
    resizeMode: 'contain',
  },

  title: {
    fontFamily: 'Bangers',
    fontSize: 50,
    color: 'black',
    marginBottom: 'auto',
  },

  subtitle: {
    color: 'white',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 20,
  },

  choose: {
    color: 'white',
    fontSize: 25,
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 20, // esquinas muy redondeadas para un look de tarjeta
    marginBottom: 25,
  },

  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  cardText: {
    marginTop: 10,
    color: '#666', // gris suave para el texto secundario
  },

  signtext: {
    color: 'yellow',
    textAlign: 'center',
  },
});

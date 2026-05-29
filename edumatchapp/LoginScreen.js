import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';

import { useState } from 'react';
import { useApp } from './appContext';

// Base de datos simulada en formato JSON
import db from './db.json';

export default function LoginScreen({ navigation }) {

  // Estados locales para almacenar las credenciales ingresadas
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');

  // Funciones del contexto global
  // setRole guarda el rol del usuario autenticado
  // setFormData almacena toda la información del usuario
  const { setRole, setFormData } = useApp();

  // Función encargada de validar el inicio de sesión
  const handleLogin = () => {

    // Busca un usuario cuyo correo y contraseña coincidan
    // con los datos ingresados en el formulario
    const usuario = db.usuarios.find(
      (u) => u.correo === correo && u.password === password
    );

    // Si no encuentra coincidencias, muestra una alerta
    if (!usuario) {

      Alert.alert(
        'Error',
        'Correo o contraseña incorrectos.'
      );

      return;
    }

    // Guarda el rol del usuario en el contexto global
    setRole(usuario.role);

    // Guarda toda la información del usuario autenticado
    setFormData(usuario);

    // Navega a la pantalla principal de la aplicación
    navigation.navigate('Main');
  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Iniciar sesión
      </Text>

      {/* Campo para ingresar el correo institucional */}
      <TextInput
        placeholder="Correo institucional"
        placeholderTextColor="#999"
        style={styles.input}
        value={correo}
        onChangeText={setCorreo}

        // Muestra un teclado optimizado para correos
        keyboardType="email-address"

        // Evita mayúsculas automáticas
        autoCapitalize="none"
      />

      {/* Campo para ingresar la contraseña */}
      <TextInput
        placeholder="Contraseña"
        placeholderTextColor="#999"

        // Oculta el texto ingresado
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      {/* Botón para iniciar sesión */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}>

        <Text style={styles.buttonText}>
          INICIAR SESIÓN
        </Text>

      </TouchableOpacity>

      {/* Texto clickeable para navegar al registro */}
      <Text
        style={styles.signtext}
        onPress={() => navigation.navigate('RegisterRole')}>

        <Text style={styles.signtext}>
          ¿No tienes cuenta?
        </Text>

      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1, // ocupa toda la pantalla
    backgroundColor: '#E5E5E5',

    // Centra verticalmente el contenido
    justifyContent: 'center',

    padding: 20,
  },

  title: {
    color: 'black',
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: 'center',
  },

  // Estilo reutilizable para los campos de texto
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },

  // Botón principal de inicio de sesión
  button: {
    backgroundColor: '#1E4DB7',
    padding: 15,
    borderRadius: 12,
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  // Texto inferior para navegar al registro
  signtext: {
    marginTop: 20,
    color: '#1E4DB7',
  },
});

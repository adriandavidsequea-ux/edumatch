import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { useState } from 'react';
import { useApp } from './appContext';

export default function AcademicInfoScreen({ navigation }) {

  // Estados locales para almacenar la información académica
  const [programa, setPrograma] = useState('');
  const [semestre, setSemestre] = useState('');
  const [bio, setBio] = useState('');

  // role contiene el rol seleccionado anteriormente
  // formData contiene los datos básicos guardados en la pantalla previa
  // setFormData permite actualizar el contexto global si es necesario
  const { role, formData, setFormData } = useApp();

  // Esta función se ejecuta al intentar finalizar el registro
  const handleRegister = () => {

    // Convierte el semestre ingresado de texto a número
    const semestreNum = parseInt(semestre);

    // Validación:
    // Solo estudiantes de 7° semestre en adelante
    // pueden registrarse como tutores
    if (role === 'Tutor' && semestreNum < 7) {

      Alert.alert(
        'No puedes ser tutor',
        'Solo estudiantes de 7° semestre en adelante pueden ser tutores.',
        [
          {
            text: 'Cambiar rol',

            // Redirige al usuario para escoger otro rol
            onPress: () => navigation.navigate('RegisterRole'),
          },

          { text: 'OK' },
        ]
      );

      // Detiene el flujo de registro
      return;
    }

    // Construcción del objeto final del usuario
    // Aquí se mezclan los datos básicos y académicos
    const nuevoUsuario = {

      // Genera un ID automático basado en la cantidad
      // de usuarios registrados actualmente
      id: String(db.usuarios.length + 1).padStart(3, '0'),

      ...formData,

      role,
      programa,

      // Se guarda como número y no como string
      semestre: semestreNum,

      bio,
    };

    // Objeto completo listo para enviarse a una API
    // o almacenarse en una base de datos
    const fullData = {

      // Datos obtenidos desde BasicInfoScreen
      ...formData,

      // Rol seleccionado previamente
      role,
      programa,
      semestre,
      bio,

    };

    Alert.alert('¡Registro Exitoso!', `Tus datos ya fueron guardados correctamente`);
    navigation.navigate('Login');

    // Aquí posteriormente podría hacerse un fetch
    // para enviar la información al backend/API
  };

  // Permite regresar a la pantalla de selección de rol
  const handleChangeRole = () => {
    navigation.navigate('RegisterRole');
  };

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>
        Información académica
      </Text>

      {/* Campo para ingresar el programa académico */}
      <TextInput
        placeholder="Programa académico"
        style={styles.input}
        value={programa}
        onChangeText={setPrograma}
      />

      {/* Campo para ingresar el semestre */}
      <TextInput
        placeholder="Semestre"
        style={styles.input}
        value={semestre}
        onChangeText={setSemestre}
      />

      {/* Tarjeta que muestra el rol seleccionado */}
      <View style={styles.roleCard}>

        <View>

          <Text style={styles.roleLabel}>
            Rol seleccionado
          </Text>

          {/* Renderizado condicional según el rol elegido */}
          <Text style={styles.roleValue}>
            {role === 'Tutor' ? 'Tutor' :  'Estudiante'}
          </Text>

        </View>

        {/* Botón para cambiar el rol */}
        <TouchableOpacity
          style={styles.changeButton}
          onPress={handleChangeRole}>

          <Text style={styles.changeButtonText}>
            Cambiar
          </Text>

        </TouchableOpacity>

      </View>

      {/* Campo de texto multilinea para descripción personal */}
      <TextInput
        placeholder="Cuéntanos sobre ti"
        // Permite escribir múltiples líneas
        multiline

        style={[styles.input, { height: 90 }]}
        value={bio}
        onChangeText={setBio}
      />

      {/* Botón para finalizar el registro */}
      <TouchableOpacity
        style={styles.button}

        // Ejecuta las validaciones y prepara los datos
        onPress={handleRegister}>

        <Text style={styles.buttonText}>
          Registrarme
        </Text>

      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1, // ocupa toda la pantalla
    backgroundColor: '#E5E5E5',
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 30,
  },

  // Estilo reutilizable para los campos de texto
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,

    // Hace que el texto en multiline comience arriba
    textAlignVertical: 'top',
  },

  // Botón principal para completar el registro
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

  // Tarjeta que muestra el rol actual del usuario
  roleCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // Texto pequeño descriptivo del rol
  roleLabel: {
    fontSize: 12,
    color: '#888',
    marginBottom: 4,
  },

  // Texto principal del rol seleccionado
  roleValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E4DB7',
  },

  // Botón secundario para cambiar de rol
  changeButton: {
    backgroundColor: '#E5E5E5',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },

  changeButtonText: {
    color: '#1E4DB7',
    fontWeight: '600',
    fontSize: 13,
  },
});

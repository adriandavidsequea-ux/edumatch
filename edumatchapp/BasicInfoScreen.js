import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity
} from 'react-native';

// Hook para manejar estados locales dentro de la pantalla
import { useState } from 'react';

// Contexto global de la aplicación
// Aquí se usa para obtener el rol seleccionado anteriormente
// y guardar la información del formulario
import {useApp} from './appContext'

// Opciones disponibles para seleccionar el género
// Cada opción tiene un valor interno y una etiqueta visible
const GENDER_OPTIONS = [
  { value: 'male', label: 'Masculino' },
  { value: 'female', label: 'Femenino' },
  { value: 'non-binary', label: 'No binario' },
  { value: 'prefer-not', label: 'Prefiero no decirlo' },
];

 export default function BasicInfoScreen({ navigation}) {


// Estados locales para almacenar la información ingresada
// por el usuario en cada campo del formulario
const [nombre, setNombre] = useState('');
const [apellidos, setApellidos] = useState('');
const [correo, setCorreo] = useState('');
const [password, setPassword] = useState('');
const [confirmPassword, setConfirmPassword] = useState('');
const [gender, setGender] = useState(null);

// role contiene el rol seleccionado anteriormente (Tutor o Estudiante)
// setFormData permite guardar esta información en el contexto global
const { role, setFormData } = useApp();

// Esta función se ejecuta al presionar el botón "Siguiente"
// Guarda los datos básicos del formulario en el contexto global
// y navega a la pantalla de información académica
const handleNext = () => {

const basicData = {
    nombre,
    apellidos,
    correo,
    password,
    gender,
  };

  setFormData(basicData);

  // Navega a la siguiente pantalla del registro
  navigation.navigate('AcademicInfo');
};

   return (

    // ScrollView permite que el usuario pueda desplazarse
    // verticalmente en caso de que el contenido no quepa
    // completamente en la pantalla
    <ScrollView style={styles.container}>

      <Text style={styles.title}>
        Información básica
      </Text>

      {/* Campo para ingresar el nombre */}
      <TextInput
        placeholder="Nombre"
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
      />

      {/* Campo para ingresar los apellidos */}
      <TextInput
        placeholder="Apellidos"
        style={styles.input}
        value={apellidos}
        onChangeText={setApellidos}
      />

      {/* Campo para el correo institucional */}
      <TextInput
        placeholder="Correo institucional"
        style={styles.input}
        value={correo}
        onChangeText={setCorreo}

        // Muestra un teclado optimizado para correos electrónicos
        keyboardType="email-address"

        // Evita que el teclado convierta letras en mayúsculas automáticamente
        autoCapitalize="none"
      />

      {/* Campo para crear la contraseña */}
      <TextInput
        placeholder="Contraseña"

        // Oculta el texto ingresado para mayor seguridad
        secureTextEntry

        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      {/* Campo para confirmar la contraseña */}
      <TextInput
        placeholder="Confirmar contraseña"
        secureTextEntry
        style={styles.input}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      {/* Sección de selección de género */}
      <Text style={styles.label}>Género</Text>

      <View style={styles.genderContainer}>

        {/* Se recorren las opciones del arreglo GENDER_OPTIONS
            para generar dinámicamente cada botón */}
        {GENDER_OPTIONS.map((opt) => (

          <TouchableOpacity
            key={opt.value}

            // Si la opción actual coincide con el género seleccionado,
            // se aplica también el estilo de botón seleccionado
            style={[
              styles.genderButton,
              gender === opt.value && styles.genderButtonSelected
            ]}

            // Guarda el género seleccionado en el estado
            onPress={() => setGender(opt.value)}>

            <Text
              style={[
                styles.genderText,
                gender === opt.value && styles.genderTextSelected
              ]}>

              {opt.label}

            </Text>

          </TouchableOpacity>

        ))}

      </View>

      {/* Botón para continuar al siguiente paso del registro */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleNext}>

        <Text style={styles.buttonText}>
          Siguiente
        </Text>

      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1, // ocupa toda la pantalla
    backgroundColor: '#E5E5E5',
    padding: 20
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 30
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
    marginBottom: 10,
  },

  // Contenedor de los botones de género
  // flexWrap permite que bajen a otra línea si no caben
  genderContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },

  // Estilo base para cada opción de género
  genderButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#d1d5db',
    backgroundColor: 'white',
  },

  // Estilo aplicado únicamente a la opción seleccionada
  genderButtonSelected: {
    backgroundColor: '#1E4DB7',
    borderColor: '#1E4DB7',
  },

  // Texto normal de las opciones de género
  genderText: {
    color: '#444',
    fontWeight: '500',
  },

  // Texto de la opción seleccionada
  genderTextSelected: {
    color: 'white',
    fontWeight: '700',
  },

  // Estilo reutilizable para los campos de texto
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20
  },

  // Botón principal de navegación
  button: {
    backgroundColor: '#1E4DB7',
    padding: 15,
    borderRadius: 12,
    marginTop: 10
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold'
  }

});

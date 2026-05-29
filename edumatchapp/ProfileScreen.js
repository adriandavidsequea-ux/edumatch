import { ScrollView, StyleSheet, Text, View } from 'react-native';

// Contexto global de la aplicación
// Se usa para obtener la información del usuario autenticado
import { useApp } from './appContext';

export default function ProfileScreen() {

  // formData contiene toda la información registrada del usuario
  // role guarda el rol seleccionado (Tutor o Estudiante)
  const { formData, role } = useApp();

  return (

    <View style={styles.container}>

      {/* Encabezado superior */}
      <View style={styles.header}>

        <Text style={styles.headerTitle}>
          EDUMATCH
        </Text>

      </View>

      {/* ScrollView permite desplazarse si el contenido es muy largo */}
      <ScrollView contentContainerStyle={styles.scrollContent}>

        <Text style={styles.title}>
          Mi perfil
        </Text>

        {/* Avatar del usuario */}
        <View style={styles.avatarWrapper}>

          <View style={styles.avatar}>

            {/* Avatar temporal representado con emoji */}
            <Text style={styles.avatarText}>
              👤
            </Text>

          </View>

        </View>

        {/* Nombre completo del usuario */}
        <Text style={styles.nombre}>
          {formData?.nombre} {formData?.apellidos}
        </Text>

        {/* Programa académico y semestre */}
        <Text style={styles.sub}>
          {formData?.programa}
        </Text>

        <Text style={styles.sub}>
          Semestre {formData?.semestre}
        </Text>

        {/* Badge visual que muestra el rol actual */}
        <View style={styles.rolBadge}>

          <Text style={styles.rolText}>

            {/* Renderizado condicional según el rol */}
            {role === 'Tutor'
              ? '🎓 Soy Tutor'
              : '📚 Soy Estudiante'}

          </Text>

        </View>

        {/* Estadísticas del perfil */}
        <View style={styles.statsRow}>

          {/* Tutorías realizadas */}
          <View style={styles.stat}>

            <Text style={styles.statNum}>
              12
            </Text>

            <Text style={styles.statLabel}>
              Tutorías
            </Text>

          </View>

          {/* Línea divisora */}
          <View style={styles.statDivider} />

          {/* Calificación */}
          <View style={styles.stat}>

            <Text style={styles.statNum}>
              3.5
            </Text>

            <Text style={styles.statLabel}>
              Calificación
            </Text>

          </View>

          <View style={styles.statDivider} />

          {/* Cantidad de estudiantes */}
          <View style={styles.stat}>

            <Text style={styles.statNum}>
              5
            </Text>

            <Text style={styles.statLabel}>
              Estudiantes
            </Text>

          </View>

        </View>

        {/* Sección de biografía */}
        <Text style={styles.sectionTitle}>
          Sobre mí
        </Text>

        <Text style={styles.bio}>
          {formData?.bio}
        </Text>

        {/* Materias o áreas dominadas */}
        <Text style={styles.sectionTitle}>
          Materias que domino
        </Text>

        <View style={styles.materiasRow}>

          {/* Etiqueta visual de materia */}
          <View style={styles.materiaTag}>

            <Text style={styles.materiaText}>
              {formData?.programa}
            </Text>

          </View>

        </View>

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  // Encabezado superior de la pantalla
  header: {
    backgroundColor: 'white',
    padding: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E4DB7',
  },

  // Contenedor interno del ScrollView
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  // Contenedor del avatar
  avatarWrapper: {
    marginBottom: 16,
  },

  // Avatar circular del usuario
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E5E5E5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#bbb',
  },

  avatarText: {
    fontSize: 50,
  },

  // Nombre principal del usuario
  nombre: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },

  // Información secundaria como programa y semestre
  sub: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },

  // Badge visual para mostrar el rol
  rolBadge: {
    backgroundColor: '#FFD43B',
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginTop: 12,
    marginBottom: 20,
  },

  rolText: {
    fontWeight: 'bold',
    color: '#333',
  },

  // Contenedor horizontal de estadísticas
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#eee',
    paddingVertical: 16,
    width: '100%',
    justifyContent: 'space-around',
  },

  // Cada bloque individual de estadística
  stat: {
    alignItems: 'center',
  },

  statNum: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  statLabel: {
    fontSize: 12,
    color: '#888',
  },

  // Línea divisora entre estadísticas
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#ddd',
  },

  // Títulos de sección
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    marginBottom: 8,
    marginTop: 4,
  },

  // Texto descriptivo de la biografía
  bio: {
    fontSize: 14,
    color: '#555',
    alignSelf: 'flex-start',
    lineHeight: 20,
    marginBottom: 16,
  },

  // Contenedor de etiquetas de materias
  materiasRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    alignSelf: 'flex-start',
  },

  // Etiqueta individual de materia
  materiaTag: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },

  materiaText: {
    fontSize: 13,
    color: '#333',
  },
});

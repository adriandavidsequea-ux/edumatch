import { ScrollView, StyleSheet, Text, View } from 'react-native';

// Datos simulados de clases/tutorías agendadas
// Cada objeto representa una tutoría con su información básica
const CLASES = [
  {
    id: '1',
    materia: 'Comunicación escrita',
    tutor: 'Laura Dayana Buitrago Fuquene',
    fecha: 'Lun 27 de mayo - 7:00 PM',
    modalidad: 'Virtual',
    estado: 'Confirmada',
  },
  {
    id: '2',
    materia: 'Cálculo diferencial',
    tutor: 'Angel David Díaz Alvarado',
    fecha: 'Lun 27 de mayo - 7:00 PM',
    modalidad: 'Virtual',
    estado: 'Pendiente',
  },
  {
    id: '3',
    materia: 'Álgebra lineal',
    tutor: 'Andrés Yesid Rojas Baquero',
    fecha: 'Lun 27 de mayo - 7:00 PM',
    modalidad: 'Presencial',
    estado: 'Confirmada',
  },
  {
    id: '4',
    materia: 'Cálculo diferencial',
    tutor: 'Angel David Díaz Alvarado',
    fecha: 'Lun 27 de mayo - 7:00 PM',
    modalidad: 'Virtual',
    estado: 'Pendiente',
  },
];

export default function ClassesScreen() {

  return (

    <View style={styles.container}>

      {/* Encabezado superior */}
      <View style={styles.header}>

        <Text style={styles.headerTitle}>
          EDUMATCH
        </Text>

      </View>

      {/* ScrollView para permitir desplazamiento vertical */}
      <ScrollView contentContainerStyle={styles.scrollContent}>

        <Text style={styles.title}>
          Mis clases
        </Text>

        {/* Recorre todas las clases registradas */}
        {CLASES.map((clase, index) => (

          <View key={clase.id}>

            {/* Línea divisora entre clases
                No se muestra antes de la primera */}
            {index !== 0 && (
              <View style={styles.divider} />
            )}

            {/* Contenedor principal de cada clase */}
            <View style={styles.claseRow}>

              {/* Avatar temporal */}
              <View style={styles.avatar}>

                <Text style={styles.avatarText}>
                  👤
                </Text>

              </View>

              {/* Información de la tutoría */}
              <View style={styles.info}>

                {/* Nombre de la materia */}
                <Text style={styles.materia}>
                  {clase.materia}
                </Text>

                {/* Nombre del tutor */}
                <Text style={styles.tutor}>
                  con {clase.tutor}
                </Text>

                {/* Fecha y hora */}
                <Text style={styles.detalle}>
                  📅 {clase.fecha}
                </Text>

                {/* Modalidad de la tutoría
                    Cambia el ícono según sea virtual o presencial */}
                <Text style={styles.detalle}>

                  {clase.modalidad === 'Virtual'
                    ? '📹'
                    : '📍'}{' '}

                  {clase.modalidad}

                </Text>

                {/* Badge que muestra el estado de la tutoría */}
                <View style={styles.badgeRow}>

                  <View
                    style={[
                      styles.badge,

                      // Cambia dinámicamente el color del badge
                      // dependiendo del estado de la clase
                      {
                        backgroundColor:
                          clase.estado === 'Confirmada'
                            ? '#4CAF50'
                            : '#FFB74D',
                      },
                    ]}>

                    <Text style={styles.badgeText}>
                      {clase.estado}
                    </Text>

                  </View>

                </View>

              </View>

            </View>

          </View>
        ))}

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#E5E5E5',
  },

  // Encabezado superior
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
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  // Línea divisora punteada entre tutorías
  divider: {
    borderBottomWidth: 1.5,
    borderBottomColor: '#aaa',
    borderStyle: 'dashed',
    marginVertical: 16,
  },

  // Contenedor horizontal de cada clase
  claseRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },

  // Avatar circular temporal
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#bbb',
  },

  avatarText: {
    fontSize: 26,
  },

  // Contenedor de información textual
  info: {
    flex: 1,
  },

  // Nombre principal de la materia
  materia: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },

  // Nombre del tutor
  tutor: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },

  // Información secundaria de fecha/modalidad
  detalle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },

  // Contenedor del badge de estado
  badgeRow: {
    alignItems: 'flex-end',
    marginTop: 8,
  },

  // Badge visual del estado
  badge: {
    paddingVertical: 4,
    paddingHorizontal: 14,
    borderRadius: 20,
  },

  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
import { StyleSheet, Text, View, Alert } from 'react-native';

// Librería para crear el sistema de tarjetas deslizables tipo Tinder
import Swiper from 'react-native-deck-swiper';

// Base de datos simulada
import db from './db.json';

// Filtra únicamente los usuarios cuyo rol sea Tutor
// Esto crea el arreglo de tutores que se mostrará en las tarjetas
const TUTORES = db.usuarios.filter((u) => u.role === 'Tutor');

export default function SearchScreen() {

  // Se ejecuta cuando el usuario desliza una tarjeta hacia la derecha
  // Simula guardar o dar "me gusta" a un tutor
  const onSwipedRight = (cardIndex) => {

    // Obtiene el tutor correspondiente según el índice de la tarjeta
    const tutor = TUTORES[cardIndex];

    Alert.alert(
      '¡Me gusta!',
      `Guardaste a ${tutor.nombre} ${tutor.apellidos}`
    );
  };

  // Se ejecuta cuando el usuario desliza una tarjeta hacia la izquierda
  // En este caso simplemente ignora/pasa el tutor
  const onSwipedLeft = (cardIndex) => {

    console.log(
      'Pasaste:',
      TUTORES[cardIndex].nombre
    );
  };

  // Se ejecuta cuando ya no quedan más tarjetas por mostrar
  const onSwipedAll = () => {

    Alert.alert(
      'Sin más tutores',
      'Ya viste todos los tutores disponibles.'
    );
  };

  return (

    <View style={styles.container}>

      {/* Encabezado superior de la pantalla */}
      <View style={styles.header}>

        <Text style={styles.headerTitle}>
          EDUMATCH
        </Text>

      </View>

      <Text style={styles.title}>
        Encuentra tu tutor
      </Text>

      {/* Componente principal de tarjetas deslizables */}
      <Swiper

        // Lista de tutores que se renderizarán como cartas
        cards={TUTORES}

        // Función que define cómo se verá cada tarjeta
        renderCard={(tutor) => {

          // Previene errores si no existe tutor
          if (!tutor) return null;

          return (

            <View style={styles.card}>

              {/* Avatar temporal del tutor */}
              <View style={styles.avatar}>

                <Text style={styles.avatarText}>
                  👤
                </Text>

              </View>

              {/* Nombre completo del tutor */}
              <Text style={styles.nombre}>
                {tutor.nombre} {tutor.apellidos}
              </Text>

              {/* Badge que muestra el semestre */}
              <View style={styles.semesterBadge}>

                <Text style={styles.semesterText}>
                  Semestre {tutor.semestre}
                </Text>

              </View>

              {/* Programa académico */}
              <Text style={styles.programa}>
                {tutor.programa}
              </Text>

              {/* Línea divisora visual */}
              <View style={styles.divider} />

              {/* Información personal del tutor */}
              <Text style={styles.bioLabel}>
                Sobre mí
              </Text>

              <Text style={styles.bio}>
                {tutor.bio}
              </Text>

            </View>
          );
        }}

        // Eventos de deslizamiento
        onSwipedRight={onSwipedRight}
        onSwipedLeft={onSwipedLeft}
        onSwipedAll={onSwipedAll}

        // Tarjeta inicial
        cardIndex={0}

        // Fondo transparente para que se vea el color del container
        backgroundColor="transparent"

        // Cantidad de tarjetas visibles en pila
        stackSize={3}

        // Separación visual entre tarjetas
        stackSeparation={12}

        // Anima la opacidad al deslizar
        animateCardOpacity

        // Etiquetas visuales que aparecen al deslizar
        overlayLabels={{

          // Etiqueta al deslizar a la izquierda
          left: {
            title: 'PASAR',

            style: {

              label: {
                color: 'red',
                fontSize: 28,
                fontWeight: 'bold',
                borderWidth: 3,
                borderColor: 'red',
                padding: 8,
                borderRadius: 8,
              },

              wrapper: {
                flexDirection: 'column',
                alignItems: 'flex-end',
                justifyContent: 'flex-start',
                marginTop: 30,
                marginLeft: -30,
              },
            },
          },

          // Etiqueta al deslizar a la derecha
          right: {
            title: '¡ME GUSTA!',

            style: {

              label: {
                color: 'green',
                fontSize: 28,
                fontWeight: 'bold',
                borderWidth: 3,
                borderColor: 'green',
                padding: 8,
                borderRadius: 8,
              },

              wrapper: {
                flexDirection: 'column',
                alignItems: 'flex-start',
                justifyContent: 'flex-start',
                marginTop: 30,
                marginLeft: 30,
              },
            },
          },
        }}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#E5E5E5',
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

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 10,
  },

  // Tarjeta principal del tutor
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',

    // Sombra para efecto de elevación
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,

    height: 420,
  },

  // Contenedor circular del avatar
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#E5E5E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  avatarText: {
    fontSize: 40,
  },

  // Nombre principal del tutor
  nombre: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },

  // Badge visual para el semestre
  semesterBadge: {
    backgroundColor: '#1E4DB7',
    paddingVertical: 4,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginBottom: 8,
  },

  semesterText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 13,
  },

  // Texto del programa académico
  programa: {
    fontSize: 14,
    color: '#888',
    marginBottom: 16,
  },

  // Línea divisora
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#eee',
    marginBottom: 16,
  },

  // Etiqueta de sección "Sobre mí"
  bioLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
    alignSelf: 'flex-start',
    marginBottom: 6,
  },

  // Descripción personal del tutor
  bio: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});


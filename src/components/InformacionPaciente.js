import { Text, View, Modal, StyleSheet, Pressable } from 'react-native'
import { SafeAreaView } from "react-native-safe-area-context"

export const InformacionPaciente = ({ modalVistaPaciente, setModalVistaPaciente, pacienteInfo, setPacienteInfo }) => {

    const formatearFecha = (fecha) => {
      const fechaFormateada = new Date(fecha)
      const opciones = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }
      return fechaFormateada.toLocaleDateString('es-ES', opciones)
    }

    const handleCerrarModal = () => {
        setModalVistaPaciente(false)
        setPacienteInfo({})
    }

  return (
    <Modal
      animationType="slide"
      visible={ modalVistaPaciente }
    >
      <SafeAreaView style={ styles.contenedor }>

        <Text style={styles.titulo}>Informacion del {''}
            <Text style={styles.tituloBold}>Paciente</Text>
        </Text>

        <View style={ styles.contenido }>
            <Text style={ styles.label }>Paciente:</Text>
            <Text style={ styles.texto }>{ pacienteInfo.nombre }</Text>
            <Text style={ styles.label }>Propietario:</Text>
            <Text style={ styles.texto }>{ pacienteInfo.propietario }</Text>
            <Text style={ styles.label }>Fecha:</Text>
            <Text style={ styles.texto }>{ formatearFecha(pacienteInfo.fecha) }</Text>
            <Text style={ styles.label }>Sintomas:</Text>
            <Text style={ styles.texto }>{ pacienteInfo.sintomas }</Text>
            <Text style={ styles.label }>Correo:</Text>
            <Text style={ styles.texto }>{ pacienteInfo.correo }</Text>
        </View>

        <Pressable style={ styles.boton } onPress={ handleCerrarModal }>
            <Text style={ styles.textoBoton }>Cerrar</Text>
        </Pressable>
      </SafeAreaView>
    </Modal>
  )
}

const styles = StyleSheet.create({
    contenedor: {
        backgroundColor: '#f59e0b',
        flex: 1
    },
    contenido: {
        marginTop: 30,
        backgroundColor: '#fff',
        padding: 30,
        borderRadius: 10,
        marginHorizontal: 30,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5
    },
    titulo: {
        marginTop: 10,
        textAlign: "center",
        fontSize: 30,
        fontWeight: "600",
        color: "#fff"
    },
    tituloBold: {
        fontWeight: "bold",
        color: "#6D28D9"
    },
    label: {
        color: '#374151',
        textTransform: 'uppercase',
        fontWeight: '700',
        marginBottom: 10
    },
    texto: {
        fontSize: 16,
        color: '#4B5563',
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 10
    },
    fecha: {
        fontSize: 16,
        color: '#374151',
        fontWeight: '400',
        marginBottom: 10
    },
    boton: {
        marginTop: 30,
        backgroundColor: '#6D28D9',
        padding: 15,
        borderRadius: 5,
        marginHorizontal: 30,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5
    },
    textoBoton: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
        textAlign: 'center',
        textTransform: 'uppercase'
    }
})
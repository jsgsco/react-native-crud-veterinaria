import { SafeAreaView } from "react-native-safe-area-context"
import { useState } from "react"
import { Text, StyleSheet, Button, Pressable, Modal, FlatList, Alert } from 'react-native'
import { Formulario } from './src/components/Formulario'
import { Paciente } from './src/components/Paciente'
import { InformacionPaciente } from './src/components/InformacionPaciente'

export default function App() {

  const [ modalVisible, setModalVisible ] = useState(false)
  const [ modalVistaPaciente, setModalVistaPaciente ] = useState(false)
  const [ pacientes, setPacientes ] = useState([])
  const [ paciente, setPaciente ] = useState({})
  const [ pacienteInfo, setPacienteInfo ] = useState({})

  const nuevaCitaHandler = () => {
    setModalVisible(true)
  }

  const handleEliminarPaciente = (id) => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Estás seguro de eliminar este paciente?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', style: 'destructive', onPress: () => setPacientes(pacientes.filter(paciente => paciente.id !== id)) }
      ]
    )
  }

  const handleEditarPaciente = (item) => {
    setModalVisible(true)
    setPaciente(item)
  }

  const handleVerInfoPaciente = (item) => {
    setModalVistaPaciente(true)
    setPacienteInfo(item)
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Administrador de Citas {''}
        <Text style={styles.tituloBold}>Veterinaria</Text>
      </Text>

      <Pressable onPress={ nuevaCitaHandler } style={styles.btnNuevaCita}>
        <Text style={styles.btnTextoNuevaCita}>Nueva Cita</Text>
      </Pressable>

      { pacientes.length === 0 ? (
        <Text style={ styles.textoNoPacientes }>No hay pacientes aun</Text>
      ) : <FlatList
          style={ styles.listaPacientes }
          data={ pacientes }
          keyExtractor={ item => item.id }
          renderItem={ ({ item }) => (
            <Paciente 
              item={item} 
              handleEliminar={ handleEliminarPaciente } 
              handleEditar={ handleEditarPaciente }
              handleVerInfo={ handleVerInfoPaciente }
            />
          ) }
        /> }

      <Formulario 
        modalVisible={ modalVisible } 
        setModalVisible={ setModalVisible } 
        setPacientes={ setPacientes }
        pacientes={ pacientes }
        paciente={ paciente }
        setPaciente={ setPaciente }
      />

      <InformacionPaciente 
        modalVistaPaciente={ modalVistaPaciente }
        setModalVistaPaciente={ setModalVistaPaciente }
        pacienteInfo={ pacienteInfo }
        setPacienteInfo={ setPacienteInfo }
      />
      
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F3F4F6",
    flex: 1
  },
  titulo: {
    textAlign: "center",
    fontSize: 30,
    fontWeight: "600",
    color: "#374151"
  },
  tituloBold: {
    fontWeight: "bold",
    color: "#6D28D9"
  },
  btnNuevaCita: {
    backgroundColor: "#6D28D9",
    padding: 10,
    borderRadius: 10,
    marginTop: 20,
    marginHorizontal: 20
  },
  btnTextoNuevaCita: {
    textAlign: "center",
    color: "#fff",
    fontSize: 20,
    fontWeight: "900",
    textTransform: "uppercase"
  },
  textoNoPacientes: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "600",
    color: "#374151",
    marginTop: 20
  },
  listaPacientes: {
    marginHorizontal: 30,
    marginTop: 50
  }
})
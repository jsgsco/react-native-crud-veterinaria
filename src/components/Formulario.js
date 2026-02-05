import { useState, useEffect } from 'react'
import { Text, StyleSheet, Modal, TextInput, View, ScrollView, Alert } from 'react-native'
import { SafeAreaView } from "react-native-safe-area-context"
import DatePicker from 'react-native-date-picker'
import { Pressable } from 'react-native'

export const Formulario = ({ modalVisible, setModalVisible, setPacientes, pacientes, paciente: pacienteObj, setPaciente: setPacienteObj }) => {

    const [ editando, setEditando ] = useState(false)

    const initPaciente = {
        nombre: '',
        propietario: '',
        correo: '',
        telefono: '',
        sintomas: '',
        fecha: new Date()
    }
    const [ paciente, setPaciente ] = useState(initPaciente)

    const { nombre, propietario, correo, telefono, sintomas, fecha } = paciente 

    useEffect(() => {
        if( Object.keys(pacienteObj).length > 0 ) {
            setEditando(true)
            setPaciente(pacienteObj)
        }
    }, [pacienteObj])

    const pressHandler = (name, value) => {
        setPaciente({ ...paciente, [name]: value })
    }

    const handleNuevoPaciente = () => {
        if( [nombre, propietario, correo, telefono, sintomas].includes('') ) {
            Alert.alert('Error', 'Todos los campos son obligatorios')
            return
        }

        const id = Date.now().toString()

        setPacientes([...pacientes, {...paciente, id}])
        setPaciente(initPaciente)
        cerrarModalHandler()
        Alert.alert('Success', 'Cita Agregada')
    }

    const handleEditarPaciente = () => {
        if( [nombre, propietario, correo, telefono, sintomas].includes('') ) {
            Alert.alert('Error', 'Todos los campos son obligatorios')
            return
        }

        setPacientes(pacientes.map( (item) => item.id === pacienteObj.id ? {...paciente, id: item.id} : item ))
        setPaciente(initPaciente)
        setPacienteObj({})
        setEditando(false)
        cerrarModalHandler()
        Alert.alert('Success', 'Cita Editada')
    }

    const cerrarModalHandler = () => {
        setModalVisible(false)
        setPaciente(initPaciente)
        setEditando(false)
        setPacienteObj({})
    }

  return (
    <Modal visible={ modalVisible } animationType="slide">
        <SafeAreaView style={ styles.contenido }>
            <ScrollView>
            <Text style={ styles.titulo }>Nueva {''}
                <Text style={ styles.tituloBold }>Cita</Text>
            </Text>

            <Pressable style={ styles.btnCancelar } onPress={ cerrarModalHandler }>
                <Text style={ styles.btnCancelarTexto }>X Cancelar</Text>
            </Pressable>

            <View style={ styles.campo }>
                <Text style={ styles.label }>Nombre Paciente</Text>
                <TextInput 
                    style={ styles.input }
                    placeholder="Nombre Paciente"
                    value={ nombre }
                    name="nombre"
                    onChangeText={ (value) => pressHandler('nombre', value) }
                />
            </View>

            <View style={ styles.campo }>
                <Text style={ styles.label }>Nombre Propietario</Text>
                <TextInput 
                    style={ styles.input }
                    placeholder="Nombre Propietario" 
                    value={ propietario }
                    name="propietario"
                    onChangeText={ (value) => pressHandler('propietario', value) }
                />
            </View>

            <View style={ styles.campo }>
                <Text style={ styles.label }>Correo Electronico</Text>
                <TextInput 
                    style={ styles.input }
                    placeholder="Correo Electronico" 
                    keyboardType='email-address'
                    value={ correo }
                    name="correo"
                    onChangeText={ (value) => pressHandler('correo', value) }       
                />
            </View>

            <View style={ styles.campo }>
                <Text style={ styles.label }>Telefono Propietario</Text>
                <TextInput 
                    style={ styles.input }
                    placeholder="Telefono Propietario" 
                    keyboardType='number-pad'
                    value={ telefono }
                    name="telefono"
                    maxLength={ 10 } 
                    onChangeText={ (value) => pressHandler('telefono', value) }
                />
            </View>

            <View style={ styles.campo }>
                <Text style={ styles.label }>Fecha de Ingreso</Text>
                <View style={ styles.fechaContenedor }>
                    <DatePicker
                        date={ fecha }
                        locale='es'
                        onDateChange={ (date) => pressHandler('fecha', date) }
                    />
                </View>
            </View>

            <View style={ styles.campo }>
                <Text style={ styles.label }>Sintomas</Text>
                <TextInput 
                    key={ paciente.id }
                    style={ [styles.input, styles.sintomasInput] }
                    placeholder="Sintomas" 
                    keyboardType='default'
                    value={ sintomas }
                    name="sintomas"
                    onChangeText={ (value) => pressHandler('sintomas', value) }
                    multiline={ true }
                />
            </View>

            { editando ? 
                <Pressable style={ styles.btnActualizarCita } onPress={ handleEditarPaciente }>
                    <Text style={ styles.btnActualizarCitaTexto }>Actualizar Paciente</Text>
                </Pressable> :
                <Pressable style={ styles.btnNuevaCita } onPress={ handleNuevoPaciente }>
                    <Text style={ styles.btnNuevaCitaTexto }>Guardar Paciente</Text>
                </Pressable>
            }
            
            </ScrollView>
        </SafeAreaView>
    </Modal>
  )
}


const styles = StyleSheet.create({
    contenido: {
        backgroundColor: '#6D28D9',
        flex: 1
    },
    titulo: {
        textAlign: "center",
        fontSize: 30,
        fontWeight: "600",
        marginTop: 30,
        color: '#fff'
    },
    tituloBold: {
        fontWeight: "900"
    },
    btnCancelar: {
        backgroundColor: '#5827A3',
        padding: 10,
        borderRadius: 10,
        marginTop: 20,
        marginHorizontal: 30
    },
    btnCancelarTexto: {
        textAlign: "center",
        fontSize: 16,
        fontWeight: "900",
        color: '#fff',
        textTransform: 'uppercase'
    },
    campo: {
        marginHorizontal: 30,
        marginBottom: 10
    },
    label: {
        color: '#fff',
        marginBottom: 10,
        marginTop: 15,
        fontSize: 20,
        fontWeight: "600"
    },
    input: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10
    },
    sintomasInput: {
        height: 100,
        textAlignVertical: 'top'
    },
    fechaContenedor: {
        padding: 15,
        borderRadius: 10
    },
    btnNuevaCita: {
        backgroundColor: '#f59e0b',
        padding: 15,
        borderRadius: 10,
        marginTop: 30,
        marginHorizontal: 30
    },
    btnNuevaCitaTexto: {
        textAlign: "center",
        fontSize: 16,
        fontWeight: "900",
        color: '#5827a4',
        textTransform: 'uppercase'
    },
    btnActualizarCita: {
        backgroundColor: '#5827a4',
        padding: 15,
        borderRadius: 10,
        marginTop: 30,
        marginHorizontal: 30
    },
    btnActualizarCitaTexto: {
        textAlign: "center",
        fontSize: 16,
        fontWeight: "900",
        color: '#fff',
        textTransform: 'uppercase'
    }
})
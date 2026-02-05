import { Text, StyleSheet, View, Pressable } from 'react-native'

export const Paciente = ({ item, handleEliminar, handleEditar, handleVerInfo }) => {

    const { nombre, propietario, fecha, sintomas, correo } = item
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
    

  return (
    <Pressable onPress={ () => handleVerInfo(item) }>
        <View style={ styles.contenedor }>
            <Text style={ styles.label }>Paciente:</Text>
            <Text style={ styles.texto }>{ nombre }</Text>
            <Text style={ styles.fecha }>{ formatearFecha(fecha) }</Text>

            <View style={ styles.contenedorBotones }>
                <Pressable style={[styles.btn, styles.btnEditar]} onPress={ () => handleEditar(item) }>
                    <Text style={ styles.btnTexto }>Editar</Text>
                </Pressable>

                <Pressable style={[styles.btn, styles.btnEliminar]} onPress={ () => handleEliminar(item.id) }>
                    <Text style={ styles.btnTexto }>Eliminar</Text>
                </Pressable>
            </View>
        </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#94a3b8',
    borderBottomWidth: 1
  },
  label: {
    color: '#374151',
    textTransform: 'uppercase',
    fontWeight: '700',
    marginBottom: 10
  },
  texto: {
    fontSize: 16,
    color: '#6D28D9',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10
  },
  fecha: {
    fontSize: 16,
    color: '#374151'
  },
  contenedorBotones: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20
  },
  btn: {
    paddingVertical: 5,
    paddingHorizontal: 20,
    borderRadius: 5
  },
  btnEditar: {
    backgroundColor: '#F59E0B'
  },
  btnEliminar: {
    backgroundColor: '#EF4444'
  },
  btnTexto: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase'
  }
})
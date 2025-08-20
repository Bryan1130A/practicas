import React, { useState } from 'react'
import { Button, Text, TextInput, View } from 'react-native'

export const Screan2 = () => {

    const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Formulario de Práctica</Text>
      <TextInput
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 10, width: '100%', marginBottom: 20 }}
      />
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 10, width: '100%', marginBottom: 20 }}
      />
      <Button title="Enviar" onPress={() => {}} />
    </View>
  )
}

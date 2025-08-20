import React, { useState } from 'react'
import { Text, View, TextInput, Button, Alert } from 'react-native';

export const Screan4 = () => {
    const [nombre, setNombre] = useState('');
    const [apellido, setApellido] = useState('');
    const [email, setEmail] = useState('');
    const [telefono, setTelefono] = useState('');
    const [direccion, setDireccion] = useState('');
    const [guardado, setGuardado] = useState(false);
   const handleGuardar = () => {
  Alert.alert(
    'Datos capturados',
    `Nombre: ${nombre}\nApellido: ${apellido}\nEmail: ${email}\nTeléfono: ${telefono}\nDirección: ${direccion}`
  );
  setGuardado(true); 
};

  return (
     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
          <Text style={{ fontSize: 20, marginBottom: 20 }}>hECHO POR MIII</Text>
           <TextInput
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 10, width: '100%', marginBottom: 20 }}
      />
      <TextInput
        placeholder="Apellido"
        value={apellido}
        onChangeText={setApellido}
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 10, width: '100%', marginBottom: 20 }}
      />
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 10, width: '100%', marginBottom: 20 }}
      />
      <TextInput
        placeholder="Teléfono"
        value={telefono}
        onChangeText={setTelefono}
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 10, width: '100%', marginBottom: 20 }}
      />
      <TextInput
        placeholder="Dirección"
        value={direccion}
        onChangeText={setDireccion}
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 10, width: '100%', marginBottom: 20 }}
      />
      <Button title="Enviar" onPress={handleGuardar} />
      {guardado && <Text style={{ marginTop: 20, fontSize: 18, color: 'green' }}>✅ Datos guardados</Text>}

    </View>
  )
}

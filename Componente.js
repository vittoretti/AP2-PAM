import React from 'react';
import { View, Text, Pressable, Alert } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 0, justifyContent: 'center', alignItems: 'center', borderRadius:10, backgroundColor:'teal'}}>
      
      <Pressable onPress={() => Alert.alert('Apertado!')}>
        <Text style={{ fontSize: 18 }}>Teste de botão</Text>
      </Pressable>
    </View>
  );
}
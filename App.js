import { StyleSheet, Text, View, Pressable, Alert } from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack
import AssetExample from './components/AssetExample';
import Componente from './Componente.js';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.paragraph}>
        Teste de componente personalizado!
      </Text>
      <Card>
        <Componente/>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
    backgroundColor:'orange'
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

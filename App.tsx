import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/services/Context/AuthContext';
import Navigation from './src/services/Navigation';

const App = () => (
  <SafeAreaProvider>
    <StatusBar barStyle="dark-content" />
    <AuthProvider>
      <Navigation />
    </AuthProvider>
  </SafeAreaProvider>
);

export default App;

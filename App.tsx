import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MainLayout } from './src/layouts/MainLayout';

function App() {
  return (
    <SafeAreaProvider>
      <MainLayout />
    </SafeAreaProvider>
  );
}

export default App;

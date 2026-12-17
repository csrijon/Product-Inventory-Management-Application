import palette from '../shared/colors.json';
import { PaperProvider } from 'react-native-paper';
import { theme } from './src/theme';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Login from './src/screens/Login';
import Workspace from './src/navigation/Workspace';

export default function App() {
  const [email, setEmail] = useState('');
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <StatusBar barStyle="light-content" />
        <SafeAreaView style={styles.shell}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.content}
          >
            {email ? (
              <Workspace email={email} logout={() => setEmail('')} />
            ) : (
              <Login enter={setEmail} />
            )}
          </KeyboardAvoidingView>
        </SafeAreaView>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
const styles = StyleSheet.create({
  shell: {
    flex: 1,
    backgroundColor: palette.navigation
  },
  content: {
    flex: 1,
    backgroundColor: palette.background
  },
});

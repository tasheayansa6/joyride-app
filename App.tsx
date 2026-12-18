import 'react-native-gesture-handler'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { AuthProvider } from './src/auth/AuthContext'
import { WebPhoneShell } from './src/components/WebPhoneShell'
import { RootNavigator } from './src/navigation/RootNavigator'

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StatusBar style="dark" />
        <WebPhoneShell>
          <RootNavigator />
        </WebPhoneShell>
      </AuthProvider>
    </SafeAreaProvider>
  )
}

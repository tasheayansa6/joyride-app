import { useState } from 'react'
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { useAuth } from '../auth/AuthContext'
import { Field, PrimaryButton } from '../components/ui'
import type { RootStackParamList } from '../navigation/types'
import { colors, radius, spacing, typography } from '../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'SignIn'>

export function SignInScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()
  const { signIn } = useAuth()
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function onSubmit() {
    const clean = phone.replace(/\s/g, '')
    if (clean.length < 9) {
      setError('Enter a valid Ethiopian mobile number.')
      return
    }
    if (password.length < 4) {
      setError('Enter your password (demo: any 4+ characters).')
      return
    }
    setError(null)
    signIn({ name: 'Selam Bekele', phone: `+251 ${clean}` })
  }

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + spacing.md,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
      >
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.goBack()}
          style={styles.back}
        >
          <Ionicons name="arrow-back" size={22} color={colors.ink} />
        </Pressable>

        <Text style={styles.logo}>joy ride</Text>
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.sub}>Sign in with your Ethiopian mobile number to continue.</Text>

        <View style={styles.form}>
          <Field
            label="Mobile phone"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholder="9XX XXX XXX"
            icon={<Text style={styles.prefix}>🇪🇹 +251</Text>}
          />
          <Field
            label="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            placeholder="Enter password"
            icon={<Ionicons name="lock-closed-outline" size={18} color={colors.muted} />}
          />
          <Pressable onPress={() => setShowPassword((v) => !v)} style={styles.toggle}>
            <Text style={styles.toggleText}>{showPassword ? 'Hide password' : 'Show password'}</Text>
          </Pressable>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <PrimaryButton label="Sign in" onPress={onSubmit} />

          <Pressable>
            <Text style={styles.forgot}>Forgot password?</Text>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>New to Joy Ride?</Text>
          <Pressable onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.footerLink}>Create an account</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingHorizontal: spacing.lg, flexGrow: 1 },
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  logo: { ...typography.label, color: colors.pink, fontSize: 18, marginBottom: spacing.sm },
  title: { ...typography.display, fontSize: 32, lineHeight: 38, color: colors.ink },
  sub: { ...typography.body, color: colors.muted, marginTop: spacing.sm, marginBottom: spacing.xl },
  form: { gap: spacing.md },
  prefix: { ...typography.label, color: colors.ink },
  toggle: { alignSelf: 'flex-end', marginTop: -4 },
  toggleText: { ...typography.label, color: colors.primary },
  error: {
    ...typography.caption,
    color: colors.danger,
    backgroundColor: '#FDECEC',
    padding: spacing.md,
    borderRadius: radius.md,
  },
  forgot: { ...typography.label, color: colors.muted, textAlign: 'center', paddingVertical: spacing.sm },
  footer: {
    marginTop: 'auto',
    paddingTop: spacing.xl,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  footerText: { ...typography.body, color: colors.muted },
  footerLink: { ...typography.label, color: colors.pink },
})

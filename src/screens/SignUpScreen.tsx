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

type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>

export function SignUpScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()
  const { signIn } = useAuth()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function onSubmit() {
    if (name.trim().length < 2) {
      setError('Enter your full name.')
      return
    }
    if (phone.replace(/\s/g, '').length < 9) {
      setError('Enter a valid Ethiopian mobile number.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (!agreed) {
      setError('Please agree to the Terms and Privacy Policy.')
      return
    }
    setError(null)
    signIn({ name: name.trim(), phone: `+251 ${phone.replace(/\s/g, '')}` })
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

        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>Rider account · Ethiopia</Text>
        </View>
        <Text style={styles.logo}>joy ride</Text>
        <Text style={styles.title}>Create your account</Text>
        <Text style={styles.sub}>
          Join riders across Addis Ababa. Transparent ETB fares, verified drivers, trips in minutes.
        </Text>

        <View style={styles.form}>
          <Field
            label="Full name"
            value={name}
            onChangeText={setName}
            placeholder="e.g. Selam Bekele"
            autoCapitalize="words"
            icon={<Ionicons name="person-outline" size={18} color={colors.muted} />}
          />
          <Field
            label="Mobile phone"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholder="9XX XXX XXX"
            icon={<Text style={styles.prefix}>🇪🇹 +251</Text>}
          />
          <Field
            label="Email (optional)"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholder="you@email.com"
            icon={<Ionicons name="mail-outline" size={18} color={colors.muted} />}
          />
          <Field
            label="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="At least 6 characters"
            icon={<Ionicons name="lock-closed-outline" size={18} color={colors.muted} />}
          />

          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: agreed }}
            onPress={() => setAgreed((v) => !v)}
            style={styles.termsRow}
          >
            <View style={[styles.checkbox, agreed && styles.checkboxOn]}>
              {agreed ? <Ionicons name="checkmark" size={14} color={colors.white} /> : null}
            </View>
            <Text style={styles.termsText}>
              I agree to Joy Ride’s Terms of Service and Privacy Policy for riders in Ethiopia.
            </Text>
          </Pressable>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <PrimaryButton label="Sign up" onPress={onSubmit} />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account?</Text>
          <Pressable onPress={() => navigation.navigate('SignIn')}>
            <Text style={styles.footerLink}>Sign in</Text>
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
    marginBottom: spacing.md,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primarySoft,
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: spacing.sm,
  },
  heroBadgeText: { ...typography.caption, color: colors.primaryDark },
  logo: { ...typography.label, color: colors.pink, fontSize: 18, marginBottom: spacing.sm },
  title: { ...typography.display, fontSize: 32, lineHeight: 38, color: colors.ink },
  sub: { ...typography.body, color: colors.muted, marginTop: spacing.sm, marginBottom: spacing.xl },
  form: { gap: spacing.md },
  prefix: { ...typography.label, color: colors.ink },
  termsRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  termsText: { ...typography.caption, color: colors.muted, flex: 1, lineHeight: 18 },
  error: {
    ...typography.caption,
    color: colors.danger,
    backgroundColor: '#FDECEC',
    padding: spacing.md,
    borderRadius: radius.md,
  },
  footer: {
    marginTop: spacing.xl,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  footerText: { ...typography.body, color: colors.muted },
  footerLink: { ...typography.label, color: colors.pink },
})

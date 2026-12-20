import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { PrimaryButton, SecondaryButton } from '../components/ui'
import type { RootStackParamList } from '../navigation/types'
import { colors, radius, spacing, typography } from '../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>

export function WelcomeScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()

  return (
    <View style={[styles.root, { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.lg }]}>
      <View style={styles.art}>
        <View style={styles.blobPink} />
        <View style={styles.blobPurple} />
        <View style={styles.cardPreview}>
          <Text style={styles.previewEyebrow}>Ethiopia · ETB</Text>
          <Text style={styles.previewTitle}>Your next ride is one tap away</Text>
        </View>
      </View>

      <View style={styles.copy}>
        <Text style={typography.brand}>joy ride</Text>
        <Text style={styles.headline}>Passenger app</Text>
        <Text style={styles.sub}>
          One of two Joy Ride mobile apps. Book rides, pay in ETB, and stay safe. Drivers use a
          separate Driver app.
        </Text>
      </View>

      <View style={styles.actions}>
        <PrimaryButton label="Create passenger account" onPress={() => navigation.navigate('SignUp')} />
        <SecondaryButton label="Sign in" onPress={() => navigation.navigate('SignIn')} />
        <Pressable onPress={() => navigation.replace('Tabs')} accessibilityRole="button">
          <Text style={styles.guest}>Continue as guest rider</Text>
        </Pressable>
        <Pressable onPress={() => navigation.navigate('DriverWelcome')} accessibilityRole="button">
          <Text style={styles.driverLink}>Open Driver app (separate role)</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.canvas,
    paddingHorizontal: spacing.lg,
    justifyContent: 'space-between',
  },
  art: {
    height: 280,
    borderRadius: radius.xl,
    backgroundColor: colors.ink,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    padding: spacing.lg,
  },
  blobPink: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: colors.pink,
    opacity: 0.55,
    top: -40,
    right: -50,
  },
  blobPurple: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: colors.primary,
    opacity: 0.7,
    top: 40,
    left: -40,
  },
  cardPreview: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: 8,
  },
  previewEyebrow: { ...typography.caption, color: colors.pink, textTransform: 'uppercase', letterSpacing: 0.8 },
  previewTitle: { ...typography.headline, color: colors.ink },
  copy: { gap: spacing.sm, marginTop: spacing.lg },
  headline: { ...typography.display, color: colors.ink },
  sub: { ...typography.body, color: colors.muted },
  actions: { gap: spacing.sm, marginTop: spacing.lg },
  guest: {
    ...typography.label,
    color: colors.muted,
    textAlign: 'center',
    paddingVertical: spacing.md,
  },
  driverLink: {
    ...typography.label,
    color: colors.primary,
    textAlign: 'center',
    paddingVertical: spacing.sm,
  },
})

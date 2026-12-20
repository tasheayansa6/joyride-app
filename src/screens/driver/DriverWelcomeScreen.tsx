import { StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { PrimaryButton, SecondaryButton } from '../../components/ui'
import type { RootStackParamList } from '../../navigation/types'
import { colors, radius, spacing, typography } from '../../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'DriverWelcome'>

export function DriverWelcomeScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()
  return (
    <View style={[styles.root, { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.lg }]}>
      <Text style={typography.brand}>
        joy ride <Text style={styles.badge}>DRIVER</Text>
      </Text>
      <View style={styles.art} />
      <Text style={styles.h1}>Driver app</Text>
      <Text style={styles.sub}>
        Separate from the passenger app. Go online, take jobs, cash out to TeleBirr. Keep 100% of
        tips.
      </Text>
      <View style={{ flex: 1 }} />
      <PrimaryButton label="Apply to drive" onPress={() => navigation.navigate('DriverApply')} />
      <SecondaryButton label="Driver sign in" onPress={() => navigation.replace('DriverTabs')} />
      <SecondaryButton label="Back to passenger" onPress={() => navigation.goBack()} />
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas, paddingHorizontal: spacing.lg, gap: spacing.md },
  badge: {
    ...typography.caption,
    color: colors.lime,
    backgroundColor: colors.ink,
    overflow: 'hidden',
  },
  art: {
    height: 200,
    borderRadius: radius.xl,
    backgroundColor: colors.primary,
  },
  h1: { ...typography.display, color: colors.ink },
  sub: { ...typography.body, color: colors.muted },
})

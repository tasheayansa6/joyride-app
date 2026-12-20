import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { SecondaryButton } from '../../components/ui'
import type { RootStackParamList } from '../../navigation/types'
import { colors, radius, spacing, typography } from '../../theme'

const rows = [
  { icon: 'star-outline' as const, label: 'Rating 4.97', route: 'DriverRating' as const },
  { icon: 'car-outline' as const, label: 'Vehicle', route: 'DriverVehicle' as const },
  { icon: 'document-text-outline' as const, label: 'Documents', route: 'DriverDocs' as const },
  { icon: 'mail-outline' as const, label: 'Inbox', route: 'DriverInbox' as const },
  { icon: 'wallet-outline' as const, label: 'Payouts', route: 'DriverPayouts' as const },
  { icon: 'shield-checkmark-outline' as const, label: 'Safety', route: 'Safety' as const },
  { icon: 'help-circle-outline' as const, label: 'Help', route: 'Help' as const },
  { icon: 'settings-outline' as const, label: 'Settings', route: 'Settings' as const },
]

export function DriverAccountScreen() {
  const insets = useSafeAreaInsets()
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.lg, gap: spacing.md }}
    >
      <Text style={styles.h1}>Account</Text>
      <View style={styles.hero}>
        <View style={styles.avatar}>
          <Text style={styles.av}>DK</Text>
        </View>
        <View>
          <Text style={styles.name}>Dawit Kebede</Text>
          <Text style={styles.meta}>Toyota Corolla · AA-4521</Text>
        </View>
      </View>
      <View style={styles.menu}>
        {rows.map((r) => (
          <Pressable key={r.label} style={styles.row} onPress={() => navigation.navigate(r.route)}>
            <Ionicons name={r.icon} size={20} color={colors.primary} />
            <Text style={styles.rowText}>{r.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </Pressable>
        ))}
      </View>
      <SecondaryButton label="Switch to passenger app" onPress={() => navigation.replace('Tabs')} />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  h1: { ...typography.display, fontSize: 32, color: colors.ink },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  av: { ...typography.title, color: colors.lime },
  name: { ...typography.title, color: colors.ink },
  meta: { ...typography.caption, color: colors.muted, marginTop: 2 },
  menu: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  rowText: { ...typography.body, color: colors.ink, flex: 1 },
})

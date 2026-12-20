import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { StackHeader } from '../../components/StackHeader'
import type { RootStackParamList } from '../../navigation/types'
import { colors, radius, spacing, typography } from '../../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'DriverPayouts'>

const rows = [
  { id: '1', amount: 'ETB 2,400', rail: 'TeleBirr', when: 'Today · 14:02', status: 'Paid' },
  { id: '2', amount: 'ETB 1,800', rail: 'CBE Birr', when: 'Yesterday', status: 'Paid' },
  { id: '3', amount: 'ETB 3,200', rail: 'TeleBirr', when: 'Mon', status: 'Paid' },
]

export function DriverPayoutsScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()
  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StackHeader title="Payout history" onBack={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.sm,
        }}
      >
        {rows.map((r) => (
          <View key={r.id} style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.amount}>{r.amount}</Text>
              <Text style={styles.meta}>
                {r.rail} · {r.when}
              </Text>
            </View>
            <Text style={styles.ok}>{r.status}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
  },
  amount: { ...typography.headline, color: colors.ink },
  meta: { ...typography.caption, color: colors.muted, marginTop: 2 },
  ok: { ...typography.caption, color: colors.ok, fontWeight: '700' },
})

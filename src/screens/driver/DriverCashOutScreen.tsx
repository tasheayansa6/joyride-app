import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { StackHeader } from '../../components/StackHeader'
import { PrimaryButton } from '../../components/ui'
import type { RootStackParamList } from '../../navigation/types'
import { colors, radius, spacing, typography } from '../../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'DriverCashOut'>

const rails = ['TeleBirr', 'CBE Birr'] as const
const amounts = [500, 1000, 2000, 5000]

export function DriverCashOutScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()
  const [rail, setRail] = useState<(typeof rails)[number]>('TeleBirr')
  const [amount, setAmount] = useState('2000')
  const [done, setDone] = useState(false)

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StackHeader title="Cash out" onBack={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.md,
        }}
      >
        {done ? (
          <View style={styles.done}>
            <Text style={styles.doneTitle}>Queued</Text>
            <Text style={styles.doneBody}>
              ETB {amount} to {rail}. Express Pay usually lands in 1–2 hours.
            </Text>
            <PrimaryButton label="Done" onPress={() => navigation.goBack()} />
          </View>
        ) : (
          <>
            <View style={styles.balance}>
              <Text style={styles.tiny}>Available</Text>
              <Text style={styles.amount}>ETB 8,640</Text>
            </View>
            <Text style={styles.label}>Rail</Text>
            <View style={styles.row}>
              {rails.map((r) => (
                <Pressable
                  key={r}
                  onPress={() => setRail(r)}
                  style={[styles.chip, rail === r && styles.chipOn]}
                >
                  <Text style={[styles.chipText, rail === r && styles.chipTextOn]}>{r}</Text>
                </Pressable>
              ))}
            </View>
            <Text style={styles.label}>Amount</Text>
            <View style={styles.row}>
              {amounts.map((n) => (
                <Pressable
                  key={n}
                  onPress={() => setAmount(String(n))}
                  style={[styles.chip, amount === String(n) && styles.chipOn]}
                >
                  <Text style={[styles.chipText, amount === String(n) && styles.chipTextOn]}>{n}</Text>
                </Pressable>
              ))}
            </View>
            <PrimaryButton label={`Cash out ETB ${amount}`} onPress={() => setDone(true)} />
          </>
        )}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  balance: {
    backgroundColor: colors.ink,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: 4,
  },
  tiny: { ...typography.caption, color: colors.mutedOnDarkDim },
  amount: { ...typography.display, color: colors.lime },
  label: {
    ...typography.caption,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  chipOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  chipText: { ...typography.label, color: colors.ink },
  chipTextOn: { color: colors.white },
  done: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.lg,
    gap: spacing.md,
  },
  doneTitle: { ...typography.title, color: colors.ink },
  doneBody: { ...typography.body, color: colors.muted },
})

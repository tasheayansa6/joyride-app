import { useEffect, useState } from 'react'
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { PrimaryButton, SecondaryButton } from '../../components/ui'
import type { RootStackParamList } from '../../navigation/types'
import { colors, radius, spacing, typography } from '../../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'DriverActiveTrip'>

export function DriverActiveTripScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()
  const [phase, setPhase] = useState<'to_pickup' | 'on_trip' | 'done'>('to_pickup')

  useEffect(() => {
    const t = setTimeout(() => setPhase('on_trip'), 2500)
    return () => clearTimeout(t)
  }, [])

  return (
    <View style={[styles.root, { paddingBottom: insets.bottom + spacing.lg }]}>
      <View style={styles.map}>
        <View style={styles.pin} />
        <Text style={styles.mapLabel}>
          {phase === 'to_pickup' ? 'Navigate to pickup · Bole' : phase === 'on_trip' ? 'To Airport T2' : 'Trip complete'}
        </Text>
      </View>
      <View style={styles.sheet}>
        <Text style={styles.eyebrow}>
          {phase === 'to_pickup' ? 'PICKUP' : phase === 'on_trip' ? 'DROP-OFF' : 'DONE'}
        </Text>
        <Text style={styles.title}>Selam B. · Comfort</Text>
        <Text style={styles.meta}>Bole → Airport · ETB 265</Text>
        <View style={styles.actions}>
          <Pressable style={styles.round} onPress={() => Alert.alert('Call', 'Masked rider number.')}>
            <Ionicons name="call" size={18} color={colors.ink} />
          </Pressable>
          <Pressable style={styles.round} onPress={() => navigation.navigate('Safety')}>
            <Ionicons name="shield-checkmark" size={18} color={colors.ink} />
          </Pressable>
        </View>
        {phase === 'done' ? (
          <PrimaryButton label="Back to jobs" onPress={() => navigation.replace('DriverTabs')} />
        ) : (
          <>
            <PrimaryButton
              label={phase === 'to_pickup' ? 'Arrived at pickup' : 'Complete trip'}
              onPress={() => {
                if (phase === 'to_pickup') setPhase('on_trip')
                else setPhase('done')
              }}
            />
            <SecondaryButton label="Navigate" onPress={() => Alert.alert('Maps', 'Demo: open turn-by-turn.')} />
          </>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.map, justifyContent: 'flex-end' },
  map: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  pin: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.pink,
    shadowColor: colors.pink,
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  mapLabel: { ...typography.label, color: colors.ink, marginTop: spacing.md },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  eyebrow: { ...typography.caption, color: colors.primary, letterSpacing: 0.8, fontWeight: '700' },
  title: { ...typography.title, color: colors.ink },
  meta: { ...typography.body, color: colors.muted },
  actions: { flexDirection: 'row', gap: spacing.sm, marginVertical: spacing.sm },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
})

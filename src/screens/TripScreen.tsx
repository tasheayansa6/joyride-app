import { useEffect, useState } from 'react'
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { MapBackdrop } from '../components/MapBackdrop'
import { PrimaryButton, SecondaryButton } from '../components/ui'
import { colors, radius, spacing, typography } from '../theme'
import type { RootStackParamList } from '../navigation/types'

type Props = NativeStackScreenProps<RootStackParamList, 'Trip'>

export function TripScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets()
  const { pickup, destination, rideName, priceEtb, etaMin } = route.params
  const [phase, setPhase] = useState<'finding' | 'arriving' | 'ontrip'>('finding')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('arriving'), 1800)
    const t2 = setTimeout(() => setPhase('ontrip'), 4200)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  const title =
    phase === 'finding'
      ? 'Finding your driver…'
      : phase === 'arriving'
        ? `Driver arriving in ${etaMin} min`
        : 'Enjoy your ride'

  return (
    <View style={styles.root}>
      <MapBackdrop label="Trip map" />
      <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
        <View style={styles.statusPill}>
          <View style={styles.pulse} />
          <Text style={styles.statusText}>{title}</Text>
        </View>

        <View style={styles.driverCard}>
          <View style={styles.driverAvatar}>
            <Text style={styles.driverInitials}>DT</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.driverName}>Dawit T. · 4.97</Text>
            <Text style={styles.driverMeta}>Toyota Corolla · AA-3-XXXX · {rideName}</Text>
          </View>
          <View style={styles.actions}>
            <Pressable
              style={styles.roundBtn}
              onPress={() => Alert.alert('Call driver', 'Demo: masked number · +251 ••• •••')}
            >
              <Ionicons name="call" size={18} color={colors.ink} />
            </Pressable>
            <Pressable
              style={styles.roundBtn}
              onPress={() => Alert.alert('Message', 'Demo: in-app chat with your driver.')}
            >
              <Ionicons name="chatbubble" size={18} color={colors.ink} />
            </Pressable>
          </View>
        </View>

        <View style={styles.routeBox}>
          <Text style={styles.routeLabel}>From</Text>
          <Text style={styles.routeValue}>{pickup}</Text>
          <Text style={[styles.routeLabel, { marginTop: spacing.sm }]}>To</Text>
          <Text style={styles.routeValue}>{destination}</Text>
        </View>

        <View style={styles.fareRow}>
          <Text style={styles.fareLabel}>Trip fare</Text>
          <Text style={styles.fareValue}>ETB {priceEtb}</Text>
        </View>

        <SecondaryButton
          label="Share trip status"
          onPress={() =>
            Alert.alert(
              'Trip shared',
              `Live location and ETA for ${destination} sent to your trusted contact.`,
            )
          }
        />
        <SecondaryButton label="Safety" onPress={() => navigation.navigate('Safety')} />
        <PrimaryButton
          label={phase === 'ontrip' ? 'End trip & rate' : 'Cancel request'}
          onPress={() => {
            if (phase === 'ontrip') {
              navigation.replace('RateTrip', { destination, rideName, priceEtb })
            } else {
              navigation.popToTop()
            }
          }}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.canvas,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.md,
  },
  statusPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.ink,
    borderRadius: radius.full,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  pulse: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.pink,
  },
  statusText: { ...typography.label, color: colors.white },
  driverCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
  },
  driverAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  driverInitials: { ...typography.headline, color: colors.white },
  driverName: { ...typography.headline, color: colors.ink },
  driverMeta: { ...typography.caption, color: colors.muted, marginTop: 2 },
  actions: { flexDirection: 'row', gap: 8 },
  roundBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
  },
  routeLabel: { ...typography.caption, color: colors.muted, textTransform: 'uppercase' },
  routeValue: { ...typography.body, color: colors.ink, marginTop: 2 },
  fareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fareLabel: { ...typography.label, color: colors.muted },
  fareValue: { ...typography.title, color: colors.ink },
})

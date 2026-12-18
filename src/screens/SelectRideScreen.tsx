import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { PrimaryButton } from '../components/ui'
import { rideOptions } from '../data'
import { colors, radius, spacing, typography } from '../theme'
import type { RootStackParamList } from '../navigation/types'

type Props = NativeStackScreenProps<RootStackParamList, 'SelectRide'>

export function SelectRideScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets()
  const { pickup, destination } = route.params
  const [selected, setSelected] = useState(rideOptions[1].id)
  const ride = rideOptions.find((r) => r.id === selected) ?? rideOptions[0]

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.goBack()}
          style={styles.back}
        >
          <Ionicons name="arrow-back" size={22} color={colors.ink} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.routeFrom} numberOfLines={1}>
            {pickup}
          </Text>
          <Text style={styles.routeTo} numberOfLines={1}>
            {destination}
          </Text>
        </View>
      </View>

      <View style={styles.mapHint}>
        <Text style={styles.mapHintText}>ETA to pickup · {ride.etaMin} min</Text>
      </View>

      <ScrollView
        style={styles.list}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Choose your ride</Text>
        <Text style={styles.sub}>Transparent fares in ETB before you confirm</Text>

        {rideOptions.map((option) => {
          const active = option.id === selected
          return (
            <Pressable
              key={option.id}
              onPress={() => setSelected(option.id)}
              style={[styles.card, active && styles.cardActive]}
            >
              <View style={[styles.iconWrap, active && styles.iconWrapActive]}>
                <Ionicons
                  name={option.icon}
                  size={26}
                  color={active ? colors.primaryDark : colors.ink}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{option.name}</Text>
                <Text style={styles.cardBlurb}>
                  {option.blurb} · {option.seats} seats · {option.etaMin} min
                </Text>
              </View>
              <Text style={styles.price}>ETB {option.priceEtb}</Text>
            </Pressable>
          )
        })}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
        <View style={styles.payRow}>
          <Ionicons name="card-outline" size={20} color={colors.ink} />
          <Text style={styles.payText}>TeleBirr · Personal</Text>
          <Text style={styles.payChange}>Change</Text>
        </View>
        <PrimaryButton
          label={`Confirm ${ride.name} · ETB ${ride.priceEtb}`}
          onPress={() =>
            navigation.navigate('Trip', {
              pickup,
              destination,
              rideId: ride.id,
              rideName: ride.name,
              priceEtb: ride.priceEtb,
              etaMin: ride.etaMin,
            })
          }
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  back: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeFrom: { ...typography.caption, color: colors.muted },
  routeTo: { ...typography.headline, color: colors.ink },
  mapHint: {
    margin: spacing.lg,
    marginBottom: 0,
    backgroundColor: colors.ink,
    borderRadius: radius.md,
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
  },
  mapHintText: { ...typography.label, color: colors.white, textAlign: 'center' },
  list: { flex: 1, paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  heading: { ...typography.title, color: colors.ink },
  sub: { ...typography.body, color: colors.muted, marginBottom: spacing.lg, marginTop: 4 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.line,
    marginBottom: spacing.sm,
  },
  cardActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: { backgroundColor: colors.pink },
  cardTitle: { ...typography.headline, color: colors.ink },
  cardBlurb: { ...typography.caption, color: colors.muted, marginTop: 2 },
  price: { ...typography.headline, color: colors.ink },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    padding: spacing.lg,
    gap: spacing.md,
  },
  payRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  payText: { ...typography.label, color: colors.ink, flex: 1 },
  payChange: { ...typography.label, color: colors.primary },
})

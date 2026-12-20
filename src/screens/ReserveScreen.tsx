import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { StackHeader } from '../components/StackHeader'
import { Field, PrimaryButton } from '../components/ui'
import type { RootStackParamList } from '../navigation/types'
import { colors, radius, spacing, typography } from '../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'Reserve'>

const slots = ['Today · 6:00 PM', 'Today · 8:30 PM', 'Tomorrow · 7:00 AM', 'Tomorrow · 5:00 PM']

export function ReserveScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()
  const [pickup, setPickup] = useState('Home · Bole')
  const [destination, setDestination] = useState('Bole Airport')
  const [slot, setSlot] = useState(slots[0])
  const [booked, setBooked] = useState(false)

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StackHeader title="Reserve" onBack={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.md,
        }}
        keyboardShouldPersistTaps="handled"
      >
        {booked ? (
          <View style={styles.done}>
            <Text style={styles.doneTitle}>Ride reserved</Text>
            <Text style={styles.doneBody}>
              {slot} · {pickup} → {destination}. We’ll remind you 30 minutes before pickup.
            </Text>
            <PrimaryButton label="Done" onPress={() => navigation.navigate('Tabs', { screen: 'Home' })} />
          </View>
        ) : (
          <>
            <Text style={styles.intro}>Schedule a trip in Addis Ababa. Fare shown in ETB when you confirm.</Text>
            <Field label="Pickup" value={pickup} onChangeText={setPickup} />
            <Field label="Destination" value={destination} onChangeText={setDestination} />
            <Text style={styles.label}>Pickup time</Text>
            <View style={styles.slots}>
              {slots.map((s) => (
                <Pressable
                  key={s}
                  onPress={() => setSlot(s)}
                  style={[styles.slot, slot === s && styles.slotOn]}
                >
                  <Text style={[styles.slotText, slot === s && styles.slotTextOn]}>{s}</Text>
                </Pressable>
              ))}
            </View>
            <PrimaryButton
              label="Reserve ride"
              onPress={() => setBooked(true)}
              disabled={!pickup.trim() || !destination.trim()}
            />
          </>
        )}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  intro: { ...typography.body, color: colors.muted },
  label: {
    ...typography.caption,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  slots: { gap: spacing.sm },
  slot: {
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  slotOn: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  slotText: { ...typography.label, color: colors.ink },
  slotTextOn: { color: colors.primaryDark },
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

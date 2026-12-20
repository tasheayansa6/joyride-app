import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { PrimaryButton } from '../components/ui'
import type { RootStackParamList } from '../navigation/types'
import { colors, radius, spacing, typography } from '../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'RateTrip'>

export function RateTripScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets()
  const { destination, rideName, priceEtb } = route.params
  const [stars, setStars] = useState(5)
  const [tip, setTip] = useState(20)
  const [note, setNote] = useState('')

  return (
    <View style={[styles.root, { paddingTop: insets.top + spacing.lg }]}>
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.md,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.brand}>joy ride</Text>
        <Text style={styles.h1}>How was your trip?</Text>
        <Text style={styles.sub}>
          {rideName} to {destination} · ETB {priceEtb}
        </Text>

        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Pressable key={n} onPress={() => setStars(n)} hitSlop={8}>
              <Ionicons
                name={n <= stars ? 'star' : 'star-outline'}
                size={36}
                color={n <= stars ? colors.pink : colors.line}
              />
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Tip for Dawit T.</Text>
        <View style={styles.tips}>
          {[0, 20, 40, 60].map((n) => (
            <Pressable
              key={n}
              onPress={() => setTip(n)}
              style={[styles.tip, tip === n && styles.tipOn]}
            >
              <Text style={[styles.tipText, tip === n && styles.tipTextOn]}>
                {n === 0 ? 'No tip' : `ETB ${n}`}
              </Text>
            </Pressable>
          ))}
        </View>

        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="Optional note"
          placeholderTextColor={colors.muted}
          style={styles.note}
          multiline
        />

        <PrimaryButton
          label="Submit rating"
          onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Tabs' }] })}
        />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  brand: { ...typography.brand, fontSize: 22 },
  h1: { ...typography.display, color: colors.ink },
  sub: { ...typography.body, color: colors.muted, marginTop: -8 },
  stars: { flexDirection: 'row', gap: spacing.sm, marginVertical: spacing.sm },
  label: {
    ...typography.caption,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  tips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  tip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  tipOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  tipText: { ...typography.label, color: colors.ink },
  tipTextOn: { color: colors.white },
  note: {
    minHeight: 96,
    borderRadius: radius.sm,
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    padding: spacing.md,
    ...typography.body,
    color: colors.ink,
    textAlignVertical: 'top',
  },
})

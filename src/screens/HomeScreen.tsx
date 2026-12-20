import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { MapBackdrop } from '../components/MapBackdrop'
import { Chip, Field, PrimaryButton } from '../components/ui'
import { recentPlaces } from '../data'
import type { RootStackParamList } from '../navigation/types'
import { colors, radius, spacing, typography } from '../theme'

export function HomeScreen() {
  const insets = useSafeAreaInsets()
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  const [pickup, setPickup] = useState('Current location · Bole')
  const [destination, setDestination] = useState('')

  function goBook(dest?: string) {
    const to = (dest ?? destination).trim()
    if (!to) return
    navigation.navigate('SelectRide', {
      pickup: pickup.trim() || 'Current location',
      destination: to,
    })
  }

  return (
    <View style={styles.root}>
      <MapBackdrop />

      <View style={[styles.topBar, { paddingTop: insets.top + spacing.sm }]}>
        <View>
          <Text style={styles.hello}>Good afternoon</Text>
          <Text style={styles.brand}>joy ride</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open profile"
          onPress={() => navigation.navigate('Tabs', { screen: 'Profile' })}
          style={styles.avatar}
        >
          <Text style={styles.avatarText}>SB</Text>
        </Pressable>
      </View>

      <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
        <View style={styles.handle} />
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.sheetContent}
        >
          <Text style={styles.sheetTitle}>Where to?</Text>
          <Text style={styles.sheetSub}>Book a ride across Addis Ababa in ETB</Text>

          <View style={styles.fields}>
            <Field
              label="Pickup"
              value={pickup}
              onChangeText={setPickup}
              icon={<Ionicons name="radio-button-on" size={18} color={colors.ink} />}
            />
            <Field
              label="Destination"
              value={destination}
              onChangeText={setDestination}
              placeholder="Enter destination"
              icon={<Ionicons name="square" size={14} color={colors.primary} />}
              onSubmitEditing={() => goBook()}
            />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chips}
          >
            <Chip label="Now" active />
            <Pressable onPress={() => navigation.navigate('Reserve')}>
              <Chip label="Reserve" />
            </Pressable>
            <Pressable
              onPress={() => {
                setDestination('Bole Airport')
                goBook('Bole Airport')
              }}
            >
              <Chip label="Airport" />
            </Pressable>
            <Pressable
              onPress={() => {
                setDestination('Work · Kazanchis')
                goBook('Work · Kazanchis')
              }}
            >
              <Chip label="Work" />
            </Pressable>
          </ScrollView>

          <Text style={styles.recentLabel}>Recent</Text>
          <View style={styles.recentList}>
            {recentPlaces.slice(0, 3).map((place) => (
              <Pressable
                key={place.id}
                onPress={() => {
                  setDestination(place.title)
                  goBook(place.title)
                }}
                style={({ pressed }) => [styles.recentRow, pressed && { opacity: 0.75 }]}
              >
                <View style={styles.recentIcon}>
                  <Ionicons name="time-outline" size={18} color={colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.recentTitle}>{place.title}</Text>
                  <Text style={styles.recentSub}>{place.subtitle}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.muted} />
              </Pressable>
            ))}
          </View>

          <PrimaryButton
            label="See ride options"
            disabled={!destination.trim()}
            onPress={() => goBook()}
          />
        </ScrollView>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.map },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 2,
  },
  hello: { ...typography.caption, color: colors.muted },
  brand: { ...typography.title, color: colors.pink, fontWeight: '700' },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { ...typography.label, color: colors.pink },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.canvas,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    maxHeight: '64%',
  },
  sheetContent: {
    gap: spacing.md,
    paddingBottom: spacing.sm,
  },
  handle: {
    alignSelf: 'center',
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.line,
    marginBottom: spacing.xs,
  },
  sheetTitle: { ...typography.display, fontSize: 28, lineHeight: 34, color: colors.ink },
  sheetSub: { ...typography.body, color: colors.muted, marginTop: -8 },
  fields: { gap: spacing.sm },
  chips: { gap: spacing.sm, paddingVertical: spacing.xs },
  recentLabel: {
    ...typography.caption,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  recentList: { gap: spacing.sm, marginBottom: spacing.sm },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
  },
  recentIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentTitle: { ...typography.label, color: colors.ink },
  recentSub: { ...typography.caption, color: colors.muted, marginTop: 2 },
})

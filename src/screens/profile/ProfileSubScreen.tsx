import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { RootStackParamList } from '../../navigation/types'
import { colors, radius, spacing, typography } from '../../theme'

type Props = NativeStackScreenProps<
  RootStackParamList,
  'Notifications' | 'OrderHistory' | 'CityRides' | 'SavedPlaces' | 'Help' | 'Settings'
>

const content = {
  Notifications: {
    title: 'Notifications',
    intro: 'Stay updated on trips, promos, and safety alerts.',
    items: [
      { title: 'Trip updates', body: 'Driver arriving · Bole to Mexico Square', meta: '2 min ago' },
      { title: 'Joy Credits', body: 'You earned ETB 45 on your last Comfort ride', meta: 'Today' },
      { title: 'Safety check-in', body: 'Share trip status with a trusted contact', meta: 'Yesterday' },
    ],
  },
  OrderHistory: {
    title: 'Order history',
    intro: 'Past rides and receipts in ETB.',
    items: [
      { title: 'Kazanchis → Bole Airport', body: 'Comfort · ETB 320 · Completed', meta: 'Today' },
      { title: 'CMC → Mexico Square', body: 'Economy · ETB 210 · Completed', meta: 'Yesterday' },
      { title: 'Piassa → Sarbet', body: 'Economy · ETB 195 · Completed', meta: 'Mon' },
    ],
  },
  CityRides: {
    title: 'City rides',
    intro: 'Popular routes and ride types across Addis Ababa.',
    items: [
      { title: 'Airport runs', body: 'Bole Airport pickups & drop-offs', meta: 'Comfort · XL' },
      { title: 'Daily commute', body: 'Bole, CMC, Kazanchis corridors', meta: 'Economy' },
      { title: 'Night rides', body: 'Verified drivers after 10 PM', meta: 'Safety on' },
    ],
  },
  SavedPlaces: {
    title: 'Saved places',
    intro: 'Quick destinations for faster booking.',
    items: [
      { title: 'Home', body: 'Bole Medhanialem area', meta: 'Saved' },
      { title: 'Work', body: 'Kazanchis · Office tower', meta: 'Saved' },
      { title: 'Airport', body: 'ADD · Terminal 2', meta: 'Saved' },
    ],
  },
  Help: {
    title: 'Help & support',
    intro: 'Same topics as the website Help Center.',
    items: [
      { title: 'Fares & receipts', body: 'ETB quotes, TeleBirr, and trip receipts', meta: 'Passenger' },
      { title: 'Lost item', body: 'We message the driver from this trip', meta: 'Passenger' },
      { title: 'Safety & SOS', body: 'Share trip or call 112 from Safety', meta: 'Both apps' },
    ],
  },
  Settings: {
    title: 'Settings',
    intro: 'Language, notifications, and account.',
    items: [
      { title: 'Language', body: 'English · አማርኛ', meta: 'App' },
      { title: 'Notifications', body: 'Trips, promos, safety alerts', meta: 'On' },
      { title: 'Appearance', body: 'Joy Ride purple / pink system', meta: 'Brand' },
    ],
  },
} as const

export function ProfileSubScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets()
  const page = content[route.name]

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
        <Text style={styles.headerTitle}>{page.title}</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.md,
        }}
      >
        <Text style={styles.intro}>{page.intro}</Text>
        {page.items.map((item) => (
          <View key={item.title} style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardBody}>{item.body}</Text>
            </View>
            <Text style={styles.cardMeta}>{item.meta}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { ...typography.headline, color: colors.ink },
  intro: { ...typography.body, color: colors.muted },
  card: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
  },
  cardTitle: { ...typography.label, color: colors.ink },
  cardBody: { ...typography.caption, color: colors.muted, marginTop: 4 },
  cardMeta: { ...typography.caption, color: colors.primary, fontWeight: '600' },
})

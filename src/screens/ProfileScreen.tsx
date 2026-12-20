import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useAuth } from '../auth/AuthContext'
import { PrimaryButton, SecondaryButton } from '../components/ui'
import { user as demoUser } from '../data'
import type { RootStackParamList } from '../navigation/types'
import { colors, radius, spacing, typography } from '../theme'

type ProfileRoute =
  | 'Notifications'
  | 'OrderHistory'
  | 'CityRides'
  | 'SavedPlaces'
  | 'Safety'
  | 'Help'
  | 'Settings'
  | 'EditProfile'
  | 'PaymentMethods'
  | 'Promos'
  | 'DriverWelcome'

const primaryLinks: {
  icon: keyof typeof Ionicons.glyphMap
  label: string
  route: ProfileRoute
}[] = [
  { icon: 'person-outline', label: 'Personal info', route: 'EditProfile' },
  { icon: 'notifications-outline', label: 'Notifications', route: 'Notifications' },
  { icon: 'receipt-outline', label: 'Order history', route: 'OrderHistory' },
  { icon: 'card-outline', label: 'Payment methods', route: 'PaymentMethods' },
  { icon: 'pricetag-outline', label: 'Promos', route: 'Promos' },
  { icon: 'map-outline', label: 'City rides', route: 'CityRides' },
  { icon: 'bookmark-outline', label: 'Saved places', route: 'SavedPlaces' },
  { icon: 'shield-checkmark-outline', label: 'Safety', route: 'Safety' },
]

const secondaryLinks: {
  icon: keyof typeof Ionicons.glyphMap
  label: string
  route: ProfileRoute
}[] = [
  { icon: 'car-outline', label: 'Become a driver', route: 'DriverWelcome' },
  { icon: 'help-circle-outline', label: 'Help & support', route: 'Help' },
  { icon: 'settings-outline', label: 'Settings', route: 'Settings' },
]

export function ProfileScreen() {
  const insets = useSafeAreaInsets()
  const { user, signOut } = useAuth()
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()

  const displayName = user?.name ?? 'Guest rider'
  const displayPhone = user?.phone ?? 'Sign in to sync trips'
  const initials = displayName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={{
        paddingTop: insets.top + spacing.lg,
        paddingBottom: insets.bottom + spacing.xl,
        paddingHorizontal: spacing.lg,
        gap: spacing.lg,
      }}
    >
      <Text style={styles.title}>Profile</Text>

      <View style={styles.hero}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials || 'JR'}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{displayName}</Text>
          <Text style={styles.meta}>
            {demoUser.city} · {displayPhone}
          </Text>
        </View>
      </View>

      {user ? null : (
        <View style={styles.authBox}>
          <Text style={styles.authTitle}>Ride with your account</Text>
          <Text style={styles.authSub}>Save trips, payments, and preferred places across devices.</Text>
          <PrimaryButton label="Sign up" onPress={() => navigation.navigate('SignUp')} />
          <SecondaryButton label="Sign in" onPress={() => navigation.navigate('SignIn')} />
        </View>
      )}

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{user ? demoUser.rating : '—'}</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{user ? demoUser.trips : 0}</Text>
          <Text style={styles.statLabel}>Trips</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>EN</Text>
          <Text style={styles.statLabel}>Language</Text>
        </View>
      </View>

      <View>
        <Text style={styles.sectionLabel}>Your account</Text>
        <View style={styles.menu}>
          {primaryLinks.map((item, index) => (
            <Pressable
              key={item.label}
              style={[styles.menuRow, index === primaryLinks.length - 1 && styles.menuRowLast]}
              onPress={() => navigation.navigate(item.route)}
            >
              <Ionicons name={item.icon} size={22} color={colors.primary} />
              <Text style={styles.menuText}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.muted} />
            </Pressable>
          ))}
        </View>
      </View>

      <View>
        <Text style={styles.sectionLabel}>More</Text>
        <View style={styles.menu}>
          {secondaryLinks.map((item, index) => (
            <Pressable
              key={item.label}
              style={[styles.menuRow, index === secondaryLinks.length - 1 && styles.menuRowLast]}
              onPress={() => navigation.navigate(item.route)}
            >
              <Ionicons name={item.icon} size={22} color={colors.primary} />
              <Text style={styles.menuText}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.muted} />
            </Pressable>
          ))}
        </View>
      </View>

      {user ? (
        <SecondaryButton
          label="Sign out"
          onPress={() => {
            signOut()
            navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] })
          }}
        />
      ) : null}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  title: { ...typography.display, fontSize: 32, color: colors.ink },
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
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { ...typography.title, color: colors.pink },
  name: { ...typography.title, color: colors.ink },
  meta: { ...typography.caption, color: colors.muted, marginTop: 4 },
  authBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  authTitle: { ...typography.headline, color: colors.ink },
  authSub: { ...typography.body, color: colors.muted, marginBottom: spacing.sm },
  stats: { flexDirection: 'row', gap: spacing.sm },
  stat: {
    flex: 1,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: 'center',
  },
  statValue: { ...typography.title, color: colors.primaryDark },
  statLabel: { ...typography.caption, color: colors.muted, marginTop: 2 },
  sectionLabel: {
    ...typography.caption,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: spacing.sm,
  },
  menu: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  menuRowLast: { borderBottomWidth: 0 },
  menuText: { ...typography.body, color: colors.ink, flex: 1 },
})

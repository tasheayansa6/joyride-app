import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { trips } from '../data'
import type { RootStackParamList } from '../navigation/types'
import { colors, radius, spacing, typography } from '../theme'

export function ActivityScreen() {
  const insets = useSafeAreaInsets()
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={{
        paddingTop: insets.top + spacing.lg,
        paddingBottom: insets.bottom + spacing.xl,
        paddingHorizontal: spacing.lg,
      }}
    >
      <Text style={styles.title}>Activity</Text>
      <Text style={styles.sub}>Your recent Joy Ride trips</Text>

      {trips.map((trip) => (
        <Pressable
          key={trip.id}
          style={styles.card}
          onPress={() =>
            navigation.navigate('TripDetail', {
              from: trip.from,
              to: trip.to,
              when: trip.when,
              priceEtb: trip.priceEtb,
              type: trip.type,
              status: trip.status,
            })
          }
        >
          <View style={styles.icon}>
            <Ionicons name="navigate" size={20} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.route}>
              {trip.from} → {trip.to}
            </Text>
            <Text style={styles.meta}>
              {trip.when} · {trip.type}
            </Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.price}>ETB {trip.priceEtb}</Text>
            <Text style={styles.status}>{trip.status}</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  title: { ...typography.display, fontSize: 32, color: colors.ink },
  sub: { ...typography.body, color: colors.muted, marginBottom: spacing.lg, marginTop: 4 },
  card: {
    flexDirection: 'row',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: spacing.sm,
    alignItems: 'center',
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  route: { ...typography.label, color: colors.ink },
  meta: { ...typography.caption, color: colors.muted, marginTop: 2 },
  price: { ...typography.label, color: colors.ink },
  status: { ...typography.caption, color: colors.primary, marginTop: 2 },
})

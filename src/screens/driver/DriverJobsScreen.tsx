import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { RootStackParamList } from '../../navigation/types'
import { colors, radius, spacing, typography } from '../../theme'

const jobs = [
  { id: '1', route: 'Bole → Airport', meta: '3.8 km · Comfort', fare: 'ETB 265' },
  { id: '2', route: 'CMC → Mexico', meta: '6.1 km · Economy', fare: 'ETB 210' },
  { id: '3', route: 'Piassa → Sarbet', meta: '4.2 km · XL', fare: 'ETB 380' },
]

export function DriverJobsScreen() {
  const insets = useSafeAreaInsets()
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.lg, gap: spacing.md }}
    >
      <Text style={styles.h1}>Jobs</Text>
      <Text style={styles.sub}>Nearby requests in Addis Ababa.</Text>
      {jobs.map((job) => (
        <Pressable key={job.id} style={styles.card} onPress={() => navigation.navigate('DriverJob')}>
          <Text style={styles.route}>{job.route}</Text>
          <Text style={styles.meta}>{job.meta}</Text>
          <Text style={styles.fare}>{job.fare}</Text>
        </Pressable>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  h1: { ...typography.display, fontSize: 32, color: colors.ink },
  sub: { ...typography.body, color: colors.muted, marginTop: -8 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
    gap: 4,
  },
  route: { ...typography.headline, color: colors.ink },
  meta: { ...typography.caption, color: colors.muted },
  fare: { ...typography.title, color: colors.primary, marginTop: 4 },
})

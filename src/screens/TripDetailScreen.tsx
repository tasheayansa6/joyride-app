import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { StackHeader } from '../components/StackHeader'
import { PrimaryButton, SecondaryButton } from '../components/ui'
import type { RootStackParamList } from '../navigation/types'
import { colors, radius, spacing, typography } from '../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'TripDetail'>

export function TripDetailScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets()
  const { from, to, when, priceEtb, type, status } = route.params

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StackHeader title="Receipt" onBack={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.md,
        }}
      >
        <View style={styles.card}>
          <Text style={styles.status}>{status}</Text>
          <Text style={styles.route}>
            {from} → {to}
          </Text>
          <Text style={styles.meta}>
            {when} · {type}
          </Text>
        </View>
        <View style={styles.card}>
          <Row label="Fare" value={`ETB ${priceEtb}`} />
          <Row label="Tip" value="ETB 20" />
          <Row label="Joy Credits" value="− ETB 0" />
          <Row label="Total" value={`ETB ${priceEtb + 20}`} bold />
        </View>
        <View style={styles.card}>
          <Text style={styles.section}>Driver</Text>
          <Text style={styles.body}>Dawit T. · Toyota Corolla · AA-3-XXXX</Text>
          <Text style={styles.meta}>Rated 4.97 · Paid via TeleBirr</Text>
        </View>
        <PrimaryButton
          label="Book again"
          onPress={() =>
            navigation.navigate('SelectRide', { pickup: from, destination: to })
          }
        />
        <SecondaryButton label="Help with this trip" onPress={() => navigation.navigate('Help')} />
      </ScrollView>
    </View>
  )
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.body, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.body, bold && styles.bold]}>{value}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
    gap: 6,
  },
  status: { ...typography.caption, color: colors.ok, fontWeight: '700', textTransform: 'uppercase' },
  route: { ...typography.title, color: colors.ink },
  meta: { ...typography.caption, color: colors.muted },
  section: { ...typography.caption, color: colors.muted, textTransform: 'uppercase', letterSpacing: 0.6 },
  body: { ...typography.body, color: colors.ink },
  bold: { fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
})

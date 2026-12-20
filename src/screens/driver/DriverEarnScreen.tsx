import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { PrimaryButton, SecondaryButton } from '../../components/ui'
import type { RootStackParamList } from '../../navigation/types'
import { colors, radius, spacing, typography } from '../../theme'

export function DriverEarnScreen() {
  const insets = useSafeAreaInsets()
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.lg, gap: spacing.md }}
    >
      <Text style={styles.h1}>Earnings</Text>
      <View style={styles.hero}>
        <Text style={styles.tiny}>This week</Text>
        <Text style={styles.amount}>ETB 8,640</Text>
        <Text style={styles.tiny}>32 trips · 18h online</Text>
      </View>
      <PrimaryButton label="Cash out to TeleBirr" onPress={() => navigation.navigate('DriverCashOut')} />
      <SecondaryButton label="Payout history" onPress={() => navigation.navigate('DriverPayouts')} />
      <Text style={styles.label}>Breakdown</Text>
      <View style={styles.card}>
        <Row k="Fares" v="ETB 7,900" />
        <Row k="Tips" v="ETB 740" />
        <Row k="Bonuses" v="ETB 0" />
      </View>
    </ScrollView>
  )
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.k}>{k}</Text>
      <Text style={styles.v}>{v}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  h1: { ...typography.display, fontSize: 32, color: colors.ink },
  hero: {
    backgroundColor: colors.ink,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: 6,
  },
  tiny: { ...typography.caption, color: '#caa' },
  amount: { ...typography.display, color: colors.lime },
  label: { ...typography.caption, color: colors.muted, textTransform: 'uppercase', letterSpacing: 0.6 },
  card: { backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.line },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  k: { ...typography.body, color: colors.ink },
  v: { ...typography.label, color: colors.ink },
})

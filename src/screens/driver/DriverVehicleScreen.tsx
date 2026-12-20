import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { StackHeader } from '../../components/StackHeader'
import { SecondaryButton } from '../../components/ui'
import type { RootStackParamList } from '../../navigation/types'
import { colors, radius, spacing, typography } from '../../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'DriverVehicle'>

export function DriverVehicleScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()
  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StackHeader title="Vehicle" onBack={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.md,
        }}
      >
        <View style={styles.card}>
          <Text style={styles.label}>Primary</Text>
          <Text style={styles.title}>Toyota Corolla 2018</Text>
          <Text style={styles.meta}>Plate AA-4521 · Silver · Comfort</Text>
        </View>
        <View style={styles.card}>
          <Row k="Seats" v="4" />
          <Row k="Color" v="Silver" />
          <Row k="Inspection" v="Valid · May 2027" />
          <Row k="Insurance" v="Upload needed" />
        </View>
        <SecondaryButton label="Update documents" onPress={() => navigation.navigate('DriverDocs')} />
      </ScrollView>
    </View>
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
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
    gap: 4,
  },
  label: { ...typography.caption, color: colors.primary, textTransform: 'uppercase', letterSpacing: 0.6 },
  title: { ...typography.title, color: colors.ink },
  meta: { ...typography.caption, color: colors.muted },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  k: { ...typography.body, color: colors.muted },
  v: { ...typography.label, color: colors.ink },
})

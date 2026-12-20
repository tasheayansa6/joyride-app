import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { PrimaryButton } from '../../components/ui'
import type { RootStackParamList } from '../../navigation/types'
import { colors, radius, spacing, typography } from '../../theme'

const docs = [
  { name: 'National ID', status: 'Done' },
  { name: 'Driver license', status: 'Done' },
  { name: 'Vehicle photos', status: 'Needed' },
  { name: 'Insurance', status: 'Needed' },
]

export function DriverDocsScreen() {
  const insets = useSafeAreaInsets()
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.lg, gap: spacing.md }}
    >
      <Text style={styles.h1}>Finish setup</Text>
      <Text style={styles.sub}>Required to go online in Addis Ababa.</Text>
      <View style={styles.card}>
        {docs.map((d) => (
          <View key={d.name} style={styles.row}>
            <Text style={styles.name}>{d.name}</Text>
            <Text style={[styles.badge, d.status === 'Done' ? styles.ok : styles.warn]}>{d.status}</Text>
          </View>
        ))}
      </View>
      <PrimaryButton
        label="Go online"
        onPress={() => {
          Alert.alert('Submitted', 'KYC queued for admin review. You can go online in demo mode.')
          navigation.replace('DriverTabs')
        }}
      />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  h1: { ...typography.display, fontSize: 32, color: colors.ink },
  sub: { ...typography.body, color: colors.muted },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  name: { ...typography.body, color: colors.ink },
  badge: { ...typography.caption, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  ok: { backgroundColor: '#e8f8f1', color: colors.ok },
  warn: { backgroundColor: '#fff4e0', color: colors.warning },
})

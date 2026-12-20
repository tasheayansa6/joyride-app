import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { StackHeader } from '../components/StackHeader'
import { PrimaryButton } from '../components/ui'
import type { RootStackParamList } from '../navigation/types'
import { colors, radius, spacing, typography } from '../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'PaymentMethods'>

const methods = [
  { id: '1', name: 'TeleBirr', detail: '•••• 8842', default: true },
  { id: '2', name: 'Commercial Bank of Ethiopia', detail: '•••• 1209', default: false },
  { id: '3', name: 'Cash', detail: 'Pay driver in ETB', default: false },
]

export function PaymentMethodsScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StackHeader title="Payment methods" onBack={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.sm,
        }}
      >
        {methods.map((m) => (
          <Pressable
            key={m.id}
            style={styles.card}
            onPress={() => Alert.alert(m.name, m.default ? 'Default for rides.' : 'Set as default in a later build.')}
          >
            <Ionicons name="card-outline" size={22} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{m.name}</Text>
              <Text style={styles.detail}>{m.detail}</Text>
            </View>
            {m.default ? <Text style={styles.badge}>Default</Text> : null}
          </Pressable>
        ))}
        <PrimaryButton
          label="Add TeleBirr"
          onPress={() => Alert.alert('Add method', 'Demo: TeleBirr link flow.')}
        />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
  },
  name: { ...typography.label, color: colors.ink },
  detail: { ...typography.caption, color: colors.muted, marginTop: 2 },
  badge: {
    ...typography.caption,
    color: colors.ok,
    fontWeight: '700',
    backgroundColor: colors.okSoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
})

import { useState } from 'react'
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { StackHeader } from '../components/StackHeader'
import { Field, PrimaryButton } from '../components/ui'
import type { RootStackParamList } from '../navigation/types'
import { colors, radius, spacing, typography } from '../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'Promos'>

export function PromoScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()
  const [code, setCode] = useState('')

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StackHeader title="Promos" onBack={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.md,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <Field label="Promo code" value={code} onChangeText={setCode} placeholder="e.g. ADDIS20" autoCapitalize="characters" />
        <PrimaryButton
          label="Apply"
          disabled={!code.trim()}
          onPress={() => {
            Alert.alert('Applied', `${code.toUpperCase()} · ETB 20 off your next Comfort ride.`)
            navigation.goBack()
          }}
        />
        <View style={styles.card}>
          <Text style={styles.title}>Active</Text>
          <Text style={styles.body}>NEWCOMER · ETB 50 off first XL</Text>
          <Text style={styles.meta}>Expires in 7 days</Text>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  card: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: 4,
  },
  title: { ...typography.caption, color: colors.primary, textTransform: 'uppercase', letterSpacing: 0.6 },
  body: { ...typography.headline, color: colors.ink },
  meta: { ...typography.caption, color: colors.muted },
})

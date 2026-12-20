import { useState } from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { StackHeader } from '../../components/StackHeader'
import { Field, PrimaryButton } from '../../components/ui'
import type { RootStackParamList } from '../../navigation/types'
import { colors, spacing, typography } from '../../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'DriverApply'>

export function DriverApplyScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('Addis Ababa')
  const [vehicle, setVehicle] = useState('')

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StackHeader title="Apply to drive" onBack={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.md,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.intro}>Same KYC checklist admin reviews. Finish docs after you apply.</Text>
        <Field label="Full name" value={name} onChangeText={setName} />
        <Field label="Mobile" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <Field label="City" value={city} onChangeText={setCity} />
        <Field label="Vehicle" value={vehicle} onChangeText={setVehicle} placeholder="Toyota Corolla · year" />
        <PrimaryButton
          label="Continue to documents"
          disabled={!name.trim() || !phone.trim()}
          onPress={() => navigation.replace('DriverDocs')}
        />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  intro: { ...typography.body, color: colors.muted },
})

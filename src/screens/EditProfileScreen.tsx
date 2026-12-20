import { useState } from 'react'
import { Alert, ScrollView, StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { useAuth } from '../auth/AuthContext'
import { StackHeader } from '../components/StackHeader'
import { Field, PrimaryButton } from '../components/ui'
import { user as demoUser } from '../data'
import type { RootStackParamList } from '../navigation/types'
import { colors, spacing } from '../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'EditProfile'>

export function EditProfileScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()
  const { user } = useAuth()
  const [name, setName] = useState(user?.name ?? demoUser.name)
  const [phone, setPhone] = useState(user?.phone ?? demoUser.phone)
  const [email, setEmail] = useState('selam@example.com')

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StackHeader title="Personal info" onBack={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.md,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <Field label="Full name" value={name} onChangeText={setName} />
        <Field label="Mobile" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <Field label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <PrimaryButton
          label="Save"
          onPress={() => {
            Alert.alert('Saved', 'Profile updated for this demo.')
            navigation.goBack()
          }}
        />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
})

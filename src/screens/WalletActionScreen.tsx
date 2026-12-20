import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { PrimaryButton } from '../components/ui'
import type { RootStackParamList } from '../navigation/types'
import { colors, radius, spacing, typography } from '../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'AddFunds' | 'SendFunds'>

const amounts = [100, 250, 500, 1000]

export function WalletActionScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets()
  const isSend = route.name === 'SendFunds'
  const [amount, setAmount] = useState('250')
  const [phone, setPhone] = useState('')
  const [done, setDone] = useState(false)

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" onPress={() => navigation.goBack()} style={styles.back}>
          <Ionicons name="arrow-back" size={22} color={colors.ink} />
        </Pressable>
        <Text style={styles.headerTitle}>{isSend ? 'Send' : 'Add funds'}</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.md,
        }}
        keyboardShouldPersistTaps="handled"
      >
        {done ? (
          <View style={styles.doneCard}>
            <Text style={styles.doneTitle}>{isSend ? 'Sent' : 'Added'}</Text>
            <Text style={styles.doneBody}>
              Demo only — ETB {amount || '0'} {isSend ? `to ${phone || 'contact'}` : 'via TeleBirr'}.
            </Text>
            <PrimaryButton label="Back to wallet" onPress={() => navigation.goBack()} />
          </View>
        ) : (
          <>
            <Text style={styles.intro}>
              {isSend
                ? 'Send Joy Credits or wallet balance to another rider in ETB.'
                : 'Top up with TeleBirr or CBE Birr. Fares stay in Ethiopian Birr.'}
            </Text>
            {isSend ? (
              <View style={styles.field}>
                <Text style={styles.label}>Phone</Text>
                <TextInput
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="+251 9…"
                  placeholderTextColor={colors.muted}
                  keyboardType="phone-pad"
                  style={styles.input}
                />
              </View>
            ) : null}
            <View style={styles.field}>
              <Text style={styles.label}>Amount (ETB)</Text>
              <TextInput
                value={amount}
                onChangeText={setAmount}
                keyboardType="number-pad"
                style={styles.input}
              />
            </View>
            <View style={styles.chips}>
              {amounts.map((n) => (
                <Pressable
                  key={n}
                  onPress={() => setAmount(String(n))}
                  style={[styles.chip, amount === String(n) && styles.chipOn]}
                >
                  <Text style={[styles.chipText, amount === String(n) && styles.chipTextOn]}>{n}</Text>
                </Pressable>
              ))}
            </View>
            <PrimaryButton
              label={isSend ? 'Send ETB' : 'Add with TeleBirr'}
              onPress={() => setDone(true)}
              disabled={isSend ? !phone.trim() || !amount.trim() : !amount.trim()}
            />
          </>
        )}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  back: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { ...typography.headline, color: colors.ink },
  intro: { ...typography.body, color: colors.muted },
  field: { gap: spacing.sm },
  label: {
    ...typography.caption,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  input: {
    minHeight: 56,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    ...typography.body,
    color: colors.ink,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  chipOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  chipText: { ...typography.label, color: colors.ink },
  chipTextOn: { color: colors.white },
  doneCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.lg,
    gap: spacing.md,
  },
  doneTitle: { ...typography.title, color: colors.ink },
  doneBody: { ...typography.body, color: colors.muted },
})

import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { StackHeader } from '../components/StackHeader'
import type { RootStackParamList } from '../navigation/types'
import { colors, radius, spacing, typography } from '../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>

const langs = ['English', 'አማርኛ', 'Afaan Oromoo', 'ትግርኛ'] as const

export function SettingsScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()
  const [trips, setTrips] = useState(true)
  const [promos, setPromos] = useState(true)
  const [safety, setSafety] = useState(true)
  const [lang, setLang] = useState<(typeof langs)[number]>('English')

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StackHeader title="Settings" onBack={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.lg,
        }}
      >
        <View>
          <Text style={styles.section}>Language</Text>
          <View style={styles.card}>
            {langs.map((l) => (
              <Pressable key={l} style={styles.row} onPress={() => setLang(l)}>
                <Text style={styles.rowText}>{l}</Text>
                <Text style={styles.check}>{lang === l ? '●' : ''}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <View>
          <Text style={styles.section}>Notifications</Text>
          <View style={styles.card}>
            <ToggleRow label="Trip updates" value={trips} onChange={setTrips} />
            <ToggleRow label="Promos" value={promos} onChange={setPromos} />
            <ToggleRow label="Safety alerts" value={safety} onChange={setSafety} />
          </View>
        </View>
        <View style={styles.card}>
          <Text style={styles.brand}>Brand</Text>
          <Text style={styles.meta}>Green #0A8F3C · Yellow #F5C518 · Plus Jakarta style</Text>
        </View>
      </ScrollView>
    </View>
  )
}

function ToggleRow({
  label,
  value,
  onChange,
}: {
  label: string
  value: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowText}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: colors.line, true: colors.primarySoft }}
        thumbColor={value ? colors.primary : '#f4f3f4'}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  section: {
    ...typography.caption,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: spacing.sm,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  rowText: { ...typography.body, color: colors.ink },
  check: { color: colors.primary, fontSize: 16 },
  brand: { ...typography.headline, color: colors.ink, padding: spacing.md, paddingBottom: 4 },
  meta: { ...typography.caption, color: colors.muted, paddingHorizontal: spacing.md, paddingBottom: spacing.md },
})

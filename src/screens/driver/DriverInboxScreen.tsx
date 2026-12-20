import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { StackHeader } from '../../components/StackHeader'
import type { RootStackParamList } from '../../navigation/types'
import { colors, radius, spacing, typography } from '../../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'DriverInbox'>

const messages = [
  { title: 'Peak bonus · Bole', body: 'ETB +40 per trip until 8 PM', when: 'Now' },
  { title: 'KYC reminder', body: 'Upload insurance to stay online', when: '2h ago' },
  { title: 'Airport queue', body: 'T2 wait times are short', when: 'Yesterday' },
]

export function DriverInboxScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()
  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StackHeader title="Inbox" onBack={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.sm,
        }}
      >
        {messages.map((m) => (
          <View key={m.title} style={styles.card}>
            <Text style={styles.title}>{m.title}</Text>
            <Text style={styles.body}>{m.body}</Text>
            <Text style={styles.meta}>{m.when}</Text>
          </View>
        ))}
      </ScrollView>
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
  title: { ...typography.headline, color: colors.ink },
  body: { ...typography.body, color: colors.muted },
  meta: { ...typography.caption, color: colors.primary, marginTop: 4 },
})

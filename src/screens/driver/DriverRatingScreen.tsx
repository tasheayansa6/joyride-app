import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { StackHeader } from '../../components/StackHeader'
import type { RootStackParamList } from '../../navigation/types'
import { colors, radius, spacing, typography } from '../../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'DriverRating'>

const feedback = [
  { title: 'Clean car', body: 'Great ride to the airport', when: 'Today' },
  { title: 'Safe driving', body: 'Smooth pickup in Bole', when: 'Yesterday' },
  { title: 'Friendly', body: 'Helped with luggage', when: 'Mon' },
]

export function DriverRatingScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()
  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StackHeader title="Rating" onBack={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.md,
        }}
      >
        <View style={styles.hero}>
          <Text style={styles.score}>4.97</Text>
          <Text style={styles.meta}>128 ratings · last 30 days</Text>
        </View>
        {feedback.map((f) => (
          <View key={f.title + f.when} style={styles.card}>
            <Text style={styles.title}>{f.title}</Text>
            <Text style={styles.body}>{f.body}</Text>
            <Text style={styles.meta}>{f.when}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  hero: {
    backgroundColor: colors.ink,
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    gap: 4,
  },
  score: { ...typography.display, color: colors.lime, fontSize: 48 },
  meta: { ...typography.caption, color: colors.muted },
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
})

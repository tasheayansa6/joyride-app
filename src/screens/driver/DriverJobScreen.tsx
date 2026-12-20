import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { RootStackParamList } from '../../navigation/types'
import { colors, radius, spacing, typography } from '../../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'DriverJob'>

export function DriverJobScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()
  return (
    <View style={[styles.root, { paddingBottom: insets.bottom + spacing.lg }]}>
      <View style={styles.map} />
      <View style={styles.sheet}>
        <Text style={styles.eyebrow}>NEW RIDE · 12s to accept</Text>
        <Text style={styles.title}>Bole → Airport</Text>
        <Text style={styles.meta}>3.8 km · 11 min · Comfort</Text>
        <Text style={styles.price}>ETB 265</Text>
        <View style={styles.row}>
          <Pressable style={styles.ghost} onPress={() => navigation.goBack()}>
            <Text style={styles.ghostText}>Decline</Text>
          </Pressable>
          <Pressable style={styles.accept} onPress={() => navigation.replace('DriverActiveTrip')}>
            <Text style={styles.acceptText}>Accept</Text>
          </Pressable>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.map, justifyContent: 'flex-end' },
  map: { flex: 1 },
  sheet: {
    backgroundColor: colors.ink,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  eyebrow: { ...typography.caption, color: colors.lime, letterSpacing: 0.8 },
  title: { ...typography.display, fontSize: 28, color: colors.white },
  meta: { ...typography.body, color: colors.mutedOnDark },
  price: { ...typography.display, color: colors.lime, marginVertical: spacing.sm },
  row: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.sm },
  ghost: {
    flex: 1,
    height: 52,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostText: { ...typography.label, color: colors.white },
  accept: {
    flex: 1,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.lime,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptText: { ...typography.label, color: colors.ink, fontSize: 16 },
})

import type { ReactNode } from 'react'
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { RootStackParamList } from '../navigation/types'
import { colors, radius, spacing, typography } from '../theme'

type Props = NativeStackScreenProps<RootStackParamList, 'Safety'>

const STICKER = colors.lime

const protections: {
  title: string
  icon: keyof typeof Ionicons.glyphMap
  iconColor: string
}[] = [
  {
    title: 'Proactive safety support',
    icon: 'shield-checkmark',
    iconColor: '#2F6FED',
  },
  {
    title: 'Drivers verification',
    icon: 'card',
    iconColor: colors.ink,
  },
  {
    title: 'Protecting your privacy',
    icon: 'call',
    iconColor: colors.ink,
  },
  {
    title: 'Staying safe on every ride',
    icon: 'car-sport',
    iconColor: colors.ink,
  },
  {
    title: 'Accidents: Steps to take',
    icon: 'warning',
    iconColor: '#F5A524',
  },
]

function Sticker({ children }: { children: ReactNode }) {
  return (
    <View style={styles.stickerWrap}>
      <View style={[styles.stickerBlob, styles.stickerBlobA]} />
      <View style={[styles.stickerBlob, styles.stickerBlobB]} />
      <View style={[styles.stickerBlob, styles.stickerBlobC]} />
      <View style={styles.stickerCore}>{children}</View>
    </View>
  )
}

export function SafetyScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets()

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => navigation.goBack()}
          style={styles.headerBtn}
        >
          <Ionicons name="menu" size={26} color={colors.ink} />
        </Pressable>
        <Text style={styles.headerTitle}>Safety</Text>
        <View style={styles.headerBtn} />
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: spacing.md,
          paddingTop: spacing.md,
          paddingBottom: insets.bottom + spacing.xl,
          gap: spacing.md,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.actionsRow}>
          <Pressable style={styles.actionCard} accessibilityRole="button">
            <Ionicons name="chatbubble-ellipses-outline" size={30} color={colors.ink} />
            <Text style={styles.actionLabel}>Support</Text>
          </Pressable>
          <Pressable style={styles.actionCard} accessibilityRole="button">
            <Ionicons name="person-add-outline" size={30} color={colors.ink} />
            <Text style={styles.actionLabel}>Emergency{'\n'}contacts</Text>
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Call emergency 112"
          onPress={() => Linking.openURL('tel:112')}
          style={({ pressed }) => [styles.emergencyBtn, pressed && { opacity: 0.92 }]}
        >
          <Ionicons name="notifications" size={22} color={colors.white} />
          <Text style={styles.emergencyText}>Call 112</Text>
        </Pressable>

        <Text style={styles.sectionTitle}>How you&apos;re protected</Text>

        <View style={styles.grid}>
          {protections.map((item) => (
            <Pressable key={item.title} style={styles.protectCard} accessibilityRole="button">
              <Text style={styles.protectTitle}>{item.title}</Text>
              <Sticker>
                <Ionicons name={item.icon} size={30} color={item.iconColor} />
              </Sticker>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  headerBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...typography.title,
    fontSize: 22,
    fontWeight: '700',
    color: colors.ink,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  actionCard: {
    flex: 1,
    backgroundColor: colors.canvas,
    borderRadius: 18,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 118,
  },
  actionLabel: {
    ...typography.label,
    color: colors.ink,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '600',
  },
  emergencyBtn: {
    height: 58,
    borderRadius: 16,
    backgroundColor: colors.danger,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  emergencyText: {
    ...typography.label,
    color: colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  sectionTitle: {
    ...typography.title,
    fontSize: 22,
    fontWeight: '700',
    color: colors.ink,
    marginTop: spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  protectCard: {
    width: '47.2%',
    flexGrow: 1,
    minHeight: 158,
    backgroundColor: colors.canvas,
    borderRadius: 18,
    padding: spacing.md,
    justifyContent: 'space-between',
  },
  protectTitle: {
    ...typography.headline,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: colors.ink,
    paddingRight: 4,
  },
  stickerWrap: {
    alignSelf: 'flex-end',
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stickerBlob: {
    position: 'absolute',
    backgroundColor: STICKER,
  },
  stickerBlobA: {
    width: 52,
    height: 52,
    borderRadius: 18,
    transform: [{ rotate: '-8deg' }],
  },
  stickerBlobB: {
    width: 44,
    height: 44,
    borderRadius: 14,
    top: 14,
    left: 16,
    transform: [{ rotate: '18deg' }],
  },
  stickerBlobC: {
    width: 36,
    height: 36,
    borderRadius: 12,
    top: 4,
    left: 22,
    transform: [{ rotate: '-22deg' }],
  },
  stickerCore: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: STICKER,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '4deg' }],
  },
})

import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useNavigation } from '@react-navigation/native'
import { colors, radius, spacing, typography } from '../../theme'
import type { RootStackParamList } from '../../navigation/types'

export function DriverHomeScreen() {
  const insets = useSafeAreaInsets()
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  const [online, setOnline] = useState(true)

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.map}>
        <View style={[styles.onlinePill, !online && styles.offlinePill]}>
          <Text style={[styles.onlineDot, !online && styles.offlineDot]}>●</Text>
          <Text style={[styles.onlineText, !online && styles.offlineText]}>
            {online ? 'Online' : 'Offline'}
          </Text>
        </View>
        <Pressable style={styles.inbox} onPress={() => navigation.navigate('DriverInbox')}>
          <Text style={styles.inboxText}>Inbox</Text>
        </Pressable>
        <View style={styles.pin} />
      </View>
      <View style={[styles.sheet, { paddingBottom: insets.bottom + 8 }]}>
        <View style={styles.row}>
          <View>
            <Text style={styles.title}>{online ? "You're online" : "You're offline"}</Text>
            <Text style={styles.muted}>{online ? 'Bole · demand high' : 'Go online to see jobs'}</Text>
          </View>
          <Pressable
            style={[styles.limeChip, !online && styles.offlineChip]}
            onPress={() => setOnline((v) => !v)}
          >
            <Text style={styles.limeChipText}>{online ? 'Online' : 'Go online'}</Text>
          </Pressable>
        </View>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statVal}>ETB 1.2k</Text>
            <Text style={styles.statLbl}>Today</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statVal}>7</Text>
            <Text style={styles.statLbl}>Trips</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statVal}>4.97</Text>
            <Text style={styles.statLbl}>Rating</Text>
          </View>
        </View>
        {online ? (
          <Pressable style={styles.job} onPress={() => navigation.navigate('DriverJob')}>
            <Text style={styles.jobEyebrow}>NEW RIDE · TAP TO REVIEW</Text>
            <Text style={styles.jobTitle}>Bole → Airport</Text>
            <Text style={styles.jobMeta}>3.8 km · Comfort · ETB 265</Text>
          </Pressable>
        ) : (
          <Pressable style={styles.jobMuted} onPress={() => setOnline(true)}>
            <Text style={styles.jobTitleDark}>Tap to go online</Text>
            <Text style={styles.jobMetaDark}>Jobs appear when you are available</Text>
          </Pressable>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  map: { flex: 1, backgroundColor: colors.map, alignItems: 'center', justifyContent: 'center' },
  pin: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.pink,
  },
  onlinePill: {
    position: 'absolute',
    top: 16,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.okSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  offlinePill: { backgroundColor: colors.canvas },
  onlineDot: { color: colors.ok, fontSize: 10 },
  offlineDot: { color: colors.muted },
  onlineText: { ...typography.label, color: colors.ok },
  offlineText: { ...typography.label, color: colors.muted },
  inbox: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.line,
  },
  inboxText: { ...typography.label, color: colors.primary },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.md,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { ...typography.title, color: colors.ink },
  muted: { ...typography.caption, color: colors.muted, marginTop: 2 },
  limeChip: { backgroundColor: colors.lime, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999 },
  offlineChip: { backgroundColor: colors.primarySoft },
  limeChipText: { ...typography.label, color: colors.ink },
  stats: { flexDirection: 'row', gap: spacing.sm },
  stat: {
    flex: 1,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: 'center',
  },
  statVal: { ...typography.headline, color: colors.primaryDark },
  statLbl: { ...typography.caption, color: colors.muted, marginTop: 2 },
  job: {
    backgroundColor: colors.ink,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: 4,
  },
  jobMuted: {
    backgroundColor: colors.canvas,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: 4,
    borderWidth: 1,
    borderColor: colors.line,
  },
  jobEyebrow: { ...typography.caption, color: colors.lime, letterSpacing: 0.6 },
  jobTitle: { ...typography.title, color: colors.white },
  jobMeta: { ...typography.caption, color: colors.mutedOnDarkDim },
  jobTitleDark: { ...typography.title, color: colors.ink },
  jobMetaDark: { ...typography.caption, color: colors.muted },
})

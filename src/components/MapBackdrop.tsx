import { StyleSheet, Text, View } from 'react-native'
import { colors, radius, spacing, typography } from '../theme'

/** Stylized map canvas — redesign stand-in until native maps are wired. */
export function MapBackdrop({ label = 'Addis Ababa live map' }: { label?: string }) {
  return (
    <View style={styles.wrap} accessibilityLabel={label}>
      <View style={[styles.road, styles.roadH1]} />
      <View style={[styles.road, styles.roadH2]} />
      <View style={[styles.road, styles.roadV1]} />
      <View style={[styles.road, styles.roadV2]} />
      <View style={styles.blockA} />
      <View style={styles.blockB} />
      <View style={styles.blockC} />
      <View style={styles.pin}>
        <View style={styles.pinDot} />
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>Near you · Bole</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.map,
    overflow: 'hidden',
  },
  road: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  roadH1: { top: '28%', left: 0, right: 0, height: 10 },
  roadH2: { top: '62%', left: 0, right: 0, height: 8 },
  roadV1: { left: '34%', top: 0, bottom: 0, width: 10 },
  roadV2: { left: '68%', top: 0, bottom: 0, width: 8 },
  blockA: {
    position: 'absolute',
    top: '12%',
    left: '8%',
    width: '20%',
    height: '12%',
    borderRadius: radius.sm,
    backgroundColor: 'rgba(130,0,118,0.10)',
  },
  blockB: {
    position: 'absolute',
    top: '36%',
    left: '42%',
    width: '18%',
    height: '16%',
    borderRadius: radius.sm,
    backgroundColor: 'rgba(130,0,118,0.14)',
  },
  blockC: {
    position: 'absolute',
    top: '70%',
    left: '72%',
    width: '16%',
    height: '10%',
    borderRadius: radius.sm,
    backgroundColor: 'rgba(255,0,191,0.18)',
  },
  pin: {
    position: 'absolute',
    top: '46%',
    left: '48%',
    width: 28,
    height: 28,
    marginLeft: -14,
    marginTop: -14,
    borderRadius: 14,
    backgroundColor: colors.pink,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.white,
  },
  pinDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.white,
  },
  badge: {
    position: 'absolute',
    top: spacing.xxl + 8,
    alignSelf: 'center',
    left: spacing.lg,
    right: spacing.lg,
    marginHorizontal: 'auto',
    backgroundColor: colors.surface,
    borderRadius: radius.full,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  badgeText: {
    ...typography.label,
    color: colors.ink,
  },
})

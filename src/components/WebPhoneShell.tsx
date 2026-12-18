import { Platform, StyleSheet, View } from 'react-native'
import { colors, radius } from '../theme'

/** On web, frame the app like a phone so it matches joyride2 product feel. */
export function WebPhoneShell({ children }: { children: React.ReactNode }) {
  if (Platform.OS !== 'web') {
    return <>{children}</>
  }

  return (
    <View style={styles.page}>
      <View style={styles.phone}>{children}</View>
    </View>
  )
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.canvas,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  phone: {
    flex: 1,
    width: '100%',
    maxWidth: 430,
    maxHeight: 900,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.line,
    shadowColor: '#1D0C17',
    shadowOpacity: 0.14,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 12,
  },
})

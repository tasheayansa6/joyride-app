import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { PrimaryButton, SecondaryButton } from '../components/ui'
import { user } from '../data'
import type { RootStackParamList } from '../navigation/types'
import { colors, radius, spacing, typography } from '../theme'

export function WalletScreen() {
  const insets = useSafeAreaInsets()
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={{
        paddingTop: insets.top + spacing.lg,
        paddingBottom: insets.bottom + spacing.xl,
        paddingHorizontal: spacing.lg,
        gap: spacing.lg,
      }}
    >
      <Text style={styles.title}>Wallet</Text>
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Available balance</Text>
        <Text style={styles.balanceValue}>ETB {user.walletEtb.toLocaleString()}</Text>
        <Text style={styles.balanceHint}>Linked · TeleBirr & bank cards</Text>
      </View>

      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <PrimaryButton label="Add funds" onPress={() => navigation.navigate('AddFunds')} />
        </View>
        <View style={{ flex: 1 }}>
          <SecondaryButton label="Send" onPress={() => navigation.navigate('SendFunds')} />
        </View>
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Payment methods</Text>
        {['TeleBirr', 'Commercial Bank of Ethiopia', 'Cash'].map((method) => (
          <Pressable
            key={method}
            style={styles.method}
            onPress={() =>
              Alert.alert(method, 'Demo: manage this payment method in a later build.')
            }
          >
            <Text style={styles.methodText}>{method}</Text>
            <Text style={styles.methodAction}>Manage</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  title: { ...typography.display, fontSize: 32, color: colors.ink },
  balanceCard: {
    backgroundColor: colors.ink,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  balanceLabel: { ...typography.caption, color: 'rgba(255,255,255,0.7)' },
  balanceValue: { ...typography.display, color: colors.lime },
  balanceHint: { ...typography.caption, color: 'rgba(255,255,255,0.55)' },
  row: { flexDirection: 'row', gap: spacing.sm },
  panel: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
    gap: spacing.sm,
  },
  panelTitle: { ...typography.headline, color: colors.ink, marginBottom: spacing.xs },
  method: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  methodText: { ...typography.body, color: colors.ink },
  methodAction: { ...typography.label, color: colors.primary },
})

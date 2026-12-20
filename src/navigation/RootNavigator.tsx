import { ActivityIndicator, View } from 'react-native'
import { NavigationContainer, DefaultTheme } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { Ionicons } from '@expo/vector-icons'
import { useAuth } from '../auth/AuthContext'
import { HomeScreen } from '../screens/HomeScreen'
import { ActivityScreen } from '../screens/ActivityScreen'
import { WalletScreen } from '../screens/WalletScreen'
import { ProfileScreen } from '../screens/ProfileScreen'
import { SelectRideScreen } from '../screens/SelectRideScreen'
import { TripScreen } from '../screens/TripScreen'
import { RateTripScreen } from '../screens/RateTripScreen'
import { TripDetailScreen } from '../screens/TripDetailScreen'
import { ReserveScreen } from '../screens/ReserveScreen'
import { WelcomeScreen } from '../screens/WelcomeScreen'
import { SignInScreen } from '../screens/SignInScreen'
import { SignUpScreen } from '../screens/SignUpScreen'
import { ProfileSubScreen } from '../screens/profile/ProfileSubScreen'
import { SafetyScreen } from '../screens/SafetyScreen'
import { WalletActionScreen } from '../screens/WalletActionScreen'
import { EditProfileScreen } from '../screens/EditProfileScreen'
import { PaymentMethodsScreen } from '../screens/PaymentMethodsScreen'
import { PromoScreen } from '../screens/PromoScreen'
import { SettingsScreen } from '../screens/SettingsScreen'
import { DriverWelcomeScreen } from '../screens/driver/DriverWelcomeScreen'
import { DriverApplyScreen } from '../screens/driver/DriverApplyScreen'
import { DriverHomeScreen } from '../screens/driver/DriverHomeScreen'
import { DriverEarnScreen } from '../screens/driver/DriverEarnScreen'
import { DriverAccountScreen } from '../screens/driver/DriverAccountScreen'
import { DriverDocsScreen } from '../screens/driver/DriverDocsScreen'
import { DriverJobScreen } from '../screens/driver/DriverJobScreen'
import { DriverJobsScreen } from '../screens/driver/DriverJobsScreen'
import { DriverActiveTripScreen } from '../screens/driver/DriverActiveTripScreen'
import { DriverCashOutScreen } from '../screens/driver/DriverCashOutScreen'
import { DriverPayoutsScreen } from '../screens/driver/DriverPayoutsScreen'
import { DriverRatingScreen } from '../screens/driver/DriverRatingScreen'
import { DriverVehicleScreen } from '../screens/driver/DriverVehicleScreen'
import { DriverInboxScreen } from '../screens/driver/DriverInboxScreen'
import { colors } from '../theme'
import type { DriverTabParamList, RootStackParamList, TabParamList } from './types'

const Stack = createNativeStackNavigator<RootStackParamList>()
const Tab = createBottomTabNavigator<TabParamList>()
const DriverTab = createBottomTabNavigator<DriverTabParamList>()

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.canvas,
    primary: colors.primary,
    card: colors.surface,
    text: colors.ink,
    border: colors.line,
  },
}

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.line,
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarIcon: ({ color, size }) => {
          const map: Record<keyof TabParamList, keyof typeof Ionicons.glyphMap> = {
            Home: 'home',
            Activity: 'receipt-outline',
            Wallet: 'wallet-outline',
            Profile: 'person-outline',
          }
          return <Ionicons name={map[route.name as keyof TabParamList]} size={size} color={color} />
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Activity" component={ActivityScreen} />
      <Tab.Screen name="Wallet" component={WalletScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  )
}

function DriverTabs() {
  return (
    <DriverTab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.line,
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarIcon: ({ color, size }) => {
          const map: Record<keyof DriverTabParamList, keyof typeof Ionicons.glyphMap> = {
            DriverHome: 'speedometer-outline',
            DriverJobs: 'navigate-outline',
            DriverEarn: 'wallet-outline',
            DriverAccount: 'person-outline',
          }
          return <Ionicons name={map[route.name]} size={size} color={color} />
        },
      })}
    >
      <DriverTab.Screen name="DriverHome" component={DriverHomeScreen} options={{ title: 'Home' }} />
      <DriverTab.Screen name="DriverJobs" component={DriverJobsScreen} options={{ title: 'Jobs' }} />
      <DriverTab.Screen name="DriverEarn" component={DriverEarnScreen} options={{ title: 'Earn' }} />
      <DriverTab.Screen name="DriverAccount" component={DriverAccountScreen} options={{ title: 'Account' }} />
    </DriverTab.Navigator>
  )
}

export function RootNavigator() {
  const { user, ready } = useAuth()

  if (!ready) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.canvas }}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    )
  }

  return (
    <NavigationContainer theme={navTheme} key={user ? 'signed-in' : 'signed-out'}>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName={user ? 'Tabs' : 'Welcome'}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Tabs" component={Tabs} />
        <Stack.Screen name="SelectRide" component={SelectRideScreen} />
        <Stack.Screen name="Trip" component={TripScreen} />
        <Stack.Screen name="RateTrip" component={RateTripScreen} />
        <Stack.Screen name="TripDetail" component={TripDetailScreen} />
        <Stack.Screen name="Reserve" component={ReserveScreen} />
        <Stack.Screen name="SignIn" component={SignInScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Notifications" component={ProfileSubScreen} />
        <Stack.Screen name="OrderHistory" component={ProfileSubScreen} />
        <Stack.Screen name="CityRides" component={ProfileSubScreen} />
        <Stack.Screen name="SavedPlaces" component={ProfileSubScreen} />
        <Stack.Screen name="Safety" component={SafetyScreen} />
        <Stack.Screen name="Help" component={ProfileSubScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
        <Stack.Screen name="Promos" component={PromoScreen} />
        <Stack.Screen name="AddFunds" component={WalletActionScreen} />
        <Stack.Screen name="SendFunds" component={WalletActionScreen} />
        <Stack.Screen name="DriverWelcome" component={DriverWelcomeScreen} />
        <Stack.Screen name="DriverApply" component={DriverApplyScreen} />
        <Stack.Screen name="DriverTabs" component={DriverTabs} />
        <Stack.Screen name="DriverJob" component={DriverJobScreen} />
        <Stack.Screen name="DriverActiveTrip" component={DriverActiveTripScreen} />
        <Stack.Screen name="DriverDocs" component={DriverDocsScreen} />
        <Stack.Screen name="DriverCashOut" component={DriverCashOutScreen} />
        <Stack.Screen name="DriverPayouts" component={DriverPayoutsScreen} />
        <Stack.Screen name="DriverRating" component={DriverRatingScreen} />
        <Stack.Screen name="DriverVehicle" component={DriverVehicleScreen} />
        <Stack.Screen name="DriverInbox" component={DriverInboxScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

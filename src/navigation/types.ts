export type RootStackParamList = {
  Welcome: undefined
  SignIn: undefined
  SignUp: undefined
  Tabs: { screen?: 'Home' | 'Activity' | 'Wallet' | 'Profile' } | undefined
  SelectRide: {
    pickup: string
    destination: string
  }
  Trip: {
    pickup: string
    destination: string
    rideId: string
    rideName: string
    priceEtb: number
    etaMin: number
  }
  Notifications: undefined
  OrderHistory: undefined
  CityRides: undefined
  SavedPlaces: undefined
  Safety: undefined
  Help: undefined
  Settings: undefined
  AddFunds: undefined
  SendFunds: undefined
  DriverWelcome: undefined
  DriverTabs: undefined
  DriverJob: undefined
  DriverDocs: undefined
}

export type DriverTabParamList = {
  DriverHome: undefined
  DriverJobs: undefined
  DriverEarn: undefined
  DriverAccount: undefined
}

export type TabParamList = {
  Home: undefined
  Activity: undefined
  Wallet: undefined
  Profile: undefined
}

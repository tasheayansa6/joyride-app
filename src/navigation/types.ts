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
  RateTrip: {
    destination: string
    rideName: string
    priceEtb: number
  }
  TripDetail: {
    from: string
    to: string
    when: string
    priceEtb: number
    type: string
    status: string
  }
  Reserve: undefined
  Notifications: undefined
  OrderHistory: undefined
  CityRides: undefined
  SavedPlaces: undefined
  Safety: undefined
  Help: undefined
  Settings: undefined
  EditProfile: undefined
  PaymentMethods: undefined
  Promos: undefined
  AddFunds: undefined
  SendFunds: undefined
  DriverWelcome: undefined
  DriverApply: undefined
  DriverTabs: undefined
  DriverJob: undefined
  DriverActiveTrip: undefined
  DriverDocs: undefined
  DriverCashOut: undefined
  DriverPayouts: undefined
  DriverRating: undefined
  DriverVehicle: undefined
  DriverInbox: undefined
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

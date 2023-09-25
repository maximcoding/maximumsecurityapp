export * from "./Auth/LoginScreen"
export * from "./Auth/SignupScreen"
export * from "./Devices/PinCode/PinCodeScreen"
export * from "./Devices/DeviceDetailsScreen"
export * from "./Settings/SettingsScreen"
export * from "./Reports/ReportsScreen"
export * from "./Zones/ZonesScreen"


export enum NAVIGATIONS {
  Home = "HomeNav",
  Devices = "DevicesNav",
  Auth = "AuthenticationNav",
  Zones = "ZonesNav",
  Reports = "ReportsNav",
  Settings = "SettingsNav"
}

export enum SCREENS {
  Login = "Log In",
  Signup = "Sign Up",
  PinCode = "PIN Code",
  NetworkSettings = 'Network Settings',
  Devices = "Devices",
  DeviceDetails = "Device Details",
  AddDevice = 'Add Device',
  Zones = "Zones",
  Reports = "Reports",
  Settings = "Settings",
  SelectRole = 'Select Role',
  AddZone = 'Add Zone',
  ZoneDetails = "Zone Details",
}


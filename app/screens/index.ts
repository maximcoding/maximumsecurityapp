export * from "./Auth/LoginScreen"
export * from "./Auth/SignupScreen"
export * from "./Devices/DeviceDetails"
export * from "./Settings/SettingsScreen"
export * from "./Reports/ReportsScreen"
export * from "./Zones/ZonesScreen"


export enum NAVIGATIONS {
  Home = "Home",
  Devices = "Devices",
  Auth = "Auth",
  Zones = "Zones",
  Reports = "Reports",
  Settings = "Settings"
}

export enum SCREENS {
  Login = "Log In",
  Signup = "Sign Up",
  DeviceList = "Device List",
  DeviceDetails = "Device Details",
  AddDevice = 'Add Device',
  Zones = "Zones",
  Reports = "Reports",
  Settings = "Settings",
  AddZone = 'Add Zone',
  ZoneDetails = "Zone Details",
}

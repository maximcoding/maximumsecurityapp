export * from "./Auth/LoginScreen"
export * from "./Auth/SignupScreen"
export * from "./Devices/DeviceDetails"
export * from "./Settings/SettingsScreen"
export * from "./Reports/ReportsScreen"
export * from "./Zones/ZonesScreen"


export enum NAVIGATIONS {
  Home = "HomeNav",
  Devices = "DevicesNav",
  Auth = "AuthNav",
  Zones = "ZonesNav",
  Reports = "ReportsNav",
  Settings = "SettingsNav"
}

export enum SCREENS {
  Login = "Log In",
  Signup = "Sign Up",
  DeviceList = "Devices",
  DeviceDetails = "Device Details",
  AddDevice = 'Device Registration',
  Zones = "Zones",
  Reports = "Reports",
  Settings = "Settings",
  AddZone = 'Add Zone',
  ZoneDetails = "Zone Details",
}

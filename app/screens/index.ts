export * from "./Auth/LoginScreen"
export * from "./Auth/SignupScreen"
export * from "./Devices/PinCodeScreen"
export * from "./Devices/ControlMenuScreen"
export * from "./Settings/SettingsScreen"
export * from "./Devices/Reports/ReportsScreen"
export * from "./Devices/Zones/ZonesScreen"


export enum NAVIGATIONS {
  HomeTabs = "homeTabsNavigation",
  DevicesStack = "devicesStackNavigation",
  ControlMenuTabs = "controlMenuTabsNavigation",
  AuthStack = "authStackNavigation",
  ZonesStack = "zonesStackNavigation",
  ReportsStack = "reportsStackNavigation",
  SettingsStack = "settingsStackNavigation"
}

export enum SCREENS {
  Login = "loginScreen",
  Signup = "signupScreen",
  PinCode = "pinCodeScreen",
  Devices = "devicesScreen",
  AddDevice = 'addDeviceScreen',
  ControlMenu = "controlMenuScreen",
  NetworkSettings = 'networkSettingsScreen',
  Zones = "zonesScreen",
  Reports = "reportsScreen",
  Settings = "settingsScreen",
  ClockSettings = "clockSettingsScreen",
  SelectRole = 'selectRoleScreen',
  AddZone = 'addZoneScreen',
  ZoneDetails = "zoneDetailsScreen",
}


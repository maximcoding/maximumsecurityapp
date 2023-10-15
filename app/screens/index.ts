export * from "./Auth/Login"
export * from "./Auth/Signup"
export * from "./Devices/ControlMenu/AccessSettings/PinCodeScreen"
export * from "./Devices/ControlMenu/ControlMenu"
export * from "./Settings/SettingsScreen"
export * from "./Devices/ControlMenu/Reports/ReportsScreen"
export * from "./Devices/ControlMenu/Zones/ZonesScreen"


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
  // auth
  Login = "loginScreen",
  Signup = "signupScreen",
  // home
  Settings = "settingsScreen",
  Languages = 'languagesScreen',
  Devices = "devicesScreen",
  // register device
  AddDevice = 'addDeviceScreen',
  PinCode = "pinCodeScreen",
  SelectRole = 'selectRoleScreen',

  // control menu
  ControlMenu = "controlMenuScreen",
  Reports = "reportsScreen",
  Zones = "zonesScreen",

  // reports
  FullReport = "Full Report",
  FailuresReports = "Failures Reports",
  ArmDisarmReports = "Arm / Disarm Reports",
  ZoneEventsReports = "Zone Events Report",
  ZoneStatusReport = "Zone Status Report",
  BatteryReport = "Battery Report",
  RssiReport = "RSSI Report",

  ClockSettings = "clockSettingsScreen",
  AddZone = 'addZoneScreen',
  ZoneDetails = "zoneDetailsScreen",
  NetworkSettings = 'networkSettingsScreen',
}




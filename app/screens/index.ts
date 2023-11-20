export * from "./Auth/Login"
export * from "./Auth/Signup"
export * from "./Devices/ControlMenu/AccessSettings/PinCodeScreen"
export * from "./Devices/ControlMenu/ControlMenu"
export * from "./Settings/SettingsScreen"
export * from "./Devices/ControlMenu/Reports/ReportsScreen"
export * from "./Devices/ControlMenu/Zones/ZonesScreen"


export enum NAVIGATIONS {
  HomeTabs = "homeTabsNavigation",
  RoomsStack = "roomsStackNavigation",
  DevicesStack = "devicesStackNavigation",
  NotificationStack = "notificationStackNavigation",
  ControlMenuTabs = "controlMenuTabsNavigation",
  AuthStack = "authStackNavigation",
  ZonesStack = "zonesStackNavigation",
  ReportsStack = "reportsStackNavigation",
  SettingsStack = "settingsStackNavigation",
  AddDeviceStack = 'addDeviceNavigation'
}

export enum SCREENS {
  // auth
  OnBoarding = 'onBoarding',
  Languages = 'languages',
  Quick = 'quick',
  Convenient = 'convenient',
  RealTime = 'realTime',
  Wifi = 'wifi',
  Login = "loginScreen",
  Signup = "signupScreen",
  // home
  Rooms = "roomsScreen",
  Notifications = "notificationsScreen",
  Settings = "settingsScreen",
  Devices = "devicesScreen",
  SelectedDevice = "selectedDevice",
  DeviceSuccess = 'deviceSuccess',
  ScanDevice = 'scanDevice',
  // register device
  AddDevice = 'addDeviceScreen',
  PinCode = "pinCodeScreen",
  SelectRole = 'selectRoleScreen',

  // control menu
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




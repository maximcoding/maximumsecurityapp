export * from "./Auth/Login"
export * from "./Auth/Signup"
export * from "./Hubs/ControlMenu/AccessSettings/PinCodeScreen"
export * from "./Hubs/ControlMenu/ControlMenu"
export * from "./Settings/SettingsScreen"
export * from "./Hubs/ControlMenu/Reports/ReportsScreen"
export * from "./Hubs/ControlMenu/Zones/ZonesScreen"


export enum NAVIGATIONS {
  HomeTabs = "homeTabsNavigation",
  RoomsStack = "roomsStackNavigation",
  HubsStack = "devicesStackNavigation",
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
  SelectedHub = "devicesScreen",
  AllHubsModal = "selectedDevice",
  // Add Device
  AddHubSuccess = 'deviceSuccess',
  ScanHubQR = 'scanDevice',
  UseCamera = 'useCamera',
  // register device
  AddHubPages = 'addDeviceScreen',
  PinCode = "pinCodeScreen",
  SelectRole = 'selectRoleScreen',

  // control menu
  AllDevices = 'allDevices',
  Partitions = 'partitions',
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




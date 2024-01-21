import {UserMenuNavigatorProps} from "../navigators/Home/UserMenuStack";

export * from "./Auth/Login"
export * from "./Auth/Signup"
export * from "./Hubs/ControlMenu/AccessSettings/PinCodeScreen"
export * from "./Hubs/ControlMenu/HubControlMenuScreen"
export * from "./Settings/UserMenuScreen"
export * from "./Hubs/ControlMenu/Reports/ReportsScreen"
export * from "./Hubs/ControlMenu/Zones/ZonesScreen"


export enum NAVIGATIONS {
  // Auth navigation
  AuthTabsView = "authTabsView",
  //
  HomeTabs = "homeTabsNavigation",
  RoomsStack = "roomsStackNavigation",
  // Hub navigation
  OnBoarding = 'onBoardingNavigation',
  HubsStack = "hubsStackNavigation",
  AddHubStack = "addHubStackNavigation",
  // device
  AddDeviceStack = 'addDeviceStackNavigation',
  //
  NotificationStack = "notificationStackNavigation",
  ControlMenuTabs = "controlMenuTabsNavigation",
  ZonesStack = "zonesStackNavigation",
  ReportsStack = "reportsStackNavigation",
  SettingsStack = "settingsNavigation",
  UsersStack = "usersNavigation",
  UserMenuStack = "menuNavigation",
  AccountStack = 'accountNavigation',
  AdvancedSettingsStack = "advancedSettingsNavigation",
  YoutubeStack = "youtubeStackNavigation"
}

export enum SCREENS {
  // Auth screens
  Login = "login",
  Signup = "signUp",
  SignupSuccess = "signUpSuccess",
  VerificationCode = 'verificationCode',
  // Onboarding pages
  OnBoardingPages = 'onBoarding',
  Languages = 'languages',
  Quick = 'quick',
  Convenient = 'convenient',
  RealTime = 'realTime',
  Wifi = 'wifi',
  AddBattery = 'addBattery',
  EthernetCable = 'ethernetCable',
  // Hub screens
  AddHubPagesView = 'addHubPagesView',
  AddHubScanQR = 'hubScanQR',
  AddHubUseCamera = 'hubAddNewUseCamera',
  AddHubSuccess = 'hubAddedSuccess',
  SelectedHub = "selectedHub",
  HubsModal = "hubsModal",
  Partitions = 'partitions',
  PartitionModal = 'partitionModal',
  AllDevices = 'allDevices',
  // Hub Detectors ( Devices in UI )
  AddDetectorDevicePagesView = 'addDetectorPagesView',
  AddDetectorDevice = 'addDevice',
  AddDetectorDeviceScanSN = 'addDeviceScanQR',
  Instructions = 'instructions',
  InstructionsAddBattery = 'instructionsAddBattery',
  InstructionsPressTamper = 'instructionsPressTamper',
  AddDetectorDeviceSuccess = 'addDetectorDeviceSuccess',
  AddDetectorDeviceAllProducts = 'addDetectorDeviceAllProducts',
  SelectDetectorDevice = "selectedDetectorDevice",
  QRCamera = 'qrCamera',
  // no in use
  PinCode = "pinCode",
  SelectRole = 'selectRole',
  Rooms = "rooms",
  UserMenu = "menu",
  Notifications = "notifications",
  UserSettings = "userSettings",
  Settings = "settings",
  Reports = "reports",
  Zones = "zones",
  // Reports Views
  FullReport = "Full Report",
  FailuresReports = "Failures Reports",
  ArmDisarmReports = "Arm / Disarm Reports",
  ZoneEventsReports = "Zone Events Report",
  ZoneStatusReport = "Zone Status Report",
  BatteryReport = "Battery Report",
  RssiReport = "RSSI Report",
  ClockSettings = "clockSettings",
  AddZone = 'addZone',
  ZoneFeatures = "zoneFeatures",
  NetworkSettings = 'networkSettings',
  Youtube = 'youtube'
}




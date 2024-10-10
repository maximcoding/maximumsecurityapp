import {UserMenuNavigatorProps} from "../navigators/Home/UserMenuStack";
import {VerificationEmail} from "./Auth/VerificationEmail";
import {ShabbatStatusModal} from "./Hubs/ZoneFeatures/ShabbatStatusModal";

export * from "./Auth/Login"
export * from "./Auth/Signup"
export * from "./Hubs/ControlMenu/HubDetailsScreen.tsx"
export * from "./UserMenu/UserMenuScreen"
export * from "./Hubs/ControlMenu/Reports/ReportsScreen"
export * from "./Hubs/ControlMenu/Zones/ZonesScreen"


export enum NAVIGATIONS {
    // Auth navigation
    AuthTabsView = "authTabsView",
    //
    HomeTabs = "homeTabsNavigation",
    RoomsStack = "roomsStackNavigation",
    // HubSettings navigation
    OnBoarding = 'onBoardingNavigation',
    HubsStack = "hubsStackNavigation",
    AddHubStack = "addHubStackNavigation",
    // device
    AddDeviceStack = 'addDeviceStackNavigation',
    //
    YoutubeStack = "youtubeStackNavigation",
    //
    AlertsStack = "alertsNavigation",
    ControlMenuTabs = "controlMenuTabsNavigation",
    ZonesStack = "zonesStackNavigation",
    ReportsStack = "reportsStackNavigation",
    UserMenuStack = "menuNavigation",
}

export enum SCREENS {
    // Auth screens
    Login = "login",
    Signup = "signup",
    SignupSuccess = "signUpSuccess",
    PhoneAccount = 'phoneAccount',
    VerificationCode = 'verificationCode',
    VerificationEmail = 'verificationEmail',
    ForgotPassword = 'resetPassword',
    // Onboarding pages
    OnBoardingPages = 'onBoarding',
    Languages = 'languages',
    Quick = 'quick',
    Convenient = 'convenient',
    RealTime = 'realTime',
    Wifi = 'wifi',
    AddBattery = 'addBattery',
    EthernetCable = 'ethernetCable',
    // HubSettings screens
    AddHubPagesView = 'addHubPagesView',
    AddHubScanQR = 'hubScanQR',
    AddHubUseCamera = 'hubAddNewUseCamera',
    AddHubSuccess = 'hubAddedSuccess',
    SelectedHub = "selectedHub",
    HubsModal = "hubsModal",
    Partitions = 'partitions',
    PartitionModal = 'partitionModal',
    AllDevices = 'allDevices',
    // HubSettings Detectors ( Devices in UI )
    AddDetectorGuidePages = 'addDetectorGuidePages',
    ScanDetectorPages = 'scanDetectorPages',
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
    Alerts = "alerts",
    Users = "users",
    UserDetails = 'userDetails',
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
    ShabbatStatusModal = 'zoneFeaturesShabbat',
    NetworkSettings = 'networkSettings',
    Youtube = 'youtube'
}




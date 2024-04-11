// svg icons
import Selected from "./icons/selected.svg";
import Rooms from "./icons/rooms.svg";
import Bell from './icons/bell.svg';

import Battery0 from './icons/battery-0.svg';
import Battery2 from './icons/battery2.svg';
import Battery20 from './icons/battery-20.svg';
import Battery50 from './icons/battery-50.svg';
import Battery100 from './icons/battery-100.svg';

import Signal0 from './icons/signal-0.svg';
import Signal20 from './icons/signal-20.svg';
import Signal50 from './icons/signal-50.svg';
import Signal100 from './icons/signal-100.svg';

import Youtube from './icons/youtube.svg';
import YoutubeBlack from './icons/youtube-black.svg';
import Eye from './icons/eye.svg';
import EyeClose from './icons/eye-close.svg';
import Plus from './icons/plus.svg';
import PlusSmall from './icons/plug-small.svg';
import File from './icons/file.svg';
import Sandwich from './icons/sandwich.svg';
import Search from './icons/search.svg';
import SearchSmall from './icons/search-small.svg';
import Pencil from './icons/pencil.svg';
import Camera from './icons/camera.svg';
import Exclamation from './icons/exclamation.svg';
import Reset from './icons/reset.svg';
import Tag from './icons/tag.svg';
import TT from './icons/tt.svg';

import Moked from './icons/moked.svg';
import Dial from './icons/dial.svg';
import Push from './icons/push.svg';
import SMS from './icons/sms.svg';
import Mail from './icons/mail.svg';


import Settings from './icons/settings.svg';
import AdvancedSettings from './icons/advanced-settings.svg';
import Account from './icons/account.svg';
import Users from './icons/users.svg';
import User from './icons/user.svg';
//
import Signal from './icons/signal-100.svg';
import Signal2 from './icons/signal-2.svg';
import Arm from './icons/arm.svg';
import Disarm from './icons/disarm.svg';
import Night from './icons/night.svg';
import Partial from './icons/partial.svg';

import Temperature from './icons/temperature.svg';
import Humidity from './icons/humidity.svg';

import Usa from "./flags/usa.svg";
import Israel from "./flags/israel.svg";
import Spain from "./flags/spain.svg";

import Logo from "./images/logo.svg"
import Brand from './images/brand.svg';
import Wifi from "./images/wifi.svg";
import HubScan from './images/hub-scan.svg';
import Photo from './images/photo.svg';
import Google from './images/google.svg';
import Facebook from './images/facebook.svg';
import Quick from './images/quick.svg';
import QuickRight from './images/quick-right.svg';
import Convenient from './images/convenient.svg';
import ConvenientLeft from './images/convenient-left.svg';
import RealTime from './images/real-time.svg';
import RealTimeTop from './images/real-time-top.svg';
import ModalButton from './images/modal-button.svg';
import Arrow from './images/arrow.svg';
import Welcome from './images/welcome.svg';
import AddBattery from './images/add-battery.svg';
import AddBatteryStep1 from './images/add-battery-step.svg';
import AddBatteryStep2 from './images/add-baterry-step2.svg';
import AddDevice from './images/add-device.svg';
import PhoneVerify from './images/phone-verify.svg';
import EthernetCable from './images/ethernet-cable.svg';
import ExclamationMark from './images/exclamation-mark.svg';
import QuestionMark from './images/question-mark.svg';
import HubQR from './images/hub-qr.svg';
import PressTamper from './images/press-tamper.svg';
import PressHand from './images/press-hand.svg';
import TamperSpring from './images/tamper-spring.svg';
import TamperPressed from './images/tamper-spring-pressed.svg';
import TamperStage from './images/tamper-stage.svg';
import Basket from './images/basket.svg';


import {DetectorNameEnum} from "../types/detectors";


export const DevicePng = {
    [DetectorNameEnum.CurtainWirelessMini]: require(`./images/devices/curtain-mini-wireless.png`),
    [DetectorNameEnum.CurtainProWireless]: require(`./images/devices/curtain-pro-wireless.png`),
    [DetectorNameEnum.CurtainSlimWireless]: require(`./images/devices/curtain-slim-wireless.png`),

    [DetectorNameEnum.GuardWireless]: require(`./images/devices/guard-wireless.png`),
    [DetectorNameEnum.CornerWireless]: require(`./images/devices/corner-wireless.png`),
    [DetectorNameEnum.MAGNETWireless]: require(`./images/devices/magnet-wireless.png`),
    [DetectorNameEnum.WirelessSiren]: require(`./images/devices/wireless-siren.png`),
    [DetectorNameEnum.SmokeWireless]: require(`./images/devices/smoke-wireless.png`),
    [DetectorNameEnum.FloodWireless]: require(`./images/devices/flood-wireless.png`),

    [DetectorNameEnum.SmokeHeat]: require(`./images/devices/smoke-heat.png`),
    [DetectorNameEnum.Sig750]: require(`./images/devices/sig-750.png`),

};

export const ImagePng = {
    HubBlack: require('./images/hub-black.png'),
    HubWhite: require('./images/hub-white.png'),
    Confety: require('./images/confety.png'),
    Confety2: require('./images/confety2.png'),
    Confety3: require('./images/confety3.png'),
    ConfetyCub1: require('./images/confety-cub1.png'),
    ConfetyCub2: require('./images/confety-cub2.png'),
}

export const ImageSvg = {
    Usa,
    Israel,
    Spain,
    Rooms,
    Bell,
    Selected,
    Youtube,
    Eye,
    EyeClose,
    Plus,
    PlusSmall,
    Logo,
    Brand,
    Wifi,
    HubScan,
    Photo,
    Facebook,
    Google,
    Quick,
    QuickRight,
    Convenient,
    ConvenientLeft,
    RealTime,
    RealTimeTop,
    ModalButton,
    Arrow,
    Welcome,
    AddBattery,
    AddBatteryStep1,
    AddBatteryStep2,
    AddDevice,
    PhoneVerify,
    EthernetCable,
    QuestionMark,
    HubQR,
    PressTamper,
    PressHand,
    TamperSpring,
    TamperPressed,
    TamperStage,
    Basket,
    Signal,
    Signal2,
    ExclamationMark,
    Exclamation,
    Reset,
    YoutubeBlack,
    TT,
    Tag,
    Moked,
    Dial,
    Push,
    SMS,
    Mail,
    Battery0,
    Battery20,
    Battery50,
    Battery100,
    Signal0,
    Signal20,
    Signal50,
    Signal100,

}


export enum IconName {
    Temperature = 'Temperature',
    Humidity = 'Humidity',
    Arm = 'Arm',
    Disarm = 'Disarm',
    Partial = 'Partial',
    Night = 'Night',
    Rooms = 'Rooms',
    Bell = 'Bell',
    Selected = 'Selected',
    Youtube = 'Youtube',
    Battery = 'Battery',
    Eye = 'Eye',
    EyeClose = 'EyeClose',
    Plus = 'Plus',
    PlusSmall = 'PlusSmall',
    File = 'File',
    Sandwich = 'Sandwich',
    Search = 'Search',
    SearchSmall = 'SearchSmall',
    Pencil = 'pencil',
    Camera = 'camera',
    Settings = 'Settings',
    Account = 'Account',
    AdvancedSettings = 'AdvancedSettings',
    Users = 'Users',
    User = 'User',
    Signal = 'Signal',
    Signal2 = 'Signal2',
    Basket = 'Basket',
    Exclamation = 'Exclamation',
    Reset = 'Reset',
    YoutubeBlack = 'YoutubeBlack',
    TT = 'TT',
    Tag = 'Tag',
    Moked = 'Moked',
    Dial = 'Dial',
    Push = 'Push',
    SMS = 'SMS',
    Mail = 'Mail',
    Battery0 = 'Battery0',
    Battery20 = 'Battery20',
    Battery50 = 'Battery50',
    Battery100 = 'Battery100',
    Signal0 = 'Signal0',
    Signal20 = 'Signal20',
    Signal50 = 'Signal50',
    Signal100 = 'Signal100'
}


export enum FlagName {
    Usa = 'Usa',
    Israel = 'Israel',
    Spain = 'Spain'
}


export enum ImageName {
    Logo = 'Logo',
    Brand = 'Brand',
    Wifi = 'Wifi',
    Photo = 'Photo',
    Facebook = 'Facebook',
    Google = 'Google',
    Quick = 'Quick',
    QuickRight = 'QuickRight',
    Convenient = 'Convenient',
    ConvenientLeft = 'ConvenientLeft',
    RealTime = 'RealTime',
    RealTimeTop = 'RealTimeTop',
    Arrow = 'Arrow',
}

export const AppIcon = {
    [FlagName.Usa]: Usa,
    [FlagName.Israel]: Israel,
    [FlagName.Spain]: Spain,
    [IconName.Rooms]: Rooms,
    [IconName.Plus]: Plus,
    [IconName.PlusSmall]: PlusSmall,
    [IconName.Bell]: Bell,
    [IconName.Selected]: Selected,
    [IconName.Youtube]: Youtube,
    [IconName.Eye]: Eye,
    [IconName.EyeClose]: EyeClose,
    [ImageName.Logo]: Logo,
    [ImageName.Wifi]: Wifi,
    [ImageName.Brand]: Brand,
    [ImageName.Photo]: Photo,
    [ImageName.Facebook]: Facebook,
    [ImageName.Google]: Google,
    [ImageName.Quick]: Quick,
    [ImageName.QuickRight]: QuickRight,
    [ImageName.Convenient]: Convenient,
    [ImageName.ConvenientLeft]: ConvenientLeft,
    [ImageName.RealTime]: RealTime,
    [ImageName.RealTimeTop]: RealTimeTop,
    [IconName.File]: File,
    [IconName.Sandwich]: Sandwich,
    [IconName.Search]: Search,
    [IconName.SearchSmall]: SearchSmall,
    [IconName.Pencil]: Pencil,
    [IconName.Camera]: Camera,
    [IconName.Signal]: Signal,
    [IconName.Signal2]: Signal2,
    [IconName.Account]: Account,
    [IconName.Settings]: Settings,
    [IconName.Users]: Users,
    [IconName.User]: User,
    [IconName.AdvancedSettings]: AdvancedSettings,
    [IconName.Basket]: Basket,
    [IconName.Exclamation]: Exclamation,
    [IconName.Reset]: Reset,
    [IconName.YoutubeBlack]: YoutubeBlack,
    [IconName.TT]: TT,
    [IconName.Tag]: Tag,
    [IconName.Moked]: Moked,
    [IconName.Dial]: Reset,
    [IconName.Push]: Push,
    [IconName.SMS]: SMS,
    [IconName.Battery0]: Battery0,
    [IconName.Battery20]: Battery20,
    [IconName.Battery50]: Battery50,
    [IconName.Battery100]: Battery100,
    [IconName.Signal0]: Signal0,
    [IconName.Signal20]: Signal20,
    [IconName.Signal50]: Signal50,
    [IconName.Signal100]: Signal100,
    [IconName.Arm]: Arm,
    [IconName.Disarm]: Disarm,
    [IconName.Partial]: Partial,
    [IconName.Night]: Night,
    [IconName.Humidity]: Humidity,
    [IconName.Temperature]: Temperature,
    [IconName.Battery]: Battery2,
}

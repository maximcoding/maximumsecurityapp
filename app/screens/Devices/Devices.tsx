import React, {FC, useEffect, useState} from "react";
import {StyleSheet, ViewStyle} from "react-native";
import {spacing} from "../../theme";
import {NavigationState, useIsFocused, useNavigation} from '@react-navigation/native';
import {EmptyState} from "../../components/EmptyState";
import {SCREENS} from "../index";
import {Screen} from "../../components/Screen";
import {useDevicesStore} from "../../store";
import {HomeTabsParamList} from "../../navigators/HomeNavigator";
import {DevicesStore} from "../../store/devices.store";


type State = string | number | undefined;

interface DevicesListScreenProps extends HomeTabsParamList {

}

// Users devices Screen:
// 1. Should have device registration
//  Register with: device id ( scan / manually ) + personal 4 digit code
// User add devices ( 4 digits )
//  users/acl -> add code from device ( 4 digits ) - role “tech”

export const Devices: FC<DevicesListScreenProps> = function DevicesScreen() {

  const navigation = useNavigation<any>();

  const {devices} = useDevicesStore();
  const isFocused = useIsFocused();
  const [units, setUnits] = useState<any>([]);
  const [spinnerOn, setSpinnerOn] = useState(true);
  const [role, setRole] = useState();
  const [isAccessVisible, setIsAccessVisible] = useState(false);
  const [currentUnit, setCurrentUnit] = useState();
  const [newId, setNewId] = useState(null);
  const [newCode, setNewCode] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [alerts, setAlerts] = useState<any>([]);


  const onPressAddDevice = () => navigation.navigate(SCREENS.AddDevice);
  const onPressDeviceSelect = (deviceId: string) => navigation.navigate(SCREENS.DeviceDetails, {deviceId});

  useEffect(() => {
    console.log('devices', devices);
  });


  // const readUnits = async () => {
  //   setSpinnerOn(true);
  //   if (!uid) {
  //     return;
  //   }
  //   try {
  //     // GET ALL DEVICES
  //     const allDevices = await readFBData(`/users/${uid}/acl/`);
  //     // GET ALLOWED DEVICES
  //     const allowedDevices = Object.entries(allDevices).flatMap((r) => ({id: r[0], ...r[1]}));
  //     // GET ALERTS
  //     const getAlert = async (unitId: string, uid: string) => {
  //       const alertStatus = await AsyncStorage.getItem(`alert-${uid}-${unitId}`,
  //       );
  //       console.log('alertStatus ', alertStatus, alertStatus === 'true');
  //       return alertStatus === 'true';
  //     };
  //
  //     const getArmedData = () => {
  //       return Promise.allSettled(allowedDevices.map((device) => readFBData(`/devices/${device.id}/reported/configs/sysParams/arm`)
  //           .then((armed) => ({id: device.id, armed}))
  //           .catch((reason) => ({id: device.id, armed: -1})),
  //         ),
  //       );
  //     };
  //
  //     return getArmedData()
  //       .then(async (result) => {
  //         const armedDevices = result.map((r) => r.value);
  //         const combinedArray = allowedDevices.map((item1) => ({
  //           ...item1,
  //           ...armedDevices.find((item2) => item2.id === item1.id),
  //         }));
  //
  //         const newArray = await Promise.all(allowedDevices.map(async (device) => {
  //           const alert = await getAlert(device.id, uid);
  //           return {id: device.id, alert};
  //         }));
  //
  //         const alertArray = combinedArray.map((unit) => ({...unit, ...newArray.find((item) => item.id === unit.id)}));
  //
  //         setUnits(alertArray);
  //         setAlerts(alertArray);
  //         console.log(alertArray);
  //         setSpinnerOn(false);
  //       })
  //       .catch((error) => {
  //         console.log('ERR ', error);
  //       });
  //   } catch (err) {
  //     console.log('ERR! ', err);
  //   }
  // };
  // const registerUnit = () => setShowModal(true);
  // const handleRemoveItem = (item: any) => handleDeleteUnit(item);
  // const handleListItemPress = (item: any) => {
  //   setCurrentUnit(item);
  //   setIsAccessVisible(true);
  // };
  // const renderItem = ({item}: any) => (
  //   <ListItem containerStyle={styles.listItem}>
  //     <ListItem.Content>
  //       <ListItem.Title
  //         onPress={() => handleListItemPress(item)}
  //         style={styles.listItemTitle}
  //       >
  //         {item.id}
  //       </ListItem.Title>
  //     </ListItem.Content>
  //
  //     <Text style={styles.badgeAlert}>{item.alert ? '🔔' : '🔕'}</Text>
  //
  //     {item.armed === 1 ? (
  //       <Text style={styles.badge}>ARMED</Text>
  //     ) : (
  //       <Text style={styles.badgeOff}>🔴 OFF</Text>
  //     )}
  //
  //     <Button
  //       style={styles.listButton}
  //       content={'❌'}
  //       onPress={() => handleRemoveItem(item.id)}/>
  //   </ListItem>
  // );
  // const handleAccessUnit = (unitId: any, code: any) => {
  //   if (!code) {
  //     console.log('Please enter access code!');
  //     return;
  //   }
  //   return readFBData(`users/${uid}/acl/${unitId}`)
  //     .then((res) => {
  //       console.log('res ', res);
  //       if (parseInt(res.code) === parseInt(code)) {
  //         navigate('UnitsControlMenuScreen', {unitId, code, role});
  //       } else {
  //         console.log('Access denied. Invalid access code.');
  //       }
  //     })
  //     .catch((error) => {
  //       console.log(`Error accessing unit : ${error}`);
  //     });
  // };

  // const handleRegisterUnit = () => {
  //   if (!newCode || !newId) {
  //     console.log('Missing code or Id.');
  //     return;
  //   }
  //   return writeFBData(`users/${uid}/acl/${newId}/`, {
  //     code: parseInt(newCode),
  //     // FIXME
  //     role: 'tech',
  //   })
  //     .then(() => {
  //       setShowModal(false);
  //       setNewCode(null);
  //       setNewId(null);
  //       console.log(`Device ${newId} has been registered.`);
  //       readUnits();
  //     })
  //     .catch((error) => {
  //       console.log('Error ', error);
  //       console.log(`Error registering device ${newId}`);
  //     });
  // };


  return (
    <Screen>
      <EmptyState title={'No Devices'}  subTitle={'Click to Register'} onPress={onPressAddDevice}/>
    </Screen>
  );
};

const $container: ViewStyle = {
  flex: 1,
}

const $signOut: ViewStyle = {
  marginTop: spacing.xs
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 20,
    paddingHorizontal: 5,
    backgroundColor: 'gainsboro',
  },
  list: {
    marginTop: 20,
  },
  listItem: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginVertical: 6,
    marginLeft: 6,
    paddingVertical: 10,
    paddingLeft: 14,
    paddingRight: 0,
    marginRight: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
    elevation: 5,
  },
  listItemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: 'steelblue',
    borderRadius: 5,
  },
  listButton: {
    padding: 0,
    margin: 0,
  },
  alertButton: {
    // padding: 1,
    // borderRadius: 10,
    // borderWidth: 1,
    // borderColor: 'gray',
    // margin: 0,
    backgroundColor: 'steelblue',
    borderRadius: 5,
    padding: 1,
    paddingHorizontal: 1,
    alignItems: 'center',
  },

  badgeAlert: {
    fontSize: 20,
    // backgroundColor: 'transparent',
    // color: 'white',
    // borderWidth: 1,
    // borderColor: 'gray',
    // borderRadius: 100,
    // paddingVertical: 6,
    // paddingHorizontal: 6,
    // marginHorizontal: 10,
  },
  badge: {
    fontSize: 12,
    backgroundColor: 'green',
    color: 'white',
    borderRadius: 4,
    paddingVertical: 3,
    paddingHorizontal: 8,
    margin: 0,
  },
  badgeOff: {
    fontSize: 12,
    backgroundColor: 'transparent',
    color: 'red',
    borderRadius: 4,
    borderColor: 'gray',
    borderStyle: 'solid',
    borderWidth: 1,
    paddingVertical: 3,
    paddingHorizontal: 6,
    margin: 0,
  },
  // modalContainer: {
  //   backgroundColor: "#FFFFFF",
  //   padding: 20,
  //   borderRadius: 10,
  //   alignItems: "center",
  //   shadowColor: "#000000",
  //   shadowOffset: {
  //     width: 0,
  //     height: 3,
  //   },
  //   shadowRadius: 5,
  //   shadowOpacity: 0.5,
  // },
  // modalTitle: {
  //   fontSize: 24,
  //   marginBottom: 20,
  // },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 60,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    marginBottom: 20,
  },
  modalText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  modalButton: {
    backgroundColor: 'steelblue',
    borderRadius: 5,
    padding: 10,
    marginTop: 30,
    paddingHorizontal: 15,
    width: '100%',
    alignItems: 'center',
  },
  modalButtonText: {
    color: 'white',
    fontSize: 16,
  },
});

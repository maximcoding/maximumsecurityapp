import PagesView from "../../../components/PagesView/PagesView";
import * as React from "react";
import {useEffect, useState} from "react";
import {PressTamperScreen} from "./PressTamber/PressTamperScreen";
import {AddBatteryInstructions} from "./AddBatteryInstructions";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {DeviceEventEmitter} from "react-native";
import {Spinner} from "../../../components/Spinner";
import {DeviceEventName} from "../../../hooks/useDeviceEmitter";
import {Zone} from "../../../types/zone";
import {SystemParamPartition} from "../../../types/systemParams";
import {ScanDeviceSN} from "../AddDevice/ScanDeviceSN";
import {AddDeviceDetectorSuccess} from "../AddDevice/AddDeviceDetectorSuccess";
import {AllProducts} from "../AddDevice/AllProducts";


export const Instructions = (props: any) => {

  const [count, setCount] = useState(0);
  const [pages, setPages] = useState([]);
  const [zone, setZone] = useState<Zone>(null);
  const [partition, setPartition] = useState<SystemParamPartition>(null);

  const nextPage = (zone: Zone, partition: SystemParamPartition) => {
    setZone(zone);
    setPartition(partition);
    setCount(Math.random());
  }

  useEffect(() => {
    AsyncStorage.getItem('showInstructions').then(res => {
      let steps = [];
      if (!res) {
        const firstPage = {
          component: <AddBatteryInstructions/>
        }
        steps.push(firstPage)
      }
      steps.push({
        component: <PressTamperScreen {...props} onContinue={nextPage}/>,
      });
      steps.push({
        component: <AddDeviceDetectorSuccess {...props}
                                             onContinue={nextPage}
                                             zone={zone}
                                             partition={partition}/>
      });
      steps.push({component: <AllProducts {...props}/>});
      setPages(steps);
    });
  }, []);


  if (!pages.length) {
    return <Spinner/>
  }

  return (<PagesView
    goBack={count}
    goForward={count}
    showContinue={false}
    showPrevious={false}
    showScrollIndicator={false}
    scrollEnabled={false} pages={pages}/>)
}

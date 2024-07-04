import PagesView from "../../../components/PagesView/PagesView";
import * as React from "react";
import {useEffect, useState} from "react";
import {PressTamperScreen} from "./PressTamber/PressTamperScreen";
import {AddBatteryInstructions} from "./AddBatteryInstructions";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {Spinner} from "../../../components/Spinner";
import {Zone} from "../../../types/zone";
import {SystemParamPartition} from "../../../types/systemParams";
import {AddDeviceDetectorSuccess} from "../AddDevice/AddDeviceDetectorSuccess";


export const Instructions = (props: any) => {

  const [count, setCount] = useState(0);
  const [pages, setPages] = useState([]);
  const [zone, setZone] = useState<Zone>(null);
  const [partition, setPartition] = useState<SystemParamPartition>(null);
  const onContinue = (zone: Zone, partition: SystemParamPartition, goForward?: number) => {
    setZone(zone);
    setPartition(partition);
    setCount(Math.random());
  }

  AsyncStorage.getItem('showInstructions').then(res => {
    let steps = [];
    if (!res) {
      const firstPage = {
        component: <AddBatteryInstructions/>
      }
      steps.push(firstPage)
    }
    steps.push({
      component: <PressTamperScreen {...props} onContinue={onContinue}/>,
    });
    steps.push({
      component: <AddDeviceDetectorSuccess {...props}
                                           zone={zone}
                                           partition={partition}/>
    });
    steps.push({});
    setPages(steps);
  }).catch(err => console.log('showInstructions init' , err));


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

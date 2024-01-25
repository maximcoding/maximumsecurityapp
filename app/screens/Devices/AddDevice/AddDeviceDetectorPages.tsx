import PagesView from "../../../components/PagesView/PagesView";
import * as React from "react";
import {useState} from "react";
import {ScanDeviceSN} from "./ScanDeviceSN";
import {AddDeviceDetectorSuccess} from "./AddDeviceDetectorSuccess";
import {SystemParamPartition} from "../../../types/systemParams";
import {Zone} from "../../../types/zone";

export const AddDeviceDetectorPages = (props: any) => {

  const [zone, setZone] = useState<Zone>(null);
  const [partition, setPartition] = useState<SystemParamPartition>(null);
  const [count, setCount] = useState(0);

  const onContinue = (zone: Zone, partition: SystemParamPartition, goForward?: number) => {
    setZone(zone);
    setPartition(partition);
    setCount(Math.random());
  }


  const pages = [{
    component: <ScanDeviceSN {...props} onContinue={onContinue}/>
  }, {
    component: <AddDeviceDetectorSuccess {...props} zone={zone}
                                         partition={partition}/>
  }, {component: null}];

  return (<PagesView
    goForward={count}
    goBack={count}
    showContinue={false}
    showPrevious={false}
    showScrollIndicator={false}
    scrollEnabled={false}
    pages={pages}/>)
}

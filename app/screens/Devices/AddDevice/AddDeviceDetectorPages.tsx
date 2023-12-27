import PagesView from "../../../components/PagesView/PagesView";
import * as React from "react";
import {useState} from "react";
import {ScanDeviceSN} from "./ScanDeviceSN";
import {AddDeviceDetectorSuccess} from "./AddDeviceDetectorSuccess";
import {AllProducts} from "./AllProducts";
import {SystemParamPartition} from "../../../types/systemParams";
import {Zone} from "../../../types/zone";

export const AddDeviceDetectorPages = (props: any) => {

  const [zone, setZone] = useState<Zone>(null);
  const [partition, setPartition] = useState<SystemParamPartition>(null);
  const [count, setCount] = useState(0);

  const nextPage = (zone: Zone, partition: SystemParamPartition) => {
    setZone(zone);
    setPartition(partition);
    setCount(Math.random());
  }

  const pages = [{
    component: <ScanDeviceSN {...props} onContinue={nextPage}/>
  }, {
    component: <AddDeviceDetectorSuccess {...props}
                                         onContinue={nextPage}
                                         zone={zone}
                                         detector={partition}/>
  },
    {
      component: <AllProducts {...props}/>
    }];

  return (<PagesView
    goForward={count}
    goBack={count}
    showContinue={false}
    showPrevious={false}
    showScrollIndicator={false}
    scrollEnabled={false}
    pages={pages}/>)
}

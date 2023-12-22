import PagesView from "../../../components/PagesView/PagesView";
import * as React from "react";
import {useState} from "react";
import {ScanDeviceSN} from "./ScanDeviceSN";
import {AddDeviceDetectorSuccess} from "./AddDeviceDetectorSuccess";
import {AllProducts} from "./AllProducts";

export const AddDeviceDetectorPages = (props: any) => {

  const [serialNumber, setSerialNumber] = useState<string>('');
  const [count, setCount] = useState(0);

  const nextPage = (serialNumber: string, hubName: string) => {
    setSerialNumber(serialNumber);
    setCount(Math.random());
  }

  const pages = [{
    component: <ScanDeviceSN {...props} onContinue={nextPage}/>
  }, {
    component: <AddDeviceDetectorSuccess {...props}
                                         onContinue={nextPage}
                                         serialNumber={serialNumber}/>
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

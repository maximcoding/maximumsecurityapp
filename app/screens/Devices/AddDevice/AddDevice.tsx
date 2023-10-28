import PagesView from "../../../components/PagesView/PagesView";
import * as React from "react";
import {ScanDevice} from "./ScanDevice";
import {DeviceSuccess} from "./DeviceSuccess";
import {useState} from "react";

export const AddDevice = (props: any) => {

  const [deviceName, setDeviceName] = useState<string>('');
  const [count, setCount] = useState(0);

  const onSuccess = (deviceName: string) => {
    setDeviceName(deviceName);
    setCount(Math.random());
  }

  const pages = [
    <ScanDevice {...props} onSuccess={onSuccess}/>,
    <DeviceSuccess {...props} deviceName={deviceName}/>
  ];

  return (<PagesView
    goForward={count}
    showBackButton={false}
    showContinue={false}
    showPrevious={false}
    showScrollIndicator={false}
    scrollEnabled={false} pages={pages}/>)
}

import PagesView from "../../../components/PagesView/PagesView";
import * as React from "react";
import {ScanDevice} from "./ScanDevice";
import {DeviceSuccess} from "./DeviceSuccess";
import {useState} from "react";

export const AddDevice = (props: any) => {

  const [deviceName, setDeviceName] = useState<string>('');
  const onDone = () => {
  }


  const onSuccess = (deviceName: string) => setDeviceName(deviceName);

  const pages = [
    <ScanDevice {...props} onSuccess={onSuccess}/>,
    <DeviceSuccess deviceName={deviceName}/>
  ];

  return (<PagesView
    goNext={!!deviceName}
    showBackButton={false}
    showContinue={false}
    showScrollIndicator={false}
    scrollEnabled={false}
    onLastPage={onDone} pages={pages}/>)
}

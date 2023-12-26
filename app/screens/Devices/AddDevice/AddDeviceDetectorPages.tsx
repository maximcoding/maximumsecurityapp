import PagesView from "../../../components/PagesView/PagesView";
import * as React from "react";
import {useState} from "react";
import {ScanDeviceSN} from "./ScanDeviceSN";
import {AddDeviceDetectorSuccess} from "./AddDeviceDetectorSuccess";
import {AllProducts} from "./AllProducts";
import {Detector} from "../../../types/detectors";

export const AddDeviceDetectorPages = (props: any) => {

  const [detector, setDetector] = useState<Detector>(null);
  const [count, setCount] = useState(0);

  const nextPage = (detector: Detector) => {
    setDetector(detector);
    setCount(Math.random());
  }

  const pages = [{
    component: <ScanDeviceSN {...props} onContinue={nextPage}/>
  }, {
    component: <AddDeviceDetectorSuccess {...props}
                                         onContinue={nextPage}
                                         detector={detector}/>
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

import PagesView from "../../../components/PagesView/PagesView";
import * as React from "react";
import {useEffect, useState} from "react";
import {PressTamperScreen} from "./PressTamperScreen";
import {AddBattery} from "./AddBattery";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {DeviceEventEmitter} from "react-native";
import {Spinner} from "../../../components/Spinner";
import {DeviceEventName} from "../../../hooks/useDeviceEmitter";


export const Instructions = (props: any) => {

  const [serialNumber, setSerialNumber] = useState<string>('');
  const [count, setCount] = useState(0);
  const [pages, setPages] = useState([]);
  const nextPage = (serialNumber: string, hubName: string) => {
    setSerialNumber(serialNumber);
    setCount(Math.random());
  }

  useEffect(() => {
    AsyncStorage.getItem('showInstructions').then(res => {
      let steps = [];
      if (!res) {
        const firstPage = {
          component: <AddBattery/>
        }
        steps.push(firstPage)
      }
      const secondPage = {
        component: <PressTamperScreen onContinue={nextPage}/>,
      }
      steps.push(secondPage);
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

import PagesView from "../../../components/PagesView/PagesView";
import * as React from "react";
import {useState} from "react";
import {ScanDeviceSN} from "./ScanDeviceSN";
import {AddDeviceDetectorSuccess} from "./AddDeviceDetectorSuccess";
import {SystemParamPartition} from "../../../types/systemParams";
import {Zone} from "../../../types/zone";
import Header from "../../../components/Header/Header";
import {BackButton} from "../../../components/Buttons/BackButton";
import {PageTitle} from "../../../components/Titles/PageTitle";
import {handlePageBack} from "../../OnBoarding/OnBoarding";
import {navigate} from "../../../navigators";
import {NAVIGATIONS, SCREENS} from "../../index";
import {StackActions, useNavigation} from "@react-navigation/native";

export const AddDeviceDetectorPages = (props: any) => {

  const [zone, setZone] = useState<Zone>(null);
  const [partition, setPartition] = useState<SystemParamPartition>(null);
  const [count, setCount] = useState(0);

  const onContinue = (zone: Zone, partition: SystemParamPartition, goForward?: number) => {
    setZone(zone);
    setPartition(partition);
    setCount(Math.random());
  }

  const goBack = () => {
    navigate(NAVIGATIONS.HubsStack);
  }

  const pages = [{
    header: <Header
      leftComponent={<BackButton onPress={goBack}/>}
    />,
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

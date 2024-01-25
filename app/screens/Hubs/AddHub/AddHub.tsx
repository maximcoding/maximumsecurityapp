import PagesView from "../../../components/PagesView/PagesView";
import * as React from "react";
import {AddHubSuccess} from "./AddHubSuccess";
import {useEffect, useState} from "react";
import {BackButton} from "../../../components/Buttons/BackButton";
import {handlePageBack} from "../../OnBoarding/OnBoarding";
import Header from "../../../components/Header/Header";
import {ScanHubQR} from "./ScanHubQR";
import {navigate} from "../../../navigators";
import {SCREENS} from "../../index";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AddHub = (props: any) => {

  const [hubId, setHubId] = useState<string>('');
  const [hubName, setHubName] = useState<string>('');
  const [count, setCount] = useState(0);

  const onSuccess = (hubId: string, hubName: string) => {
    setHubId(hubId);
    setHubName(hubName);
    setCount(Math.random());
    props.navigation.setOptions({headerShown: false});
  }

  const showUseCameraModal = async () => {
    const res = await AsyncStorage.getItem('hideUseCamera');
    if (res === null) {
      navigate(SCREENS.AddHubUseCamera);
    }
  }

  useEffect(() => {
    showUseCameraModal();
  }, []);

  const pages = [{
    header: <Header leftComponent={<BackButton onPress={handlePageBack}/>}/>,
    component: <ScanHubQR
      {...props} onSuccess={onSuccess}/>
  }, {
    component: <AddHubSuccess {...props} hubName={hubName} hubId={hubId}/>,
  }];

  return (<PagesView
    goForward={count}
    scrollEnabled={false}
    showContinue={false}
    showPrevious={false}
    showScrollIndicator={false}
    pages={pages}/>)
}

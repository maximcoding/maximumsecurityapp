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

  const [count, setCount] = useState(0);
  const [pages, setPages] = useState([]);

  const onSuccess = () => {
    setCount(Math.random());
    props.navigation.setOptions({headerShown: false});
  }

  const goBack = () => {
    props.navigation.goBack();
  }

  const handlePageBack = () => DeviceEventEmitter.emit(DeviceEventName.GoPageBack);

  useEffect(() => {
    AsyncStorage.getItem('showInstructions').then(res => {
      let steps = [];
      if (!res) {
        const firstPage = {
          // header: <Header
          //   centerComponent={<HeaderTitle title={'instructions'}/>}
          //   leftComponent={<BackButton onPress={goBack}/>}
          // />,
          component: <AddBattery/>
        }
        steps.push(firstPage)
      }
      const secondPage = {
        // header: <Header leftComponent={<BackButton onPress={handlePageBack}/>}/>,
        component: <PressTamperScreen/>,
      }
      steps.push(secondPage);
      setPages(steps);
    });
  }, []);


  if (!pages.length) {
    return <Spinner/>
  }

  return (<PagesView
    goForward={count}
    showContinue={false}
    showPrevious={false}
    showScrollIndicator={false}
    scrollEnabled={false} pages={pages}/>)
}

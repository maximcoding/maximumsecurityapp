import PagesView from "../../../../components/PagesView/PagesView";
import * as React from "react";
import {ScanHubQR} from "./ScanHubQR";
import {AddHubSuccess} from "./AddHubSuccess";
import {useEffect, useState} from "react";
import {BackButton} from "../../../../components/Buttons/BackButton";
import {handlePageBack} from "../../../OnBoarding/OnBoarding";
import Header from "../../../../components/Header/Header";
import {useFocusEffect} from "@react-navigation/native";
import {navigate} from "../../../../navigators";
import {SCREENS} from "../../../index";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AddHubPages = (props: any) => {

  const [addedHubName, setAddedHubName] = useState<string>('');
  const [count, setCount] = useState(0);

  const onSuccess = (addHubName: string) => {
    setAddedHubName(addHubName);
    setCount(Math.random());
    props.navigation.setOptions({headerShown: false});
  }

  const showUseCameraModal = () => {
    AsyncStorage.getItem('hideUseCamera').then(res => {
      if (!res) {
        navigate(SCREENS.UseCamera);
      }
    });
  }

  useFocusEffect(() => {
    showUseCameraModal();
  });

  const pages = [{
    header: () => {
    },
    component: <ScanHubQR {...props} onSuccess={onSuccess}/>
  },
    {
      header: <Header leftComponent={<BackButton onPress={handlePageBack}/>}/>,
      component: <AddHubSuccess {...props} addedHubName={addedHubName}/>,
    }
  ];

  return (<PagesView
    goForward={count}
    showBackButton={false}
    showContinue={false}
    showPrevious={false}
    showScrollIndicator={false}
    scrollEnabled={false} pages={pages}/>)
}

import {LanguageScreen} from "../Settings/Language";
import PagesView from "../../components/PagesView";
import * as React from "react";

export const OnBoarding = ({onDone}: any) => {

  const handleOnBoardingDone = () => onDone();

  const screens = [<LanguageScreen/>];

  return (<>
    <PagesView screens={screens}/>
  </>)
}

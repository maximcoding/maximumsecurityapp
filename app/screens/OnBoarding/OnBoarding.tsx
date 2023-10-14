import PagesView from "../../components/PagesView";
import * as React from "react";
import {useEffect} from "react";

export const OnBoarding = ({onDone}: any) => {


  const screens = [];

  useEffect(() => {
    onDone();
  })

  return (<>
    <PagesView screens={screens}/>
  </>)
}

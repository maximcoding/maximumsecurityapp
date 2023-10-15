import PagesView from "../../components/PagesView";
import * as React from "react";
import {useEffect} from "react";
import {Quick} from "./Slides/Quick";
import {Convenient} from "./Slides/Convenient";
import {Realtime} from "./Slides/Realtime";
import {Wifi} from "./Slides/Wifi";

export const OnBoarding = ({onDone}: any) => {

  useEffect(() => {
    onDone();
  });

  const pages = [<Quick/>, <Convenient/>, <Realtime/>, <Wifi/>];
  return (<PagesView pages={pages}/>)
}



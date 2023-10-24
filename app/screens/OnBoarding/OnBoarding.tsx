import PagesView from "../../components/PagesView/PagesView";
import * as React from "react";
import {Quick} from "./Pages/Quick";
import {Convenient} from "./Pages/Convenient";
import {Realtime} from "./Pages/Realtime";
import {Wifi} from "./Pages/Wifi";
import {Languages} from "../Languages";

export const OnBoarding = ({onDone}: any) => {

  const pages = [
    <Languages/>,
    <Quick/>,
    <Convenient/>,
    <Realtime/>,
    <Wifi/>
  ];

  return (<PagesView onLastPage={onDone} pages={pages}/>)
}



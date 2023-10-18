import PagesView from "../../components/PagesView";
import * as React from "react";
import {Quick} from "./Slides/Quick";
import {Convenient} from "./Slides/Convenient";
import {Realtime} from "./Slides/Realtime";
import {Wifi} from "./Slides/Wifi";
import {Languages} from "../Languages";

export const OnBoarding = ({onDone}: any) => {

  const pages = [<Languages/>, <Quick/>, <Convenient/>, <Realtime/>, <Wifi/>];
  return (<PagesView onLastPage={onDone} pages={pages}/>)
}



import PagesView from "../../components/PagesView";
import * as React from "react";
import {useEffect} from "react";
import {Quick} from "./Slides/Quick";
import {Convenient} from "./Slides/Convenient";
import {Realtime} from "./Slides/Realtime";

export const OnBoarding = ({onDone}: any) => {

  useEffect(() => {
    onDone();
  });

  const pages = [<Quick/>, <Convenient/>, <Realtime/>];
  return (<PagesView pages={pages}/>)
}



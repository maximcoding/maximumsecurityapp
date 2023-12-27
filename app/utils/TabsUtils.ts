import {TabScreenProps} from "../components/TabsView/TabsView";

export const createScene = (tabs: TabScreenProps[]) => tabs.reduce((acc, {key, component}) => ({
  ...acc,
  [key]: component,
}), {});

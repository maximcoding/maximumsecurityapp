import {TabScreenProps} from "../screens/Auth/TabsView";

export const createScene = (tabs: TabScreenProps[]) => tabs.reduce((acc, {key, component}) => ({
  ...acc,
  [key]: component,
}), {});

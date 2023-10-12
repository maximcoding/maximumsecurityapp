// useful functions!
import {Platform} from "react-native";
import {DevicesRecord} from "../store/devices.store";

export const flattenArrayOfObjects = (arr: any[]) =>
  arr.flatMap(Object.entries).map(([k, v]) => ({[k]: v}));


export const flatMap = (value: DevicesRecord) => Object.entries(value).flatMap((r) => ({id: r[0], ...r[1]}))


export const flattenArray = (arr: any[]) => {
  return arr.flatMap(([role, data]) => {
    return Object.entries(data).map(([unitId, code]) => ({
      role,
      unitId,
      code,
    }));
  });
};

export const shortestTime = (dateTime: string) => {
  const dateObj = new Date(dateTime);

  const formattedTime = new Intl.DateTimeFormat("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
  })
    .format(dateObj)
    .replace(/(\d+)/g, (match) => match.padStart(2, "0"));
  return formattedTime;
};

export function convertTimeStrToDate(timeStr: string) {
  const date = new Date();
  const [hours, minutes] = timeStr.split(":");
  date.setHours(+hours, +minutes);
  return date;
}

export const isIOS = Platform.OS === "ios";


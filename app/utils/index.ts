// useful functions!
import {Dimensions, PixelRatio, Platform} from "react-native";
import {HubsRecords} from "../store/devices.store";


const {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
} = Dimensions.get('window');

export const flattenArrayOfObjects = (arr: any[]) =>
  arr.flatMap(Object.entries)?.map(([k, v]) => ({[k]: v}));


export const flatMap = (value: Object) => Object.entries(value || {})?.flatMap((r) => {
  return ({id: r[0], ...r[1]})
})

const normalize = (size: number) => {
  const scale = SCREEN_WIDTH / 320;
  const newSize = size * scale;
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize))
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2
  }
}

export const flattenArray = (arr: any[]) => {
  return arr.flatMap(([role, data]) => {
    return Object.entries(data)?.map(([unitId, code]) => ({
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


export const showLast4Digits = (number) => {
  // Convert number to string
  let numberStr = number.toString();
  // Get the last 4 digits
  let last4Digits = numberStr.slice(-6);
  return last4Digits;
}

export const groupByProperty = (array, prop: string) => {
  return array.reduce((acc, obj) => {
    const date = obj[prop];
    // Initialize the group if it doesn't exist
    if (!acc[date]) {
      acc[date] = [];
    }
    // Push the current object into the date's group
    acc[date].push(obj);
    return acc;
  }, {});
};

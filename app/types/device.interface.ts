import {DeviceStatus} from "./deviceStatus";

export interface IDevice {
  id: string;
  name: string;
  status: DeviceStatus;
}

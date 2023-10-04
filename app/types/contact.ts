import {BooleanType} from "./device";

export type Contact = {
  callOut: BooleanType;
  code: string;
  name: string;
  smsOut: BooleanType;
  telCall: string;
  telSMS: string;
}

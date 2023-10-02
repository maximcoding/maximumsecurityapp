export type SystemEvent = {
  alarm: number;
  commFail: string;
  lowBat: string;
  powerDrop: string
  rfJam: string
  robberyCode: string
  tamper: string
  wrongCode: {
    action: string;
    retry: number;
  }
}

export type ZoneEvent = {
  "24h": {
    antiMask: string;
    detect: string
    heat: string;
    lossDevice: string
    lowBat: string;
    smoke: string
    tamper: string;
  };
  arm: {
    antiMask: string;
    detect: string;
    heat: string;
    lossDevice: string
    lowBat: string;
    smoke: string
    tamper: string;
  };
  normal: {
    antiMask: string;
    detect: string;
    heat: string;
    lossDevice: string;
    lowBat: string;
    smoke: string
    tamper: string
  }
  partition: {
    antiMask: string;
    detect: string;
    heat: string;
    lossDevice: string;
    lowBat: string;
    smoke: string;
    tamper: string;
  }
}

export type SystemResponse = {
  sysEve: SystemEvent;
  zoneEve: ZoneEvent;
  zoneEve2AlarmCount: any;
}

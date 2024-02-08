import {useCallback, useEffect, useState} from "react";
import {Zone} from "../types/zone";
import {SystemParamPartition} from "../types/systemParams";
import {useStore} from "../store/app.store";
import {IDeviceItem} from "../components/DeviceItem";

export const useZoneHelper = () => {

  const {zones, partitions} = useStore();

  const [zoneMap, setZoneMap] = useState<any>({});
  const [zonesWithPartitions, setZonesWithPartitions] = useState([]);

  const createZoneMap = useCallback((zones: Zone[]) => {
    const zoneHelperMap = zones.reduce((zoneMap, zone) => {
      if (zone.detector) {
        return {
          ...zoneMap,
          [+zone.id]: zone,
        }
      }
    }, {});
    setZoneMap(zoneHelperMap);
  }, [zones])


  const createZonesWithPartitions = useCallback((zones: Zone[], partitions: SystemParamPartition[]) => {
    setZonesWithPartitions([]);
    if (!partitions?.length || !zones?.length) {
      return;
    }
    const partitionMap = partitions.reduce((res, part: SystemParamPartition) => {
      const zoneIds = part?.zones?.split(',')?.map(Number);
      return zoneIds?.reduce((res, zoneId: number) => {
        if (!res) {
          res = {};
        }
        if (!res[zoneId]) {
          res[zoneId] = [];
        }
        res[zoneId].push(part);
        return res;
      }, {});
    }, {});

    const result = zones.map((zone: Zone) => {
      const item: IDeviceItem = {
        partitions: !!partitionMap ? partitionMap[zone.id]: [],
        zone: zone,
        rssi: zone.rssi,
        battery: zone.bat,
      }
      return item;
    });
    setZonesWithPartitions(result);
  }, [zones, partitions]);

  useEffect(() => {
    createZoneMap(zones);
  }, [zones]);


  useEffect(() => {
    createZonesWithPartitions(zones, partitions);
  }, [zones, partitions]);

  return {zonesWithPartitions}

}

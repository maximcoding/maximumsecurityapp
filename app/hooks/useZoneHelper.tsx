import {useCallback, useEffect, useState} from "react";
import {Zone} from "../types/zone";
import {SystemParamPartition} from "../types/systemParams";
import {useStore} from "../store/app.store";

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
        const partitionsWithZoneIds = partitions.map((part: SystemParamPartition) => {
            const partZoneIds = part?.zones?.split(',')?.map(Number);
            return {...part, partZoneIds};
        }, {});

        const zonesWithPartitions = zones.map((zone: Zone) => {
            const parts = partitionsWithZoneIds.filter(partition => partition.partZoneIds.includes(Number(zone.id)));
            return {zone: zone, partitions: parts}
        });
        setZonesWithPartitions(zonesWithPartitions);
    }, [zones, partitions]);

    useEffect(() => {
        createZoneMap(zones);
    }, [zones]);


    useEffect(() => {
        createZonesWithPartitions(zones, partitions);
    }, [zones, partitions]);

    return {zonesWithPartitions}

}

import {Shabbat, SystemParams} from "../types/systemParams.ts";
import {ShabbatStatusEnum} from "../screens/Hubs/ZoneFeatures/ShabbatStatusModal.tsx";
import {useEffect, useState} from "react";
import {useApiService} from "../services/api.service.ts";
import {Zone} from "../types/zone.ts";
import {useStore} from "../store/app.store.ts";

export const useShabbatStatus = () => {

    const {getZone, getSysParams} = useApiService();
    const [zoneId, setZoneId] = useState<string>();
    const {selectedHubId, setIsLoading, setShabbatStatus, shabbatStatus} = useStore();
    const [selectedZone, setSelectedZone] = useState<Zone>();
    const [shabbatMode, setShabbatMode] = useState<string>();
    const getZoneShabbatStatus = async (zoneId: string) => {
        setIsLoading(true);
        setZoneId(zoneId);
        const zone = await getZone(selectedHubId, zoneId);
        if (!zone) {
            setShabbatStatus(ShabbatStatusEnum.DoesNotWorkSystemIsDisarm);
            return;
        }
        setSelectedZone({...zone, id: zoneId});
        const sysParams: SystemParams = await getSysParams(selectedHubId);
        if (Boolean(zone['24H'])) {
            if (sysParams.shabbat?.fullSleepZones?.includes(zoneId)) {
                setShabbatStatus(ShabbatStatusEnum.DoesNotWorksSaturday)
            } else if (sysParams.shabbat?.partialSleepZones?.includes(zoneId)) {
                setShabbatStatus(ShabbatStatusEnum.WorksNormally);
            }
        } else {
            setShabbatStatus(ShabbatStatusEnum.DoesNotWorkSystemIsDisarm);
        }
        setIsLoading(false);
    }

    useEffect(() => {
        if (zoneId) {
            getZoneShabbatStatus(zoneId);
        }
    }, [zoneId]);


    return {
        shabbatMode,
        selectedZone,
        setSelectedZone,
        getShabbatStatus: getZoneShabbatStatus,
        setZoneId,
        setShabbatStatus,
        shabbatStatus
    };
}

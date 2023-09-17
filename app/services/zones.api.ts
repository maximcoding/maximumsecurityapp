import {readFBData} from "../utils/db";


const getZones = async (unitId: string) => await readFBData(`/devices/${unitId}/desired/configs/zones`,);




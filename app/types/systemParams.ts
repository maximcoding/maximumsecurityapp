import {BooleanType} from "./device";

export type AutoArmSet = {
    arm: string;
    disarm: string;
    enabled: BooleanType;
}


export type AutoArmSetsRecord = Record<number, AutoArmSet>;


export type Shabbat = {
    autoArmSets: AutoArmSetsRecord;
    fullSleepZones: string;
    mode: number;
    partialSleepZones: string;
}


export type InputType = "Zone";

export type InputRecord = Record<number, {
    enabled: BooleanType
    login: string;
    type: InputType;
}>;

export type SystemParamPartition = {
    id?: string | number;
    arm: BooleanType;
    name: string;
    zones: string;
};

export type SystemParamPartitionRecord = Record<string, SystemParamPartition>;

export type RjJam = {
    enable: BooleanType;
    threshold: number;
    time: number;
}

export type SystemParams = {
    arm: BooleanType;
    disableTroubleInAutoArm: number;
    inputs: InputRecord;
    language: string;
    partitions: SystemParamPartitionRecord;
    rfJam: RjJam;
    shabbat: Shabbat;
}

export const defaultPartition = (id: string) => {
    const defaultPartition: SystemParamPartition = {
        arm: 0,
        name: 'Partition' + ' ' + id,
        zones: '',
        id: id,
    }
    return defaultPartition;
}

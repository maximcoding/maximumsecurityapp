import {ScanDeviceSN} from "./ScanDeviceSN.tsx";
import {AddDetectorSuccess} from "./AddDetectorSuccess.tsx";
import * as React from "react";
import {useState} from "react";
import {Zone} from "../../../types/zone.ts";
import {SystemParamPartition} from "../../../types/systemParams.ts";
import PagesView from "../../../components/PagesView/PagesView.tsx";


export const ScanDetectorPages = (props: any) => {

    const [zone, setZone] = useState<Zone>(null);
    const [partition, setPartition] = useState<SystemParamPartition>(null);
    const [count, setCount] = useState(0);

    const onContinue = (zone: Zone, partition: SystemParamPartition, goForward?: number) => {
        setZone(zone);
        setPartition(partition);
        setCount(Math.random());
    }

    const onNextChange = (index: number) => {
        console.log(index);
    }


    const pages = [{
        component: <ScanDeviceSN {...props} onContinue={onContinue}/>
    }, {
        component: <AddDetectorSuccess {...props} zone={zone} partition={partition}/>
    }, {
        component: null
    }];

    return (<PagesView
        goForward={count}
        goBack={count}
        showPrevious={false}
        showContinue={false}
        showScrollIndicator={false}
        scrollEnabled={false}
        onNextChange={onNextChange}
        pages={pages}/>)
}


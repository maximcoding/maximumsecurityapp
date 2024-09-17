import PagesView from "../../../components/PagesView/PagesView";
import * as React from "react";
import {Wifi} from "./Wifi.tsx";
import {AddBattery} from "./AddBattery.tsx";
import {EthernetCable} from "./EthernetCable.tsx";
import {navigate} from "../../../navigators";
import {SCREENS} from "../../index.ts";
import Header from "../../../components/Header/Header.tsx";
import {$headerHeight} from "../../../shared/styles.ts";
import {BackButton} from "../../../components/Buttons/BackButton.tsx";
import {PageTitle} from "../../../components/Titles/PageTitle.tsx";
import {fontSize} from "../../../theme";

export const AddDetectorGuidePages = (props: any) => {

    const handleLastPage = () => navigate(SCREENS.ScanDetectorPages);

    const goBack = () => {
        props.navigation.goBack();
    }
    const pages = [
        // {
        //     header: <Header
        //         containerStyle={{minHeight: $headerHeight, borderBottomWidth: 0}}
        //         leftComponent={<BackButton onPress={goBack}/>}
        //         centerComponent={<PageTitle title={'wifiConnection'}
        //                                     style={{fontSize: fontSize.large, bottom: 7}}/>}/>,
        //     component: <Wifi {...props}/>
        // },
        {
            header: <Header
                containerStyle={{minHeight: $headerHeight, borderBottomWidth: 0}}
                leftComponent={<BackButton onPress={goBack}/>}
                centerComponent={<PageTitle title={'addBattery'}
                                            style={{fontSize: fontSize.large, bottom: 7}}/>}/>,
            component: <AddBattery {...props}/>
        },
        {
            header: <Header
                containerStyle={{minHeight: $headerHeight, borderBottomWidth: 0}}
                leftComponent={<BackButton onPress={goBack}/>}
                centerComponent={<PageTitle title={'ethernetCable'}
                                            style={{fontSize: fontSize.large, bottom: 7}}/>}/>,
            component: <EthernetCable {...props}/>
        }];

    return (<PagesView
        onLastPage={handleLastPage}
        showPrevious={false}
        showScrollIndicator={false}
        scrollEnabled={false}
        pages={pages}/>)
}

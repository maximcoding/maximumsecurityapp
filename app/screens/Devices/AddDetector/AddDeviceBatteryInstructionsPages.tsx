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
import {StyleSheet} from "react-native";

export const AddDeviceBatteryInstructionsPages = (props: any) => {

    const handleLastPage = () => navigate(SCREENS.ScanDetectorSN);
    const goBack = () => props.navigation.goBack();

    const pages = [{
        header: <Header
            leftComponent={<BackButton onPress={goBack}/>}
            centerComponent={<PageTitle title={'addBattery'} style={styles.pageTitle}/>}/>,
        component: <AddBattery {...props}/>
    }, {
        header: <Header
            leftComponent={<BackButton onPress={goBack}/>}
            centerComponent={<PageTitle title={'ethernetCable'}
                                        style={styles.pageTitle}/>}/>,
        component: <EthernetCable {...props}/>
    }];

    return (<PagesView
        onLastPage={handleLastPage}
        showPrevious={false}
        showScrollIndicator={false}
        scrollEnabled={false}
        pages={pages}/>)
}

const styles = StyleSheet.create({
    pageTitle: {
        fontSize: fontSize.large,
        bottom: 14
    },
})

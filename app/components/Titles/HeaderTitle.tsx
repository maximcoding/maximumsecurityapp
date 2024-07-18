import {Alert, SafeAreaView, Share, Text, View, ViewStyle} from "react-native";
import * as React from "react";
import {useTranslation} from "react-i18next";
import {$flex1, $headerHeight, $headerTitle} from "../../shared/styles";
import {palette, spacing} from "../../theme";
import {ListItemValueButton} from "../ListItem/ListItemValueButton";
import {useStore} from "../../store/app.store";

export type HeaderTitleProps = {
    title: string;
}

export const HeaderTitle = (props: HeaderTitleProps) => {
    const {title} = props;
    const {uid} = useStore();
    const {t} = useTranslation();
    const showShared = title === 'Menu';

    const handleShareButton = async () => {
        try {
            const result = await Share.share({
                title: t('shareUIDMessage'),
                message: t(uid)
            });
            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                    // shared with activity type of result.activityType
                } else {
                    // shared
                }
            } else if (result.action === Share.dismissedAction) {
                // dismissed
            }
        } catch (error: any) {
            Alert.alert(error.message);
        }
    }

    return <SafeAreaView style={{
        height: $headerHeight,
        flexDirection: 'row',
        alignContent: 'center',
        alignItems: 'center',
        justifyContent: 'center'
    }}>
        <Text adjustsFontSizeToFit style={[$headerTitle, {letterSpacing: 0.2}]}>{t(title)}</Text>
        {/*{showShared && <ListItemValueButton color={palette.orange}*/}
        {/*                     style={$sharedButton}*/}
        {/*                     title={'shareUID'}*/}
        {/*                     iconName={'share-alt'}*/}
        {/*                     onPress={handleShareButton}/>}*/}
    </SafeAreaView>
}

const $sharedButton: ViewStyle = {
    position: 'absolute',
    left: 100
}

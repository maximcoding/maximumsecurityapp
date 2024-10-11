import {Alert, Share, Text, View, ViewStyle} from "react-native";
import * as React from "react";
import {useTranslation} from "react-i18next";
import {$headerHeight, $headerTitle} from "../../shared/styles";
import {useStore} from "../../store/app.store";
import {fontSize, palette, spacing} from "../../theme";

export type HeaderTitleProps = {
    title: string;
    subTitle?: string;
}

export const HeaderTitle = (props: HeaderTitleProps) => {
    const {title, subTitle} = props;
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

    return <View style={{
        alignContent: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        top: subTitle ? spacing.sm: 0
    }}>
        <Text adjustsFontSizeToFit style={[$headerTitle, {letterSpacing: 0.2}]}>{t(title)}</Text>
        {subTitle && <Text adjustsFontSizeToFit style={[{fontSize: fontSize.tiny, lineHeight: 10, color: palette.gray4}]}>{t(subTitle)}</Text>}
    </View>
}

const $sharedButton: ViewStyle = {
    position: 'absolute',
    left: 100
}

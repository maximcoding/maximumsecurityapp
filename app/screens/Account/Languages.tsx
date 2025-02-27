import * as React from "react";
import {useEffect, useState} from "react";
import {useStore} from "../../store/app.store.ts";
import {I18nManager, StyleSheet, View, ViewStyle} from "react-native";
import {SearchItemList} from "../../components/SearchItemList.tsx";
import {currentLocale, i18n, LanguageKey} from "../../i18n";
import {PageTitle} from "../../components/Titles/PageTitle.tsx";
import {spacing} from "../../theme";
import {NativeModules} from "react-native";
import {Button, IconSvg, ScreenX} from "../../components";
import {FlagName, ImageName} from "../../assets";
import {$bottomButton, $screenWithPadding} from "../../shared/styles.ts";
import {navigate} from "../../navigators";
import {NAVIGATIONS} from "../index.ts";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {RouteProp} from "@react-navigation/native";
import {ZoneFeaturesPropsParams} from "../Hubs/ZoneFeatures/ZoneFeatures.tsx";


export const LANGUAGES = [{
    title: 'french',
    key: LanguageKey.french,
    image: <IconSvg name={FlagName.France} width={30} height={30}/>,
}, {
    title: 'germany',
    key: LanguageKey.germany,
    image: <IconSvg name={FlagName.Germany} width={30} height={30}/>,
},
    {
        title: 'israel',
        key: LanguageKey.hebrew,
        image: <IconSvg name={FlagName.Israel} width={30} height={30}/>,
    },
    {
        title: 'russia',
        key: LanguageKey.rus,
        image: <IconSvg name={FlagName.Russia} width={30} height={30}/>,
    },
    {
        title: 'spanish',
        key: LanguageKey.spanish,
        image: <IconSvg name={FlagName.Spain} width={30} height={30}/>,
    }, {
        title: 'english',
        key: LanguageKey.english,
        image: <IconSvg name={FlagName.Usa} width={30} height={30}/>,
    }];


interface LanguagesPropsRoute extends RouteProp<any, any> {
    params: ZoneFeaturesPropsParams | any
}

export interface LanguagesProps {
    navigation: NativeStackNavigationProp<any, any>,
    route: LanguagesPropsRoute;
}

export interface ILanguageScreenParams {
    isPreferences: boolean;
    title: string;
}

export const Languages = (props: LanguagesProps) => {

    const {userProfile, setLanguage, setIsLoading, uid} = useStore();
    const params: ILanguageScreenParams = props?.route?.params;

    const [selected, setSelected] = useState<any>();


    const findSelected = (value: string) => LANGUAGES?.find(item => value?.includes(item.key));

    const handleFindLanguage = async (selected: any) => {
        const {key} = selected;
        const onSuccess = async () => {
            const isRtl = key === LanguageKey.hebrew;
            const isPrevRtl = I18nManager.isRTL;
            if (isRtl) {
                I18nManager.forceRTL(isRtl);
                setIsLoading(true);
                NativeModules.DevSettings.reload();
            } else if (isPrevRtl) {
                I18nManager.forceRTL(isRtl);
                setIsLoading(true);
                NativeModules.DevSettings.reload();
            }
            setIsLoading(false);
            setSelected(selected);
            await i18n.changeLanguage(key);
        }
        setLanguage(uid, key, onSuccess);
    }

    useEffect(() => {
        setSelected(findSelected(userProfile.language || currentLocale));
    }, [userProfile]);

    const handleContinue = () => {
        navigate(NAVIGATIONS.AuthTabsView);
    };

    return (
        <ScreenX preset={'scroll'} contentContainerStyle={styles.container}
                 safeAreaEdges={["top", "bottom"]}>

            <View style={styles.image}>
                <IconSvg name={ImageName.BrandLarge} style={styles.image}/>
            </View>
            <View style={styles.title}>
                <PageTitle title={'language'}/>
            </View>
            <View style={styles.dropdown}>
                <SearchItemList onSelect={handleFindLanguage}
                                selected={selected}
                                data={LANGUAGES}
                                placeholder={'findYourLanguage'}/>
            </View>
            {!params?.isPreferences && <View style={$bottomButton}>
                <Button onPress={handleContinue} title={'continue'}/>
            </View>}
        </ScreenX>)
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: spacing.md,
        ...$screenWithPadding
    },
    image: {
        alignSelf: 'center',
    },
    title: {
        alignSelf: 'center',
        paddingTop: spacing.xs,
    },
    dropdown: {
        flexDirection: 'column',
        paddingTop: spacing.lg
    }
})


import React, {FC, useEffect, useState} from "react"
import {NAVIGATIONS, SCREENS} from "../../index";
import {Button, ScreenX} from "../../../components";
import {useTranslation} from "react-i18next";
import {Image, ImageStyle, Text, View, ViewStyle} from "react-native";
import {palette, spacing} from "../../../theme";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {AddDeviceStackList, AddDeviceStackScreenProps} from "../../../navigators/Home/AddDeviceStack";
import {ScanScreen} from "../../../components/Screen/ScanScreen";
import {navigate} from "../../../navigators";
import {ImagePng} from "../../../assets";
import {responsiveSize} from "../../../utils/responsive";
import {$headerHeight, $screenPadding, $screenWithPadding, $textSmallWhite} from "../../../shared/styles";
import {useStore} from "../../../store/app.store";
import {Zone} from "../../../types/zone";
import {getDetectorImage} from "../../../utils/detector-utils";
import {PageIndicator} from "react-native-page-indicator";
import {$indicatorStyle} from "../../../components/PagesView/PagesView";
import {Screen} from "../../../components/Screen/Screen.tsx";
import {HorizontalScrollView} from "../../../components/HorizontalFlatList.tsx";

interface AllProductsScreenProps extends AddDeviceStackScreenProps<SCREENS.AllProducts> {
    navigation: NativeStackNavigationProp<AddDeviceStackList, SCREENS.AllProducts>,
}

interface ProductItemProps {
    zone: Zone;
    t: any;
}

export const ProductItem = ({zone}: ProductItemProps) => {
    const name = (zone: Zone) => zone?.name;
    const imageSource = getDetectorImage(zone);
    return <View style={$product}>
        <Image source={imageSource || ImagePng.HubBlack} style={imageSource ? $image : $hubImage}/>
        <Text style={$textSmallWhite}>{name(zone)}</Text>
    </View>;
}

const $product: ViewStyle = {
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
}

export const AllProducts: FC<AllProductsScreenProps> = (props?: AllProductsScreenProps) => {

    const {t} = useTranslation();
    const {zones, resetScannedProducts} = useStore();
    const [products, setProducts] = useState<Zone[]>([]);

    useEffect(() => {
        if (zones) {
            setProducts(zones);
        }
    }, [zones]);


    const handleContinuePress = async () => {
        resetScannedProducts();
        navigate(NAVIGATIONS.HubsStack);
    }

    const renderItem = ({item}) => <ProductItem zone={item} t={t}/>;

    return (<ScreenX
            style={$screenWithPadding}
            preset={'scroll'}
            contentContainerStyle={{flex: 1, paddingTop: 50}}
            safeAreaEdges={["top", "bottom"]}>
            <ScanScreen headerTitle={'allYourProducts'} hasPadding={false} showScanner={false}>
                <HorizontalScrollView data={products} renderItem={renderItem}/>
                <View style={$buttons}>
                    <Button onPress={handleContinuePress} title={'continue'}/>
                </View>
            </ScanScreen>
            <PageIndicator
                style={$indicatorStyle}
                variant={'beads'}
                color={palette.white}
                activeColor={palette.green}
                count={3}
                current={2}
            />
        </ScreenX>
    )
}

const $image: ImageStyle = {
    height: responsiveSize(50),
    width: responsiveSize(50),
}

const $hubImage: ImageStyle = {
    height: responsiveSize(35),
    width: responsiveSize(35),
    margin: 17
}


const $buttons: ViewStyle = {
    justifyContent: 'flex-end',
    ...$screenPadding,
    paddingBottom: spacing.lg,
}

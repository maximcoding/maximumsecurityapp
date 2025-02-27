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
import {$screenPadding, $screenWithPadding, $textSmallWhite} from "../../../shared/styles";
import {useStore} from "../../../store/app.store";
import {getDetectorImage, getSirenImage} from "../../../utils/detector-utils";
import {PageIndicator} from "react-native-page-indicator";
import {$indicatorStyle} from "../../../components/PagesView/PagesView";
import {HorizontalScrollView} from "../../../components/HorizontalFlatList.tsx";
import {SirenWireless} from "../../../types/sirens.ts";
import {Zone} from "../../../types/zone.ts";

interface AllProductsScreenProps extends AddDeviceStackScreenProps<SCREENS.AllProducts> {
    navigation: NativeStackNavigationProp<AddDeviceStackList, SCREENS.AllProducts>,
}

interface ProductItemProps {
    product: Zone | SirenWireless;
    t: any;
}

const ProductItem = ({product}: ProductItemProps) => {
    const {t} = useTranslation();
    const name = (product: any) => (product as Zone)?.name ||  t('siren') + ' ' + (product as SirenWireless)?.sirenID;
    const imageSource = (product as Zone)?.name ? getDetectorImage(product as Zone) : getSirenImage();
    return <View style={$product}>
        <Image source={imageSource || ImagePng.HubBlack} style={imageSource ? $image : $hubImage}/>
        <Text style={$textSmallWhite}>{name(product)}</Text>
    </View>;
}

const $product: ViewStyle = {
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
}

export const AllProducts: FC<AllProductsScreenProps> = (props?: AllProductsScreenProps) => {

    const {t} = useTranslation();
    const {zones, sirens, resetScannedProducts, loadZones, loadSirens} = useStore();
    const [products, setProducts] = useState<any[]>([]);


    useEffect(() => {
        loadZones();
        loadSirens();
    }, []);

    useEffect(() => {
        setProducts(zones?.concat(sirens));
    }, [zones, sirens]);


    const handleContinuePress = async () => {
        resetScannedProducts();
        navigate(NAVIGATIONS.HubsStack);
    }

    const renderItem = ({item}) => <ProductItem product={item} t={t}/>;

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

const $sirenImage: ImageStyle = {
    height: responsiveSize(60),
    width: responsiveSize(60),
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

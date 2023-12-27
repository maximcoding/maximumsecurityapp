import React, {FC, useCallback, useEffect, useState} from "react"
import {NAVIGATIONS, SCREENS} from "../../index";
import {Button} from "../../../components";
import {useTranslation} from "react-i18next";
import {Image, ImageStyle, Text, View, ViewStyle} from "react-native";
import {spacing} from "../../../theme";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {AddDeviceStackList, AddDeviceStackScreenProps} from "../../../navigators/Home/AddDeviceStack";
import {ScanScreen} from "../../../components/Screen/ScanScreen";
import {navigate} from "../../../navigators";
import {DevicePng} from "../../../assets";
import {responsiveSize} from "../../../utils/responsive";
import {$screenPadding, $textSmallWhite} from "../../../shared/styles";
import {useApiService} from "../../../services/api.service";
import {useStore} from "../../../store";
import {Zone} from "../../../types/zone";
import {Detector, DetectorIdNameMap} from "../../../types/detectors";
import {useFocusEffect} from "@react-navigation/native";
import {HorizontalFlatList} from "../../../components/HorizontalFlatList";

interface AllProductsScreenProps extends AddDeviceStackScreenProps<SCREENS.AddDetectorDeviceAllProducts> {
  navigation: NativeStackNavigationProp<AddDeviceStackList, SCREENS.AddDetectorDeviceAllProducts>,
}

interface ProductItemProps {
  zone: Zone;
  t: any;
}

export const ProductItem = ({zone, t}: ProductItemProps) => {
  const image = (zone: Zone) => DevicePng[DetectorIdNameMap[zone.detector?.type]];
  const name = (zone: Zone) => zone?.name || t('zone') + ' ' + zone['id'];
  return <View style={$product}>
    <Image source={image(zone)} style={$image}/>
    <Text style={$textSmallWhite}>{name(zone)}</Text>
  </View>;
}

const $product: ViewStyle = {
  height: 140,
  justifyContent: 'center',
  alignItems: 'center'
}

export const AllProducts: FC<AllProductsScreenProps> = (props?: AllProductsScreenProps) => {

  const {t} = useTranslation();
  const {zones} = useStore();
  const [products, setProducts] = useState<Zone[]>([]);

  useEffect(() => {
    if (zones) {
      setProducts(zones);
    }
  }, [zones]);


  const handleContinuePress = async () => navigate(NAVIGATIONS.HubsStack);

  const renderItem = ({item}) => {
    return <ProductItem zone={item} t={t}/>;
  };

  return (<ScanScreen headerTitle={'allYourProducts'}
                      hasPadding={false}
                      showScanner={false}>

      <HorizontalFlatList data={products}
                          renderItem={renderItem}/>
      <View style={$buttons}>
        <Button onPress={handleContinuePress} title={'continue'}/>
      </View>
    </ScanScreen>
  )
}

const $image: ImageStyle = {
  height: responsiveSize(50),
  width: responsiveSize(50),
}

const $buttons: ViewStyle = {
  justifyContent: 'flex-end',
  ...$screenPadding,
  paddingBottom: spacing.lg,
}

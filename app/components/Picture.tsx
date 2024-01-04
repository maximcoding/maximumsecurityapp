import {
  Image,
  StyleSheet,
  TouchableOpacity, View,
} from "react-native";
import React from "react";
import {Spinner} from "./Spinner";
import useUserImage from "../hooks/useUserImage";
import {IconName, ImageSvg} from "../assets";
import {$borderRadius, $shadowBlack} from "../shared/styles";
import {IconSvg} from "./IconSvg";
import {IconSize} from "../theme/sizing";
import {palette} from "../theme";


export type PictureProps = {
  style?: any;
  disableUpload?: boolean;
  placeholderHeight?: number;
  placeholderWidth?: number;
  showCircle?: boolean
};

const WIDTH = 75;

export const Picture = (props: PictureProps) => {

  const {handleCameraShot, uri, isLoading} = useUserImage();

  if (isLoading && !uri) {
    return <Spinner style={styles.loader}/>
  }

  const handleOnPress = () => {
    if (props.disableUpload) {
      return;
    }
    handleCameraShot();
  }

  return (<TouchableOpacity
    style={styles.container}
    onPress={handleOnPress}>

    {!uri && <View style={[props.style]}>
      <Image style={styles.image} source={{uri}}/>
    </View>}

    {uri &&
      <View style={{
        backgroundColor: '#5C5D5F',
        borderRadius: $borderRadius,
        height: 80,
        width: 80,
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <IconSvg name={IconName.Camera} size={IconSize.Button} fillColor={'#5C5D5F'}/>
      </View>}


  </TouchableOpacity>)
}


const styles = StyleSheet.create({
  container: {
    minWidth: WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  },
  placeholder: {
    flexDirection: 'row',
    alignContent: 'center',
    alignSelf: 'center',
  },
  loader: {
    minWidth: WIDTH,
    minHeight: WIDTH
  },
  image: {
    height: 80,
    width: 80,
    borderRadius: $borderRadius,
    ...$shadowBlack,
  }
});

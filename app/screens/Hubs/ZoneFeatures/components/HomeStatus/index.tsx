import {Text, View} from "react-native";
import {$zoneFeaturesColumn, $zoneFeaturesRowInside} from "../shared/styles";
import {TextLabel} from "../shared/TextLabel";
import {$textSmallGray, $textSmallWhite} from "../../../../../shared/styles";
import {SmallButton} from "../shared/SmallButton";
import {palette} from "../../../../../theme";
import React from "react";

export interface HomeStatusProps {
  onAdd: () => any;
}

export const HomeStatus = (props: HomeStatusProps) => {

  return (<View style={$zoneFeaturesColumn}>
    <View>
      <View style={{flexDirection: 'row'}}>
        <TextLabel text={'homeStatus'}/>
        <Text style={$textSmallWhite}> : (<TextLabel text={'on'}/>)</Text>
      </View>
    </View>

    <View style={$zoneFeaturesRowInside}>

      <SmallButton title={'home 1'} onPress={() => {
      }}/>

      <SmallButton title={'addPlus'}
                   style={{backgroundColor: palette.gray4}}
                   textStyle={{...$textSmallGray, color: palette.gray0}}
                   onPress={props.onAdd}/>
    </View>
  </View>)
}

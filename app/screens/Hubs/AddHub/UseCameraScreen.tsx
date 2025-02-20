import {$buttonTextWhite, $buttonToTheBottom, $screenWithPadding} from "../../../shared/styles";
import {palette} from "../../../theme";
import {ImageSvg} from "../../../assets";
import {View} from "react-native";
import {Button} from "../../../components";
import React, {useState} from "react";
import {Screen} from "../../../components/Screen/Screen";
import {goBack} from "../../../navigators";

export const UseCameraScreen = (props) => {

    const [hideUseCamera, setHideUserCamera] = useState(false);
    const handleOk = () => {
        setHideUserCamera(true);
        goBack();
    }

    return (<Screen style={{paddingBottom: 100, ...$screenWithPadding}}>
        <ImageSvg.HubQR style={{alignSelf: 'center', marginTop: 150}}/>
        <View style={[$buttonToTheBottom]}>
            <Button onPress={handleOk} title={'ok'}
                    style={{
                        backgroundColor: palette.transparent,
                        borderColor: palette.white
                    }}
                    textStyle={$buttonTextWhite}
            />
        </View>
    </Screen>)
}

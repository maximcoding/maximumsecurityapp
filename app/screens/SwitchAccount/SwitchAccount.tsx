import {ScreenModal} from "../../components/Screen/ScreenModal.tsx";
import {$screenPadding} from "../../shared/styles.ts";
import {Text} from "react-native";
import {goBack} from "../../navigators";

export const SwitchAccountModal = () => {

    goBack();
    return (<ScreenModal style={$screenPadding}>
        <Text>Switch Accounts</Text>
    </ScreenModal>)
}

import {HubsList} from "./HubList.tsx";
import {ScreenModal} from "../../components/Screen/ScreenModal.tsx";
import {$screenPadding} from "../../shared/styles.ts";

export const HubListModal = (props) => {
    return (<ScreenModal>
        <HubsList {...props} showSelected={true}></HubsList>
    </ScreenModal>)
}


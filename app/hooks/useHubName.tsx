import {useStore} from "../store/app.store";
import {useApiService} from "../services/api.service.ts";

export const useHubName = () => {
    const {setDeviceName, getDeviceName} = useApiService();

    const {selectedHubId, selectedHubName} = useStore();

    return {hubName: selectedHubName || selectedHubId, getDeviceName, setDeviceName};
}

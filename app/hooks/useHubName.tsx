import {useStore} from "../store/app.store";

export const useHubName = () => {
  const {selectedHubId, selectedHubName} = useStore();
  return selectedHubName || selectedHubId || 'hubName';
}

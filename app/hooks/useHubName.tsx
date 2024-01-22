import {useStore} from "../store";

export const useHubName = () => {
  const {selectedHubId, selectedHubName} = useStore();

  return selectedHubName || selectedHubId || 'hubName';
}

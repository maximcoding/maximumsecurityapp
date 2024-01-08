import {useApiService} from "../services/api.service";
import {useCallback, useEffect, useState} from "react";
import {useStore} from "../store";
import useCamera from "./useCamera";
import {ca} from "date-fns/locale";
import {Zone} from "../types/zone";

const useZoneImage = (zone: Zone) => {

  const {uid, selectedHubId} = useStore();
  const {openCamera} = useCamera({cameraType: 'front', mediaType: 'photo'});
  const {downloadDeviceImage, uploadDeviceImage} = useApiService();
  const [uri, setUri] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const getImage = useCallback(async () => {
    if (!zone || !selectedHubId || !uid) {
      return;
    }
    try {
      setIsLoading(true);
      const uri = await downloadDeviceImage(uid, selectedHubId, zone);
      setUri(uri);
    } catch (e) {
    } finally {
      setIsLoading(false);
    }
  }, [zone, selectedHubId]);

  const handleCameraShot = async () => {
    const cameraShot = await openCamera();
    setIsLoading(true);
    const res = await uploadDeviceImage(uid, selectedHubId, zone, cameraShot);
    await getImage();
    setIsLoading(false);
  }

  useEffect(() => {
    if (!uri) {
      getImage();
    }
  }, [zone, selectedHubId]);

  // Sometimes we want to run side-effects when a screen is focused.
  // A side effect may involve things like adding an event listener,
  // fetching data, updating document title, etc.
  // While this can be achieved using focus and blur events, it's not very ergonomic.

  // useFocusEffect(
  //   useCallback(() => {
  //     const unsubscribe = getUserImage();
  //     return () => unsubscribe();
  //   }, [useuserProfilerId])
  // );

  return {
    uri,
    isLoading,
    getImage,
    handleCameraShot
  }
}
export default useZoneImage;

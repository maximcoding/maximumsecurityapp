import {useApiService} from "../services/api.service";
import {useEffect, useState} from "react";
import {useStore} from "../store";
import useCamera from "./useCamera";

const useUserImage = () => {

  const {uid, uploadUserImage} = useStore();

  const {openCamera} = useCamera({cameraType: 'back', mediaType: 'photo'});
  const {downloadUserImage, getUser} = useApiService();
  const [uri, setUri] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const getUserImage = async () => {
    try {
      setIsLoading(true);
      const user = await getUser(uid);
      const uri = await downloadUserImage(uid, user.image);
      setUri(uri);
    } catch (e) {
    } finally {
      setIsLoading(false);
    }
  }

  const handleCameraShot = async () => {
    const cameraShot = await openCamera();
    const {fileName, uri} = cameraShot;
    const res = await uploadUserImage(uid, {fileName, uri});
    await getUserImage();
  }

  useEffect(() => {
    getUserImage();
  }, []);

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
    getUserImage,
    handleCameraShot
  }
}
export default useUserImage;

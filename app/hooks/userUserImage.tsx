import {useApiService} from "../services/api.service";
import {useEffect, useState} from "react";
import {useStore} from "../store";
import useFrontCamera from "./useFrontCamera";

const userUserImage = () => {

  const {downloadUserImage} = useApiService();
  const {openCamera} = useFrontCamera();
  const {userProfile, uid, uploadUserImage} = useStore();
  const [isLoading, setIsLoading] = useState(true);
  const [uri, setUri] = useState('');


  const getUserImage = async () => {
    try {
      const {image} = userProfile;
      setIsLoading(true);
      const uri = await downloadUserImage(uid, image);
      setUri(uri);
    } catch (e) {
    } finally {
      setIsLoading(false)
    }
  }

  const handleCameraShot = async () => {
    try {
      setIsLoading(true);
      const cameraShot = await openCamera();
      const {fileName, uri} = cameraShot;
      const res = uploadUserImage(uid, {fileName, uri});
      await getUserImage();
    } catch (e) {
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getUserImage();
  }, [userProfile]);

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
export default userUserImage;

import {useApiService} from "../services/api.service";
import {useEffect, useState} from "react";
import {useStore} from "../store/app.store";
import useCamera from "./useCamera";

const useCameraForUser = () => {

    const {uid, uploadUserImage, getCachedImage, addToCacheImage} = useStore();

    const {openCamera} = useCamera({cameraType: 'back', mediaType: 'photo'});
    const {downloadImage, getUser} = useApiService();

    const [isLoading, setIsLoading] = useState(false);
    const [uri, setUri] = useState('');

    const getUserImage = async (uid) => {
        try {
            setIsLoading(true);
            const user = await getUser(uid);
            const cachedImage = getCachedImage(uid);
            if (user && uid) {
                const uri = !!cachedImage ? cachedImage : await downloadImage(`images/users/${uid}`);
                addToCacheImage(uid, uri);
                setUri(uri);
            }
        } catch (e) {
        } finally {
            setIsLoading(false);
        }
    };

    const handleCameraShot = async () => {
        const cameraShot = await openCamera();
        if (cameraShot) {
            const {fileName, uri} = cameraShot;
            const res = await uploadUserImage(uid, {fileName, uri});
            await getUserImage(uid);
        }
    };

    useEffect(() => {
        if (!uid) {
            return;
        }
        getUserImage(uid);
    }, [uri, uid]);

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
export default useCameraForUser;

import {useApiService} from "../services/api.service";
import {useCallback, useEffect, useState} from "react";
import useCamera from "./useCamera";

const useCameraImage = (path: string) => {

    const {downloadImage, uploadImage} = useApiService();

    const {openCamera} = useCamera({cameraType: 'front', mediaType: 'photo'});

    const [uri, setUri] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    const getImage = useCallback(async (path) => {
        setIsLoading(true);
        if (typeof path !== "string") {
            return;
        }
        try {
            const uri = await downloadImage(path);
            setUri(uri);
        } catch (error) {
            setIsLoading(false);
        } finally {
            setIsLoading(false);
        }
    }, [path]);

    const shotAndUpload = useCallback(async (path: string) => {
        const data = await openCamera();
        if (!data?.uri) {
            return;
        }
        setIsLoading(true);
        const res = await uploadImage(path, data?.uri);
        await getImage(path);
        setIsLoading(false);
    }, [path, uri]);

    useEffect(() => {
        if (!uri && path) {
            getImage(path);
        }
    }, [uri, path]);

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
        shotAndUpload
    }
}
export default useCameraImage;

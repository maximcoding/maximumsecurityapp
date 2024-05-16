import {requestAndroidCameraPermission} from "../utils/permissions";
import {isIOS} from "../utils";
import {launchCamera} from "react-native-image-picker";
import {useState} from "react";

export type FrontCameraProps = {
    cameraType: 'front' | 'back',
    mediaType: 'photo' | 'video' | 'mixed',
    saveToPhotos?: true,
    selectionLimit?: number;
};

const useCamera = (props: FrontCameraProps) => {

    let cameraType = props?.cameraType || 'back'
    let mediaType = props?.mediaType || 'photo';
    let saveToPhotos = props?.saveToPhotos || true;

    const [cameraShot, setCameraShot] = useState(null);
    const [shotUri, setShotUri] = useState(null);

    const openCamera = async () => {
        const hasPermissions = await requestAndroidCameraPermission();
        if (isIOS || hasPermissions) {
            const data = await launchCamera({
                cameraType,
                mediaType,
                saveToPhotos,
            });
            if (data.assets) {
                const shot = data.assets[0];
                if (shot) {
                    setCameraShot(shot);
                    setShotUri(shot?.uri);
                    return shot;
                }
            }
        }
    }

    return {
        cameraShot,
        shotUri,
        openCamera
    }
}

export default useCamera;

import {useEffect, useState} from "react";
import {useStore} from "../store/app.store";
import {useApiService} from "../services/api.service";
import {UserRole} from "../types";
import {HubUnit, UserAcl} from "../store/devices.store.ts";
import {Alert} from "react-native";
import {ca} from "date-fns/locale";

export const useUserAcl = () => {
    const {getUserFromHub, getUserAclFromUsers, getTechFromHub, changeUserAccess} = useApiService();
    const {uid, selectedHubId} = useStore();

    const [role, setRole] = useState<UserRole>();
    const [code, setCode] = useState<number>();
    const [expirationTime, setExpirationTime] = useState<number>();

    useEffect(() => {
        if (!selectedHubId || !uid) {
            return;
        }
        const fetchUserFromHub = async () => {
            let userInHub = await getUserFromHub(selectedHubId, uid);
            try {
                if (userInHub?.role) {
                    setRole(userInHub.role);
                }
                if (userInHub?.code) {
                    setCode(userInHub.code);
                }
                if (userInHub?.expirationTime) {
                    setExpirationTime(userInHub.expirationTime);
                }
            } catch (e) {
                if (e) {
                    console.error('Error fetching getUserFromHub', e);
                }
            }
            if (userInHub && !userInHub.role) {
                Alert.alert('Error', `The user ${uid} does not have a role in hub ${selectedHubId}`);
            }
            if (!userInHub) {
                try {
                    const tech = await getTechFromHub(selectedHubId);
                    console.log('tech', tech);
                    if (tech) {
                        setRole(UserRole.Technician);
                        setCode(tech.code);
                        setExpirationTime(tech.expirationTime);
                    }
                    const user = await getUserAclFromUsers(selectedHubId, uid);
                    if (user.code !== tech.code) {
                        Alert.alert('Error', `The user ${uid} code does not match the technician code for hub ${selectedHubId}`);
                    }
                } catch (e) {
                    console.log('error fetching getTechFromHub', e);
                }
            }
        };
        fetchUserFromHub();
        return () => {
        };
    }, [selectedHubId, uid, getUserFromHub, getTechFromHub]);


    const updateAccess = async (hubId: string, data: Partial<HubUnit>) => {
        try {
            // await updateHubDevice(uid, hubId, data);
            await changeUserAccess(hubId, uid, data.role, data.code, data.expirationTime);
            setExpirationTime(data.expirationTime);
            setCode(data.code);
            setRole(data.role);
        } catch (e) {
            Alert.alert(e.message);
        }
    }

    return {myUID: uid, role, code, expirationTime, setExpirationTime, setCode, setRole, updateAccess: updateAccess};
};

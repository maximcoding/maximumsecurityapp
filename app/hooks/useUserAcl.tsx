import {useEffect, useState} from "react";
import {useStore} from "../store/app.store";
import {useApiService} from "../services/api.service";
import {UserRole} from "../types";
import {HubUnit, UserAcl} from "../store/devices.store.ts";
import {Alert} from "react-native";

export const useUserAcl = () => {
    const {getUserFromHub, getTechFromHub, updateHubDevice} = useApiService();
    const {uid, selectedHubId} = useStore();

    const [role, setRole] = useState<UserRole>();
    const [code, setCode] = useState<number>();
    const [expirationTime, setExpirationTime] = useState<number>();

    useEffect(() => {
        if (!selectedHubId || !uid) {
            return;
        }
        const fetchData = async () => {
            try {
                const user = await getUserFromHub(selectedHubId, uid);
                if (user) {
                    if (user.role) {
                        setRole(user?.role);
                    }
                    if (user.code) {
                        setCode(user?.code);
                    }
                    if (user?.expirationTime) {
                        setExpirationTime(user?.expirationTime);
                    }
                } else {
                    const tech = await getTechFromHub(selectedHubId);
                    if (tech) {
                        setRole(UserRole.Technician);
                        setCode(tech.code);
                        setExpirationTime(tech.expirationTime);
                    }
                }
            } catch (error) {
                console.error('Error fetching data from hub', error);
            }
        };
        fetchData();
        return () => {
        };
    }, [selectedHubId, uid, getUserFromHub, getTechFromHub]);


    const updateAccess = async (hubId: string, data: UserAcl) => {
        try {
            await updateHubDevice(uid, hubId, data);
            setExpirationTime(data.expirationTime);
            setCode(data.code);
            setRole(data.role);
        } catch (e) {
            Alert.alert(e.message);
        }
    }

    return {role, code, expirationTime, setExpirationTime, setCode, setRole, updateAccess: updateAccess};
};

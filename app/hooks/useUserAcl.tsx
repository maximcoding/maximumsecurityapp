import {useEffect, useState} from "react";
import {useStore} from "../store/app.store";
import {useApiService} from "../services/api.service";
import {UserRole} from "../types";
import {HubUnit, UserAcl} from "../store/devices.store.ts";
import {Alert} from "react-native";
import {ca} from "date-fns/locale";

export const useUserAcl = () => {
    const {getUserFromHub, getUserAclFromUsers, getTechFromHub, updateHubDevice} = useApiService();
    const {uid, selectedHubId} = useStore();

    const [role, setRole] = useState<UserRole>();
    const [code, setCode] = useState<number>();
    const [expirationTime, setExpirationTime] = useState<number>();
    const [user, setUser] = useState();

    useEffect(() => {
        if (!selectedHubId || !uid) {
            return;
        }
        const fetchData = async () => {
            let user = null;
            try {
                user = await getUserFromHub(selectedHubId, uid);
            } catch (e) {
                if (e) {
                    console.error('Error fetching getUserFromHub', e);
                }
            }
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
                try {
                    const tech = await getTechFromHub(selectedHubId);
                    user = await getUserAclFromUsers(selectedHubId, uid);
                    if (tech) {
                        setRole(UserRole.Technician);
                        setCode(tech.code);
                        setExpirationTime(tech.expirationTime);
                    }
                    setUser(user);
                } catch (e) {
                    console.log('error fetching getTechFromHub', e);
                }
            }

        };
        fetchData();
        return () => {
        };
    }, [selectedHubId, uid, getUserFromHub, getTechFromHub]);


    const updateAccess = async (hubId: string, data: Partial<HubUnit>) => {
        try {
            await updateHubDevice(uid, hubId, data);
            setExpirationTime(data.expirationTime);
            setCode(data.code);
            setRole(data.role);
        } catch (e) {
            Alert.alert(e.message);
        }
    }

    return {myUID: uid, role, code, expirationTime, setExpirationTime, setCode, setRole, updateAccess: updateAccess};
};

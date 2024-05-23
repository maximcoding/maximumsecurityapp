import {useEffect, useState} from "react";
import {useStore} from "../store/app.store";
import {useApiService} from "../services/api.service";
import {UserRole} from "../types";

export const useUserAcl = () => {
    const { getUserFromHub, getTechFromHub } = useApiService();
    const { uid, selectedHubId } = useStore();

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
                    setRole(user.role);
                    setCode(user.code);
                    setExpirationTime(user.expirationTime);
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

        // Optional: Cleanup function to handle component unmounting during fetch operations
        return () => {
            // Implement cleanup if necessary, e.g., canceling API requests
        };
    }, [selectedHubId, uid, getUserFromHub, getTechFromHub]);

    return { role, code, expirationTime };
};

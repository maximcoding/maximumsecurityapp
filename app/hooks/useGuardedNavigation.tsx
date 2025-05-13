// file: navigation/useGuardedNavigation.ts
import {useNavigation} from '@react-navigation/native';

export const useGuardedNavigation = () => {
    const navigation = useNavigation();

    const navigateWithGuard = async (
        routeName: string,
        params: any = {},
        guard: () => Promise<boolean>
    ) => {
        const isAllowed = await guard();
        if (isAllowed) {
            navigation.navigate(routeName as never, params as never);
        } else {
            console.warn(`Navigation to ${routeName} blocked by guard.`);
            // Optional: Show a toast/snackbar or redirect
        }
    };

    return {navigateWithGuard};
};


// Usage example
// const HomeScreen = () => {
//     const { navigateWithGuard } = useGuardedNavigation();
//
//     const checkAccess = async () => {
//     };
//
//     return (
//         <View>
//             <Button
//                 title="Go to Profile"
//                 onPress={() =>
//                     navigateWithGuard('Profile', {}, checkAccess)
//                 }
//             />
//         </View>
//     );
// };

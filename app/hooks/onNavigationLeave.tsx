import {useEffect} from "react";
import {useNavigation} from "@react-navigation/native";

export const onNavigationLeave = (actionTodo: () => void) => {
  const navigation = useNavigation();
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      actionTodo();
    });
    return unsubscribe;
  }, [navigation]);
}

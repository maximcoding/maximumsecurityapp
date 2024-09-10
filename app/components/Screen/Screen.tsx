import {SafeAreaView, View, ViewStyle} from "react-native";
import React from "react";
import {Loader} from "../Loader";
import {useStore} from "../../store/app.store";
import {useSafeAreaInsets} from "react-native-safe-area-context";

export interface ScreenContainerProps {
    style?: ViewStyle | ViewStyle[];
    children: any;
    loaderText?: string;
    title?: string;
}

export const Screen: React.FC<ScreenContainerProps> = ({style, children, title, loaderText}: ScreenContainerProps) => {

    const {isLoading} = useStore();

    const insets = useSafeAreaInsets();

    const $screen = {
        flex: 1,
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
        paddingRight: insets.right,
    };

    return (<SafeAreaView style={$screen}>
        <View pointerEvents={isLoading ? "none" : "box-none"} style={[style$, style]}>
            {isLoading && <Loader text={loaderText}/>}
            {children}</View>
    </SafeAreaView>)
}


const style$: ViewStyle = {
    flex: 1,
    width: '100%',
    flexDirection: 'column',
};

import {SafeAreaView, View, ViewStyle} from "react-native";
import React from "react";
import {Loader} from "../Loader";
import {useStore} from "../../store/app.store";

export interface ScreenContainerProps {
    style?: ViewStyle | ViewStyle[];
    children: any;
    loaderText?: string;
    title?: string;
}

export const Screen: React.FC<ScreenContainerProps> = ({style, children, title, loaderText}: ScreenContainerProps) => {

    const {isLoading} = useStore();

    const $screen = {flex: 1};

    return (<SafeAreaView style={[$screen]}>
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

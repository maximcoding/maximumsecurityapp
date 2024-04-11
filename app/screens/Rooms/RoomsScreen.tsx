import React, {FC, useEffect, useState} from "react";
import {Animated, Dimensions, FlatList, Text, TouchableOpacity, View, ViewStyle} from 'react-native';
import {IconSvg} from "../../components";
import {
    $borderRadius,
    $headerTitle, $rowCenter,
    $screenWithPadding,
    $textBold,
    $textCenter,
    $textSmallWhite,
    $textWhite
} from "../../shared/styles";
import {IconName} from "../../assets";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon";
import {useStore} from "../../store/app.store";
import {RoomImage} from "./RoomImage";
import {Screen} from "../../components/Screen/Screen";
import {fontSize, palette, spacing} from "../../theme";
import {useTranslation} from "react-i18next";
import {useHubName} from "../../hooks/useHubName";

interface RoomsScreenProps {
}

export const RoomsScreen: FC<RoomsScreenProps> = () => {

    const {selectedHubId, partitions, isLoading} = useStore();

    let countArmed = partitions?.filter(p => p.arm === 1)?.length;
    let maxArmed = partitions?.length;
    let minArmed = 0;

    const hubName = useHubName();
    const [direction, setDirection] = useState(ChevronIconDir.down);
    const [armed, setArmed] = useState(countArmed === minArmed);
    const [disarmed, setDisarmed] = useState(countArmed === maxArmed);
    const [partial, setPartial] = useState(countArmed !== minArmed && countArmed !== maxArmed);

    const {t} = useTranslation();
    const [loadingText, setLoadingText] = useState("");
    const [isColumn, setIsColumn] = useState(false);

    const onPressChevron = () => {
        setIsColumn(!isColumn);
        setDirection(direction === ChevronIconDir.down ? ChevronIconDir.up : ChevronIconDir.down);
        Animated.timing(animation, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
        }).start(() => {
            setIsColumn(!isColumn);
            setDirection(direction === ChevronIconDir.down ? ChevronIconDir.up : ChevronIconDir.down);
            animation.setValue(0);
        });
    }

    const $iconStyle: ViewStyle = {
        alignSelf: 'center',
        alignItems: 'center',
        height: isColumn ? 130 : 64,
        width: isColumn ? 130 : 64,
        transform: [{scale: isColumn ? 1.2 : 0.6}],
        marginBottom: 10,
    };

    const $labelStyle: ViewStyle = {
        opacity: Number(isColumn),
        ...$textSmallWhite,
        ...$textBold,
    }

    const onSwitch = (arm: number) => {
        countArmed = partitions?.filter(p => p.arm === 1)?.length;
        maxArmed = partitions?.length;
        minArmed = 0;
        if (arm === 1) {
            setLoadingText('arming');
        }
        if (arm === 0) {
            setLoadingText('disarming');
        }
    }


    const renderItem = ({item}) => <RoomImage
        onSwitch={onSwitch}
        isColumn={isColumn}
        selectedHubId={selectedHubId} partition={item}/>

    const $showWhenColumn = {
        opacity: Number(isColumn)
    }

    const $container: ViewStyle = {
        alignContent: 'center',
        flex: isColumn ? 1 : 0,
    };

    const $chevronContainer: ViewStyle = {
        flex: 1,
        paddingVertical: spacing.xxs
    }
    const $chevron: ViewStyle = {
        // paddingBottom: isColumn ? 0 : spacing.md,
        alignSelf: 'center',
        justifyContent: 'center',
        // top: isColumn ? 60 : 0,
        flex: isColumn ? 1 : 0,
        // flex: isColumn ? 1 : 0,
    };

    const handleDisarm = () => {
    }

    const handleArm = () => {
    }

    const handlePartial = () => {
    }

    const handleNight = () => {
    }

    const animation = useState(new Animated.Value(0))[0]; // Animation value for transition

    const animatedScale = animation.interpolate({
        inputRange: [1, 2],
        outputRange: [1, 1]
    });

    const animatedStyle = {
        opacity: animation.interpolate({
            inputRange: [0, 1],
            outputRange: [1, 0.5] // Fade to 0.5 opacity during switch
        }),
        transform: [{scale: animatedScale}]
    };

    useEffect(() => {
        setArmed(countArmed === minArmed);
        setDisarmed(countArmed === maxArmed);
        setPartial(countArmed !== minArmed && countArmed !== maxArmed);
    }, [partitions]);

    return (<Screen
        loaderText={loadingText}
        style={$screenWithPadding}>
        <View style={$container}>
            {/*<View style={[]}>*/}
            {isColumn && <Text style={[$hubName, $showWhenColumn]}>{t(hubName)}</Text>}
            {/*<TouchableOpacity*/}
            {/*    style={{paddingHorizontal: spacing.sm}}*/}
            {/*    onPress={() => {*/}
            {/*    }}>*/}
            {/*    <IconSvg name={IconName.Pencil} size={IconSize.Button} fillColor={palette.gray0}/>*/}
            {/*</TouchableOpacity>*/}
            {/*</View>*/}
            <Animated.View style={[isColumn ? $gridContainer : $rowContainer, animatedStyle]}>
                <TouchableOpacity onPress={handleArm}
                                  style={$iconStyle}>
                    <IconSvg name={IconName.Arm}
                             color={armed ? palette.green : palette.disabled}/>
                    <Text style={$labelStyle}>{t('arm')}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleDisarm}
                                  style={$iconStyle}>
                    <IconSvg name={IconName.Disarm}
                             color={disarmed ? palette.green : palette.disabled}/>
                    <Text style={$labelStyle}>{t('disarm')}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handlePartial}
                                  style={$iconStyle}>
                    <IconSvg name={IconName.Partial}
                             color={partial ? palette.green : palette.disabled}/>
                    <Text style={$labelStyle}>{t('partial')}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleNight}
                                  style={$iconStyle}>
                    <IconSvg name={IconName.Night}/>
                    <Text style={$labelStyle}>{t('night')}</Text>
                </TouchableOpacity>
            </Animated.View>
        </View>

        {isColumn && <View style={$widget}>
            <View style={$rowCenter}>
                <IconSvg name={IconName.Temperature} fillColor={palette.transparent}/>
                <Text style={[$textSmallWhite, {fontSize: fontSize.normal}]}>23</Text>
            </View>
            <View style={$rowCenter}>
                <IconSvg name={IconName.Humidity} fillColor={palette.transparent}/>
                <Text style={[$textSmallWhite, {fontSize: fontSize.normal}]}>28%</Text>
            </View>
            <View style={$rowCenter}>
                <IconSvg name={IconName.Battery}
                         fillColor={palette.transparent}/>
                <Text style={[$textSmallWhite, {
                    paddingHorizontal: spacing.xxs,
                    fontSize: fontSize.normal
                }]}>100%</Text>
            </View>
        </View>}

        <View style={$chevronContainer}>
            <TouchableOpacity
                style={$chevron}
                onPress={onPressChevron}>
                <ChevronIcon direction={direction} size={30} disabled={true}/>
            </TouchableOpacity>
            <FlatList style={isColumn ? {} : $scroll}
                      key={isColumn ? 'v' : 'h'}
                      data={partitions}
                      horizontal={isColumn}
                      numColumns={!isColumn ? 2 : undefined}
                      renderItem={renderItem}
                      keyExtractor={item => item.id}
            />
        </View>

    </Screen>)
}


const $rowContainer: ViewStyle = {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'nowrap',
};

const $gridContainer: ViewStyle = {
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
    flexWrap: 'wrap',
    alignSelf: 'center',
    width: 360,
    height: 360,
}

const $scroll: ViewStyle = {
    // flex: 1,
    alignSelf: 'center',
    height: '100%',
    flexWrap: "wrap"
};

const $hubName: ViewStyle[] = [$textWhite, $textCenter, $textBold, $headerTitle];

const $widget: ViewStyle = {
    height: 50,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    backgroundColor: palette.gray3,
    borderRadius: $borderRadius,
    alignSelf: 'center',
    width: Dimensions.get('window').width / 1.6,
}
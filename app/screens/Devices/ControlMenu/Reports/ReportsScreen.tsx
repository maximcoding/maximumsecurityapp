import React, {FC, useEffect, useState} from "react"
import {TouchableOpacity, ViewStyle} from "react-native"
import {ScreenX} from "../../../../components";
import {useTranslation} from "react-i18next";
import {useAppStore} from "../../../../store";
import {IUserDevice} from "../../../../store/devices.store";
import {useErrorMessage} from "../../../../hooks/useErrorMessage";
import {PicCodeMode, PinCodeScreenParams} from "../AccessSettings/PinCodeScreen";
import {navigate} from "../../../../navigators";
import {NAVIGATIONS, SCREENS} from "../../../index";
import {createExpirationTime} from "../../../../utils/expirationTime";
import {onNavigationLeave} from "../../../../hooks/onNavigationLeave";
import {ListItem} from "@rneui/base";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {palette} from "../../../../theme/themes";
import {
  $accordionListItemIcon,
  $listItem,
  $listItemTitleDisabled,
  $listItemValueDisabled
} from "../../../../shared/styles";
import {IconSize} from "../../../../theme/sizing";
import {ListItemTitle} from "../../../../components/ListItemTitle";
import {ListItemSubtitle} from "../../../../components/ListItemSubTitle";
import {ListItemValue} from "../../../../components/ListItemValue";
import DatePicker from "react-native-date-picker";
import {minimumDate} from "../../../../utils/minimumDate";
import Icon, {IconType} from "react-native-dynamic-vector-icons";


interface ReportsScreenProps {
  deviceId: string;
}

export const ReportsScreen: FC<ReportsScreenProps> = function ReportsScreen({deviceId}: any) {

  const {t} = useTranslation();
  const {uid, getUserDevice, getDevices, updateUserDevice, error, setError} = useAppStore(state => state);
  const [userDevice, setUserDevice] = useState<IUserDevice>();
  const [expanded, setExpanded] = useState(false);

  const errorMessage = useErrorMessage();

  const handleFullReportsPress = () => {
    navigate(SCREENS.FullReport);
  }

  const handleFailureReport = () => {
    navigate(SCREENS.FailuresReports);
  }


  return (<>
    <ListItem.Accordion
      icon={<SimpleLineIcon name={'arrow-down'} color={palette.icon} size={12}/>}
      bottomDivider containerStyle={$listItem}
      content={
        <>
          <SimpleLineIcon style={$accordionListItemIcon} name={'graph'} color={palette.warning}
                          size={IconSize.ListItem}/>
          <ListItem.Content>
            <ListItem.Title><ListItemTitle title={'reports'}/></ListItem.Title>
            {/*<ListItem.Subtitle><ListItemSubtitle title={t('pinCode')}/></ListItem.Subtitle>*/}
          </ListItem.Content>
        </>
      }
      isExpanded={expanded}
      onPress={() => setExpanded(!expanded)}>
      <ListItem containerStyle={$listItem} topDivider={true}>
        <Icon
          type={IconType.Feather}
          name={'umbrella'}
          size={IconSize.Button}
          color={palette.icon}
        />
        {/*<SimpleLineIcon name={'event'} color={palette.icon} size={IconSize.ListItem}/>*/}
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'fullReport'}/></ListItem.Title>
        </ListItem.Content>
        <TouchableOpacity onPress={handleFullReportsPress}>
          <ListItem.Title><ListItemValue value={'12'}/></ListItem.Title>
        </TouchableOpacity>
      </ListItem>

      <ListItem containerStyle={$listItem} topDivider={true}>
        <Icon
          type={IconType.Feather}
          name={'cloud-drizzle'}
          size={IconSize.Button}
          color={palette.danger}
        />
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'failuresReports'}/></ListItem.Title>
        </ListItem.Content>
        <TouchableOpacity onPress={handleFullReportsPress}>
          <ListItem.Title><ListItemValue value={'12'}/></ListItem.Title>
        </TouchableOpacity>
      </ListItem>


      <ListItem containerStyle={$listItem} topDivider={true}>
        <Icon
          type={IconType.Feather}
          name={'toggle-left'}
          size={IconSize.Button}
          color={palette.icon}
        />
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'armDisarmReports'}/></ListItem.Title>
        </ListItem.Content>
        <TouchableOpacity onPress={handleFullReportsPress}>
          <ListItem.Title><ListItemValue value={'12'}/></ListItem.Title>
        </TouchableOpacity>
      </ListItem>

      <ListItem containerStyle={$listItem} topDivider={true}>
        <Icon
          type={IconType.Feather}
          name={'radio'}
          size={IconSize.Button}
          color={palette.icon}
        />
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'zoneEventsReports'}/></ListItem.Title>
        </ListItem.Content>
        <TouchableOpacity onPress={handleFullReportsPress}>
          <ListItem.Title><ListItemValue value={'12'}/></ListItem.Title>
        </TouchableOpacity>
      </ListItem>

      <ListItem containerStyle={$listItem} topDivider={true}>
        <Icon
          type={IconType.Feather}
          name={'alert-triangle'}
          size={IconSize.Button}
          color={palette.warning}
        />
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'zoneStatusReport'}/></ListItem.Title>
        </ListItem.Content>
        <TouchableOpacity onPress={handleFullReportsPress}>
          <ListItem.Title><ListItemValue value={'12'}/></ListItem.Title>
        </TouchableOpacity>
      </ListItem>


      <ListItem containerStyle={$listItem} topDivider={true}>
        <SimpleLineIcon name={'energy'} color={palette.warning} size={IconSize.ListItem}/>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'batteryReport'}/></ListItem.Title>
        </ListItem.Content>
        <TouchableOpacity onPress={handleFullReportsPress}>
          <ListItem.Title><ListItemValue value={'12'}/></ListItem.Title>
        </TouchableOpacity>
      </ListItem>

      <ListItem containerStyle={$listItem} topDivider={true}>
        <Icon
          type={IconType.Feather}
          name={'radio'}
          size={IconSize.Button}
          color={palette.secondary}
        />
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'rssiReport'}/></ListItem.Title>
        </ListItem.Content>
        <TouchableOpacity onPress={handleFullReportsPress}>
          <ListItem.Title><ListItemValue value={'12'}/></ListItem.Title>
        </TouchableOpacity>
      </ListItem>

    </ListItem.Accordion>
  </>)
}

import React, {FC, useState} from "react"
import {TouchableOpacity} from "react-native"
import {useTranslation} from "react-i18next";
import {useStore} from "../../../../store/app.store";
import {HubUnit} from "../../../../store/devices.store";
import {useErrorMessage} from "../../../../hooks/useErrorMessage";
import {navigate} from "../../../../navigators";
import {SCREENS} from "../../../index";
import {ListItem} from "@rneui/base";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {palette} from "../../../../theme";
import {
  $accordionListItemIcon,
  $listItem,
} from "../../../../shared/styles";
import {IconSize} from "../../../../theme/sizing";
import {ListItemTitle} from "../../../../components/ListItem/ListItemTitle";
import {ListItemValue} from "../../../../components/ListItem/ListItemValue";
import Icon, {IconType} from "react-native-dynamic-vector-icons";


interface ReportsScreenProps {
  hubId: string;
}

export const ReportsScreen: FC<ReportsScreenProps> = function ReportsScreen({hubId}: any) {

  const {t} = useTranslation();
  const {uid, getHubDevice, updateHubDevice, error, setError} = useStore(state => state);
  const [userDevice, setUserDevice] = useState<HubUnit>();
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
      icon={<SimpleLineIcon name={'arrow-down'} color={palette.green} size={12}/>}
      bottomDivider containerStyle={$listItem}
      content={
        <>
          <SimpleLineIcon style={$accordionListItemIcon} name={'graph'} color={palette.orange}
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
          color={palette.green}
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
          color={palette.orange}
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
          color={palette.green}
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
          color={palette.green}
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
          color={palette.orange}
        />
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'zoneStatusReport'}/></ListItem.Title>
        </ListItem.Content>
        <TouchableOpacity onPress={handleFullReportsPress}>
          <ListItem.Title><ListItemValue value={'12'}/></ListItem.Title>
        </TouchableOpacity>
      </ListItem>


      <ListItem containerStyle={$listItem} topDivider={true}>
        <SimpleLineIcon name={'energy'} color={palette.orange} size={IconSize.ListItem}/>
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
          color={palette.orange}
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

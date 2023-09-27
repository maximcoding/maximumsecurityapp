import {useNavigationState} from '@react-navigation/native';

const usePreviousScreenName = () => {
  const navigationState = useNavigationState(state => state);
  const previousScreenName = navigationState?.routes[navigationState?.index - 1]?.name;

  return previousScreenName;
};

export default usePreviousScreenName;

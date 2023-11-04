import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import './app/services/messaging';

AppRegistry.registerComponent(appName, () => App);



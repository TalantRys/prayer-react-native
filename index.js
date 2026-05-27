/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './src/app/entrypoint';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);

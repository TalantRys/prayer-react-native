/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './src/app/entrypoint';
import { name as appName } from './app.json';
import { withOnBootNetworkActivityRecording } from '@rozenite/network-activity-plugin';

AppRegistry.registerComponent(appName, () => App);

withOnBootNetworkActivityRecording();

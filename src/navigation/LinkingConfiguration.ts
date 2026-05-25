import { LinkingOptions } from '@react-navigation/native';
import * as Linking from 'expo-linking';
import { SCREEN_ROUTES } from '@constants';

const linking: LinkingOptions<any> = {
  prefixes: [Linking.createURL('/'), 'taskmanager://'],
  config: {
    screens: {
      [SCREEN_ROUTES.BOTTOM_TABS]: {
        screens: {
          [SCREEN_ROUTES.HOME]: 'home',
          [SCREEN_ROUTES.SETTINGS]: 'settings',
          [SCREEN_ROUTES.MY_STATUS]: 'status',
          [SCREEN_ROUTES.PROFILE]: 'profile',
        },
      },
    },
  },
};

export default linking;

import React from 'react';
import {
  createNavigationContainerRef,
  NavigationContainer,
} from '@react-navigation/native';

import { SCREEN_ROUTES } from '@constants';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { TabBar } from '@components';
import LinkingConfiguration from '../navigation/LinkingConfiguration';
import Icon from '@expo/vector-icons/FontAwesome';
import {
  HomeScreen,
  LoginScreen,
  RegisterScreen,
  TasksScreen,
  ProfileScreen,
  CreateTaskScreen,
  NotificationScreen,
  ProjectsScreen,
  CategoriesScreen,
} from '@screens';
import { useUserStore } from '../store/userStore';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
export const navigationRef = createNavigationContainerRef<any>();

const screenOptions = { headerShown: false };

const renderTabBar = (props: BottomTabBarProps) => <TabBar {...props} />;

const HomeIcon = ({ color, size }: { color: string; size: number }) => (
  <Icon name="home" color={color} size={size} />
);
const TasksIcon = ({ color, size }: { color: string; size: number }) => (
  <Icon name="list-alt" color={color} size={size} />
);
const ProfileIcon = ({ color, size }: { color: string; size: number }) => (
  <Icon name="user" color={color} size={size} />
);

function BottomTabs() {
  return (
    <Tab.Navigator
      detachInactiveScreens
      backBehavior="history"
      tabBar={renderTabBar}
      screenOptions={screenOptions}
    >
      <Tab.Screen
        options={{ title: 'Home', tabBarIcon: HomeIcon }}
        name={SCREEN_ROUTES.HOME}
        component={HomeScreen}
      />
      <Tab.Screen
        options={{ title: 'Tasks', tabBarIcon: TasksIcon }}
        name={SCREEN_ROUTES.TASKS || 'TASKS'}
        component={TasksScreen}
      />
      <Tab.Screen
        options={{ title: 'Profile', tabBarIcon: ProfileIcon }}
        name={SCREEN_ROUTES.PROFILE}
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}

export function Routes(): React.JSX.Element {
  const { isAuthenticated } = useUserStore();

  // const hideSplashScreen = useDebouncedCallback(() => {
  //   _hideSplashScreen();
  // }, 250);

  return (
    <NavigationContainer
      linking={LinkingConfiguration}
      // onReady={hideSplashScreen}
      ref={navigationRef}
    >
      <Stack.Navigator
        screenOptions={screenOptions}
        initialRouteName={isAuthenticated ? SCREEN_ROUTES.BOTTOM_TABS : SCREEN_ROUTES.REGISTER}
      >
        <Stack.Screen name={SCREEN_ROUTES.BOTTOM_TABS} component={BottomTabs} />
        {/* <Stack.Screen name={SCREEN_ROUTES.DETAILS} component={DetailScreen} />
            <Stack.Screen name={SCREEN_ROUTES.PRIVACY_POLICY} component={PrivacyPolicy} />
            <Stack.Screen name={SCREEN_ROUTES.NOTIFICATIONS} component={NotificationScreen} />
            <Stack.Screen name={SCREEN_ROUTES.POINT_HISTORY} component={PointsHistoryScreen} /> */}

        <Stack.Screen name={SCREEN_ROUTES.LOGIN} component={LoginScreen} />
        <Stack.Screen
          name={SCREEN_ROUTES.REGISTER}
          component={RegisterScreen}
        />
        <Stack.Screen name={SCREEN_ROUTES.CREATE_TASK} component={CreateTaskScreen} />
        <Stack.Screen name={SCREEN_ROUTES.NOTIFICATIONS} component={NotificationScreen} />
        <Stack.Screen name={SCREEN_ROUTES.PROJECTS} component={ProjectsScreen} />
        <Stack.Screen name={SCREEN_ROUTES.CATEGORIES} component={CategoriesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

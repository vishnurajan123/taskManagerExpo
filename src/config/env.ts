import Constants from 'expo-constants';

const extra = Constants.expoConfig?.extra ?? {};

export const Env = {
  API_BASE_URL: process.env.EXPO_PUBLIC_API_BASE_URL ?? process.env.API_BASE_URL ?? extra.apiBaseUrl ?? 'http://192.168.1.10:4000/api',
  REGISTER: process.env.EXPO_PUBLIC_REGISTER_PATH ?? process.env.REGISTER ?? extra.registerPath ?? '/auth/register',
  LOGIN: process.env.EXPO_PUBLIC_LOGIN_PATH ?? process.env.LOGIN ?? extra.loginPath ?? '/auth/login',
  PROJECT: process.env.EXPO_PUBLIC_PROJECT_PATH ?? process.env.PROJECT ?? extra.projectPath ?? '/projects',
  CATEGORY: process.env.EXPO_PUBLIC_CATEGORY_PATH ?? process.env.CATEGORY ?? extra.categoryPath ?? '/categories',
  TASKS: process.env.EXPO_PUBLIC_TASKS_PATH ?? process.env.TASKS ?? extra.tasksPath ?? '/tasks',
};

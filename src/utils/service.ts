import axios, { InternalAxiosRequestConfig } from 'axios';
import * as Application from 'expo-application';
import Constants from 'expo-constants';
import { Platform } from 'react-native';
import { StorageKey } from '../constants/Storage';
import { Env } from '../config/env';
import { authStorage } from './storage';

export const Service = axios.create({
  baseURL: Env.API_BASE_URL,
  timeout: 60000,
});

Service.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const uniqueId = Platform.OS === 'android'
      ? Application.getAndroidId()
      : await Application.getIosIdForVendorAsync();
    const token = await authStorage.getString(StorageKey.AUTH_ACCESS_TOKEN);

    config.headers.set('Accept', '*/*');
    config.headers.set('device-id', uniqueId ?? Constants.sessionId ?? 'expo-device');
    config.headers.set('app-type', 'mobile');

    // Automatically use multipart/form-data whenever the body is FormData
    if (config.data instanceof FormData) {
      config.headers.set('Content-Type', 'multipart/form-data');
    }

    if (token) {
      config.headers.set('Authorization', `Bearer ${token}`);
    }
    return config;
  },
  (error: any) => Promise.reject(error),
);

import { Service } from "@utils";
import { Env } from "../config/env";

export const AuthService = {
  register: async (payload: {
    name: string;
    email: string;
    password: string;
    image: { uri: string; type?: string; fileName?: string };
  }): Promise<any> => {
    try {
      const formData = new FormData();
      formData.append('name', payload.name);
      formData.append('email', payload.email);
      formData.append('password', payload.password);
      formData.append('image', {
        uri: payload.image.uri,
        type: payload.image.type || 'image/jpeg',
        name: payload.image.fileName || 'profile.jpg',
      } as any);
      const response = await Service.post(Env.REGISTER, formData);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  login: async (payload: { email: string; password: string }): Promise<any> => {
    try {
      const response = await Service.post(Env.LOGIN, payload);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  getMe: async (): Promise<any> => {
    try {
      const response = await Service.get('/auth/me');
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  logout: async (): Promise<any> => {
    try {
      const response = await Service.post('/auth/logout');
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },
};

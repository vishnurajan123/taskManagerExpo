import { Service } from "@utils";
import { Env } from "../config/env";

export const CategoryService = {
  getAllCategories: async (): Promise<any> => {
    try {
      const response = await Service.get(Env.CATEGORY);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  getCategoryById: async (id: string): Promise<any> => {
    try {
      const response = await Service.get(`${Env.CATEGORY}/${id}`);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  createCategory: async (payload: { name: string; description?: string }): Promise<any> => {
    try {
      const response = await Service.post(Env.CATEGORY, payload);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  updateCategory: async (id: string, payload: { name: string; description?: string }): Promise<any> => {
    try {
      const response = await Service.put(`${Env.CATEGORY}/${id}`, payload);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  deleteCategory: async (id: string): Promise<any> => {
    try {
      const response = await Service.delete(`${Env.CATEGORY}/${id}`);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },
};

import { Service } from "@utils";
import { Env } from "../config/env";

export const ProjectService = {
  getAllProjects: async (): Promise<any> => {
    try {
      const response = await Service.get(Env.PROJECT);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  getProjectById: async (id: string): Promise<any> => {
    try {
      const response = await Service.get(`${Env.PROJECT}/${id}`);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  createProject: async (payload: { name: string; description?: string }): Promise<any> => {
    try {
      const response = await Service.post(Env.PROJECT, payload);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  updateProject: async (id: string, payload: { name: string; description?: string }): Promise<any> => {
    try {
      const response = await Service.put(`${Env.PROJECT}/${id}`, payload);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  deleteProject: async (id: string): Promise<any> => {
    try {
      const response = await Service.delete(`${Env.PROJECT}/${id}`);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },
};

import { Service } from "@utils";
import { Env } from "../config/env";

export const TaskService = {
  getAllTasks: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    category?: string;
    project?: string;
    completed?: boolean;
    sort?: string;
  }): Promise<any> => {
    try {
      const response = await Service.get(Env.TASKS, { params });
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  getTaskById: async (id: string): Promise<any> => {
    try {
      const response = await Service.get(`${Env.TASKS}/${id}`);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  createTask: async (payload: {
    title: string;
    description?: string;
    status?: string;
    due_date?: string;
    category?: string | null;
    project?: string | null;
  }): Promise<any> => {
    try {
      const response = await Service.post(Env.TASKS, payload);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  updateTask: async (id: string, payload: {
    title?: string;
    description?: string;
    status?: string;
    due_date?: string;
    category?: string | null;
    project?: string | null;
  }): Promise<any> => {
    try {
      const response = await Service.put(`${Env.TASKS}/${id}`, payload);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  patchTaskCompleted: async (id: string, completed: boolean): Promise<any> => {
    try {
      const response = await Service.patch(`${Env.TASKS}/${id}`, { completed });
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  deleteTask: async (id: string): Promise<any> => {
    try {
      const response = await Service.delete(`${Env.TASKS}/${id}`);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

};

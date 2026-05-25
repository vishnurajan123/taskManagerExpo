import { Service } from "@utils";

export const NotificationService = {
  getNotifications: async (): Promise<any> => {
    try {
      const response = await Service.get("notifications");
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },
};

import { useState, useEffect, useCallback } from 'react';
import { NotificationService } from '../services';

function timeAgo(dateString: string) {
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 0) return 'Just now';
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;

  return date.toLocaleDateString();
}

export function mapApiNotificationToFrontend(apiNotif: any) {
  if (!apiNotif) return null;

  let title = 'Notification';
  if (apiNotif.type === 'task_overdue') title = 'Task Overdue ⚠️';
  else if (apiNotif.type === 'task_created') title = 'New Task Assigned 📋';
  else if (apiNotif.type === 'task_completed') title = 'Task Completed 🎉';

  return {
    id: apiNotif._id || apiNotif.id,
    title: title,
    message: apiNotif.message || '',
    unread: !apiNotif.read,
    time: apiNotif.createdAt ? timeAgo(apiNotif.createdAt) : 'Just now',
  };
}

export function useNotifications() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchNotifications = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await NotificationService.getNotifications();
      let notifsList: any[] = [];
      if (response && response.success && response.data && Array.isArray(response.data.notifications)) {
        notifsList = response.data.notifications;
      } else if (response && Array.isArray(response.data)) {
        notifsList = response.data;
      } else if (Array.isArray(response)) {
        notifsList = response;
      }
      
      const mapped = notifsList.map(mapApiNotificationToFrontend).filter(Boolean);
      setNotifications(mapped);
    } catch (error) {
      console.log('Error fetching notifications:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  return {
    notifications,
    isLoading,
    fetchNotifications,
  };
}

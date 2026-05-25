import { useState, useCallback, useRef } from 'react';
import { Alert, Share } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as Sharing from 'expo-sharing';
import RNShare from 'react-native-share';
import { captureRef } from 'react-native-view-shot';
import { SCREEN_ROUTES } from '@constants';
import { TaskService } from '../services';
import { mapApiTaskToFrontend } from './useTasks';
import { useUserStore } from '@store';
import Toast from 'react-native-toast-message';

const extractTasks = (response: any) => {
  if (!response) return [];
  if (Array.isArray(response)) return response;
  if (response.success && Array.isArray(response.data)) return response.data;
  if (response.data && Array.isArray(response.data.tasks)) return response.data.tasks;
  if (Array.isArray(response.data)) return response.data;
  return [];
};

const getDashboardStats = (tasks: any[]) => {
  const now = new Date();
  const completed = tasks.filter((task) => task.status === 'completed').length;
  const overdue = tasks.filter((task) => {
    if (task.status === 'completed') return false;
    if (task.status === 'overdue') return true;
    if (!task.dueDate) return false;
    return new Date(task.dueDate) < now;
  }).length;
  const total = tasks.length;

  return {
    total,
    completed,
    overdue,
    pending: Math.max(total - completed - overdue, 0),
  };
};

export function useHome() {
  const navigation = useNavigation<any>();
  const shareRef = useRef<any>(null);
  const { user } = useUserStore();

  const [allTasks, setAllTasks] = useState<any[]>([]);
  const [dashboardStats, setDashboardStats] = useState({ total: 0, pending: 0, completed: 0, overdue: 0 });
  const [isLoading, setIsLoading] = useState(false);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await TaskService.getAllTasks({ limit: 100 });
      const parsed = extractTasks(response);
      const mapped = parsed.map(mapApiTaskToFrontend).filter(Boolean);
      setAllTasks(mapped);

      if (response && response.success && response.data && response.data.dashboard?.total) {
        setDashboardStats(response.data.dashboard);
      } else {
        setDashboardStats(getDashboardStats(mapped));
      }
    } catch (error: any) {
      console.log('Error fetching tasks for home:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const totalTasks = dashboardStats.total;
  const completedTasks = dashboardStats.completed;
  const pendingTasks = dashboardStats.pending;
  const overdueTasks = dashboardStats.overdue;
  const recentTasks = allTasks.slice(0, 5);
  const completionRatio = totalTasks ? completedTasks / totalTasks : 0;

  const goToNotifications = () => {
    navigation.navigate(SCREEN_ROUTES.NOTIFICATIONS);
  };

  const goToEditTask = (task: any) => {
    navigation.navigate(SCREEN_ROUTES.CREATE_TASK, { isEdit: true, task });
  };

  const toggleTaskCompletion = async (task: any) => {
    const taskId = task.id || task._id;
    if (!taskId) return;
    const currentCompletedStatus = task.status === 'completed';
    try {
      await TaskService.patchTaskCompleted(taskId, !currentCompletedStatus);
      fetchTasks();
    } catch (error: any) {
      console.log('Error toggling task completion:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error?.message || 'Failed to update task status',
      });
    }
  };

  const handleShare = async () => {
    try {
      const percentage = Math.round(completionRatio * 100) || 0;
      const message = `Here is my dashboard summary:\n\nTotal Tasks: ${totalTasks}\nCompleted: ${completedTasks}\nPending: ${pendingTasks}\nOverdue: ${overdueTasks}\nProgress: ${percentage}%`;

      if (shareRef.current) {
        const imageUri = await captureRef(shareRef.current, {
          format: 'png',
          quality: 1,
          result: 'tmpfile',
        });

        try {
          await RNShare.open({
            title: 'My Task Dashboard',
            message,
            url: imageUri,
            type: 'image/png',
            filename: 'taskmanager-dashboard',
            failOnCancel: false,
          });
          return;
        } catch (shareError) {
          const canShareFile = await Sharing.isAvailableAsync();
          if (canShareFile) {
            await Sharing.shareAsync(imageUri, {
              dialogTitle: 'Share dashboard',
              mimeType: 'image/png',
              UTI: 'public.png',
            });
            return;
          }

          throw shareError;
        }
      }

      await Share.share({
        title: 'My Task Dashboard',
        message,
      });
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error?.message || 'Failed to share dashboard.',
      });
    }
  };

  return {
    totalTasks,
    completedTasks,
    pendingTasks,
    overdueTasks,
    recentTasks,
    completionRatio,
    isLoading,
    fetchTasks,
    goToNotifications,
    goToEditTask,
    toggleTaskCompletion,
    shareRef,
    handleShare,
    user,
  };
}

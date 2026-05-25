import { useState, useEffect, useCallback } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SCREEN_ROUTES } from '@constants';
import { TaskService, ProjectService, CategoryService } from '../services';
import Toast from 'react-native-toast-message';

export function mapApiTaskToFrontend(apiTask: any) {
  if (!apiTask) return null;
  
  let projectVal = null;
  if (apiTask.project) {
    projectVal = typeof apiTask.project === 'object' ? (apiTask.project._id || apiTask.project.id) : apiTask.project;
  }
  
  let categoryVal = null;
  if (apiTask.category) {
    categoryVal = typeof apiTask.category === 'object' ? (apiTask.category._id || apiTask.category.id) : apiTask.category;
  }

  return {
    id: apiTask._id || apiTask.id,
    name: apiTask.title || apiTask.name || '',
    description: apiTask.description || '',
    dueDate: apiTask.due_date || apiTask.dueDate || '',
    dueTime: apiTask.dueTime || '12:00',
    createdAt: apiTask.createdAt || new Date().toISOString(),
    status: apiTask.status || 'pending',
    mode: apiTask.mode || (categoryVal === 'personal' ? 'personal' : 'work'),
    project: projectVal,
    category: categoryVal,
    rawProject: apiTask.project,
    rawCategory: apiTask.category,
  };
}

const extractTasks = (response: any) => {
  if (!response) return [];
  if (Array.isArray(response)) return response;
  if (response.success && Array.isArray(response.data)) return response.data;
  if (response.data && Array.isArray(response.data.tasks)) return response.data.tasks;
  if (Array.isArray(response.data)) return response.data;
  return [];
};

export function useTasks() {
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [isFilterModalVisible, setFilterModalVisible] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string | null>(null);
  const [filterProject, setFilterProject] = useState<string | null>(null);

  const [tasks, setTasks] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  const fetchDropdownData = async () => {
    try {
      const [projectsRes, categoriesRes] = await Promise.all([
        ProjectService.getAllProjects(),
        CategoryService.getAllCategories(),
      ]);

      if (projectsRes && projectsRes.success && Array.isArray(projectsRes.data)) {
        setProjects(projectsRes.data);
      } else if (projectsRes && projectsRes.data && Array.isArray(projectsRes.data.projects)) {
        setProjects(projectsRes.data.projects);
      } else if (Array.isArray(projectsRes)) {
        setProjects(projectsRes);
      }

      if (categoriesRes && categoriesRes.success && Array.isArray(categoriesRes.data)) {
        setCategories(categoriesRes.data);
      } else if (categoriesRes && categoriesRes.data && Array.isArray(categoriesRes.data.categories)) {
        setCategories(categoriesRes.data.categories);
      } else if (Array.isArray(categoriesRes)) {
        setCategories(categoriesRes);
      }
    } catch (error) {
      console.log('Error fetching dropdown data in useTasks:', error);
    }
  };

  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, filterStatus, filterCategory, filterProject]);

  const fetchTasks = useCallback(async (targetPage: number) => {
    setIsLoading(true);
    try {
      const params: any = {
        page: targetPage,
        limit: 10,
        search: debouncedSearch || undefined,
        status: filterStatus || undefined,
        category: filterCategory || undefined,
        project: filterProject || undefined,
      };

      const response = await TaskService.getAllTasks(params);
      const parsedTasks = extractTasks(response);
      const mapped = parsedTasks.map(mapApiTaskToFrontend).filter(Boolean);

      if (targetPage === 1) {
        setTasks(mapped);
      } else {
        setTasks(prev => [...prev, ...mapped]);
      }

      if (response && response.success && response.data && response.data.meta) {
        setHasNextPage(response.data.meta.hasNextPage);
      } else {
        setHasNextPage(false);
      }
    } catch (error: any) {
      console.log('Error fetching tasks:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error?.message || 'Failed to fetch tasks',
      });
    } finally {
      setIsLoading(false);
    }
  }, [debouncedSearch, filterStatus, filterCategory, filterProject]);

  // Fetch dropdown data on mount
  useEffect(() => {
    fetchDropdownData();
  }, []);

  // Fetch tasks when page or filter hooks change
  useEffect(() => {
    fetchTasks(page);
  }, [page, fetchTasks]);

  const handleRefresh = () => {
    if (page === 1) {
      fetchTasks(1);
    } else {
      setPage(1);
    }
  };

  const loadMore = () => {
    if (!isLoading && hasNextPage) {
      setPage(prev => prev + 1);
    }
  };

  const appliedFiltersCount = [filterStatus, filterCategory, filterProject].filter(Boolean).length;

  const toggleTaskCompletion = async (task: any) => {
    const taskId = task.id || task._id;
    if (!taskId) return;
    const currentCompletedStatus = task.status === 'completed';
    try {
      await TaskService.patchTaskCompleted(taskId, !currentCompletedStatus);
      fetchTasks(page);
    } catch (error: any) {
      console.log('Error toggling task completion:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error?.message || 'Failed to update task status',
      });
    }
  };

  const handleDeleteTask = (taskId: string, name: string) => {
    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await TaskService.deleteTask(taskId);
              Toast.show({
                type: 'success',
                text1: 'Success',
                text2: 'Task deleted successfully',
              });
              fetchTasks(page);
            } catch (error: any) {
              console.log('Error deleting task:', error);
              Toast.show({
                type: 'error',
                text1: 'Error',
                text2: error?.message || 'Failed to delete task',
              });
            }
          },
        },
      ]
    );
  };

  const applyFilters = (filters: {
    status: string | null;
    category: string | null;
    project: string | null;
  }) => {
    setFilterStatus(filters.status);
    setFilterCategory(filters.category);
    setFilterProject(filters.project);
    setFilterModalVisible(false);
  };

  const clearFilters = () => {
    setFilterStatus(null);
    setFilterCategory(null);
    setFilterProject(null);
    setFilterModalVisible(false);
  };

  const toggleFilter = (status: string | null) => {
    setFilterStatus(filterStatus === status ? null : status);
    setFilterModalVisible(false);
  };

  const goToCreateTask = () => {
    navigation.navigate(SCREEN_ROUTES.CREATE_TASK, { isEdit: false });
  };

  const goToEditTask = (task: any) => {
    navigation.navigate(SCREEN_ROUTES.CREATE_TASK, { isEdit: true, task });
  };

  return {
    searchQuery,
    setSearchQuery,
    isFilterModalVisible,
    setFilterModalVisible,
    filterStatus,
    filterCategory,
    filterProject,
    filteredTasks: tasks,
    projects,
    categories,
    projectCount: projects.length,
    categoryCount: categories.length,
    isLoading,
    fetchTasks,
    handleRefresh,
    loadMore,
    appliedFiltersCount,
    toggleTaskCompletion,
    handleDeleteTask,
    toggleFilter,
    applyFilters,
    clearFilters,
    goToCreateTask,
    goToEditTask,
  };
}

import { useState, useEffect } from 'react';
import { Alert, Platform } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as Yup from 'yup';
import { ProjectService, CategoryService, TaskService } from '../services';
import Toast from 'react-native-toast-message';

export const CreateTaskSchema = Yup.object().shape({
  taskName: Yup.string().required('Required'),
  description: Yup.string(),
});

export function useCreateTask() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const isEdit: boolean = route.params?.isEdit || false;
  const taskToEdit = route.params?.task || null;

  const [taskName, setTaskName] = useState('');
  const [description, setDescription] = useState('');
  const [mode, setMode] = useState('work');
  const [date, setDate] = useState(new Date());
  const [status, setStatus] = useState('pending');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);

  const [project, setProject] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  const modeOptions = [
    { label: 'Work', value: 'work' },
    { label: 'Personal', value: 'personal' },
  ];

  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const [projectsRes, categoriesRes] = await Promise.all([
          ProjectService.getAllProjects(),
          CategoryService.getAllCategories(),
        ]);

        if (projectsRes && projectsRes.success && projectsRes.data && Array.isArray(projectsRes.data.projects)) {
          setProjects(projectsRes.data.projects);
        } else if (Array.isArray(projectsRes)) {
          setProjects(projectsRes);
        }

        if (categoriesRes && categoriesRes.success && categoriesRes.data && Array.isArray(categoriesRes.data.categories)) {
          setCategories(categoriesRes.data.categories);
        } else if (Array.isArray(categoriesRes)) {
          setCategories(categoriesRes);
        }
      } catch (error) {
        console.error('Failed to fetch dropdown data:', error);
      }
    };
    fetchDropdownData();
  }, []);

  useEffect(() => {
    if (isEdit && taskToEdit) {
      setTaskName(taskToEdit.name || taskToEdit.title || '');
      setDescription(taskToEdit.description || '');
      setMode(taskToEdit.mode || 'work');
      setStatus(taskToEdit.status || 'pending');

      const projId = taskToEdit.project && typeof taskToEdit.project === 'object'
        ? (taskToEdit.project._id || taskToEdit.project.id)
        : (taskToEdit.project || taskToEdit.projectId || null);
      setProject(projId);

      const catId = taskToEdit.category && typeof taskToEdit.category === 'object'
        ? (taskToEdit.category._id || taskToEdit.category.id)
        : (taskToEdit.category || taskToEdit.categoryId || null);
      setCategory(catId);

      const dateVal = taskToEdit.dueDate || taskToEdit.due_date;
      if (dateVal) {
        setDate(new Date(dateVal));
      }

    }
  }, [isEdit, taskToEdit]);

  const onChangeDate = (_event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(Platform.OS === 'ios');
    setDate(currentDate);
  };

  const initialValues = {
    taskName,
    description,
  };

  const handleSave = async (values: typeof initialValues) => {
    try {
      const payload = {
        title: values.taskName.trim(),
        description: values.description?.trim() || '',
        status: status,
        due_date: date.toISOString().split('T')[0],
        category: category || null,
        project: project || null,
      };

      if (isEdit && taskToEdit) {
        const id = taskToEdit.id || taskToEdit._id;
        await TaskService.updateTask(id, payload);
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Task updated successfully!',
        });
      } else {
        await TaskService.createTask(payload);
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Task created successfully!',
        });
      }
      navigation.goBack();
    } catch (error: any) {
      console.error('Failed to save task:', error);
      const errorMsg = error?.response?.data?.message || error?.message || 'Failed to save task';
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: errorMsg,
      });
    }
  };

  const handleDelete = () => {
    if (!taskToEdit) return;
    const id = taskToEdit.id || taskToEdit._id;
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await TaskService.deleteTask(id);
              Toast.show({
                type: 'success',
                text1: 'Success',
                text2: 'Task deleted successfully',
              });
              navigation.goBack();
            } catch (error: any) {
              console.log('Error deleting task:', error);
              const errorMsg = error?.response?.data?.message || error?.message || 'Failed to delete task';
              Toast.show({
                type: 'error',
                text1: 'Error',
                text2: errorMsg,
              });
            }
          },
        },
      ]
    );
  };

  const selectStatus = (value: string) => {
    setStatus(value);
    setShowStatusModal(false);
  };

  const projectOptions = projects.map((p: any) => ({
    label: p.name,
    value: p._id || p.id,
  }));

  const categoryOptions = categories.map((c: any) => ({
    label: c.name,
    value: c._id || c.id,
  }));

  return {
    isEdit,
    initialValues,
    mode,
    setMode,
    date,
    status,
    showDatePicker,
    setShowDatePicker,
    showStatusModal,
    setShowStatusModal,
    modeOptions,
    onChangeDate,
    handleSave,
    handleDelete,
    selectStatus,
    project,
    setProject,
    category,
    setCategory,
    projectOptions,
    categoryOptions,
  };
}

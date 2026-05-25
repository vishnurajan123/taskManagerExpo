import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { ProjectService } from '../services';
import Toast from 'react-native-toast-message';

export interface Project {
  _id?: string;
  id?: string;
  name: string;
  description: string;
  taskCount?: number;
}

export const ProjectSchema = Yup.object().shape({
  name: Yup.string().required('Project name is required'),
  description: Yup.string(),
});

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      const response = await ProjectService.getAllProjects();
      if (response && response.success && Array.isArray(response.data)) {
        setProjects(response.data);
      } else if (Array.isArray(response)) {
        setProjects(response);
      } else if (response && response.data && Array.isArray(response.data.projects)) {
        setProjects(response.data.projects);
      } else {
        setProjects([]);
      }
    } catch (error: any) {
      console.log('Error fetching projects:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error?.message || 'Failed to fetch projects',
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const formik = useFormik({
    initialValues: {
      name: '',
      description: '',
    },
    validationSchema: ProjectSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        if (editingProject) {
          const id = editingProject._id || editingProject.id;
          if (!id) throw new Error('Project ID is missing');
          await ProjectService.updateProject(id, {
            name: values.name.trim(),
            description: values.description.trim(),
          });
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'Project updated successfully',
          });
        } else {
          await ProjectService.createProject({
            name: values.name.trim(),
            description: values.description.trim(),
          });
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'Project created successfully',
          });
        }
        resetForm();
        setModalVisible(false);
        setEditingProject(null);
        fetchProjects();
      } catch (error: any) {
        console.log('Error saving project:', error);
        const errorMsg = error?.response?.data?.message || error?.message || 'Failed to save project';
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: errorMsg,
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  const openModal = (project?: Project) => {
    if (project) {
      setEditingProject(project);
      formik.setValues({
        name: project.name,
        description: project.description || '',
      });
    } else {
      setEditingProject(null);
      formik.resetForm();
    }
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setEditingProject(null);
    formik.resetForm();
  };

  const handleDeleteProject = (project: Project) => {
    const id = project._id || project.id;
    if (!id) return;

    Alert.alert(
      'Delete Project',
      `Are you sure you want to delete "${project.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await ProjectService.deleteProject(id);
              Toast.show({
                type: 'success',
                text1: 'Success',
                text2: 'Project deleted successfully',
              });
              fetchProjects();
            } catch (error: any) {
              console.log('Error deleting project:', error);
              const errorMsg = error?.response?.data?.message || error?.message || 'Failed to delete project';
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

  return {
    projects,
    isLoading,
    modalVisible,
    setModalVisible,
    editingProject,
    formik,
    openModal,
    closeModal,
    handleDeleteProject,
    fetchProjects,
  };
}

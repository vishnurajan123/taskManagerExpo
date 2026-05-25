import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { CategoryService } from '../services';
import Toast from 'react-native-toast-message';

export interface Category {
  _id?: string;
  id?: string;
  name: string;
  description: string;
  taskCount?: number;
}

export const CategorySchema = Yup.object().shape({
  name: Yup.string().required('Category name is required'),
  description: Yup.string(),
});

export function useCategory() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const fetchCategories = async () => {
    setIsLoading(true);
    try {
      const response = await CategoryService.getAllCategories();
      if (response && response.success && Array.isArray(response.data)) {
        setCategories(response.data);
      } else if (Array.isArray(response)) {
        setCategories(response);
      } else if (response && response.data && Array.isArray(response.data.categories)) {
        setCategories(response.data.categories);
      } else {
        setCategories([]);
      }
    } catch (error: any) {
      console.log('Error fetching categories:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error?.message || 'Failed to fetch categories',
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const formik = useFormik({
    initialValues: {
      name: '',
      description: '',
    },
    validationSchema: CategorySchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        if (editingCategory) {
          const id = editingCategory._id || editingCategory.id;
          if (!id) throw new Error('Category ID is missing');
          await CategoryService.updateCategory(id, {
            name: values.name.trim(),
            description: values.description.trim(),
          });
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'Category updated successfully',
          });
        } else {
          await CategoryService.createCategory({
            name: values.name.trim(),
            description: values.description.trim(),
          });
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'Category created successfully',
          });
        }
        resetForm();
        setModalVisible(false);
        setEditingCategory(null);
        fetchCategories();
      } catch (error: any) {
        console.log('Error saving category:', error);
        const errorMsg = error?.response?.data?.message || error?.message || 'Failed to save category';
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

  const openModal = (category?: Category) => {
    if (category) {
      setEditingCategory(category);
      formik.setValues({
        name: category.name,
        description: category.description || '',
      });
    } else {
      setEditingCategory(null);
      formik.resetForm();
    }
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setEditingCategory(null);
    formik.resetForm();
  };

  const handleDeleteCategory = (category: Category) => {
    const id = category._id || category.id;
    if (!id) return;

    Alert.alert(
      'Delete Category',
      `Are you sure you want to delete "${category.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await CategoryService.deleteCategory(id);
              Toast.show({
                type: 'success',
                text1: 'Success',
                text2: 'Category deleted successfully',
              });
              fetchCategories();
            } catch (error: any) {
              console.log('Error deleting category:', error);
              const errorMsg = error?.response?.data?.message || error?.message || 'Failed to delete category';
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
    categories,
    isLoading,
    modalVisible,
    setModalVisible,
    editingCategory,
    formik,
    openModal,
    closeModal,
    handleDeleteCategory,
    fetchCategories,
  };
}

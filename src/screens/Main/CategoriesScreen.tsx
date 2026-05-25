import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { CustomHeader } from '@components';
import Icon from '@expo/vector-icons/FontAwesome';
import { useCategory, Category } from '@hooks';

export function CategoriesScreen() {
  const {
    categories,
    isLoading,
    modalVisible,
    editingCategory,
    formik,
    openModal,
    closeModal,
    handleDeleteCategory,
    fetchCategories,
  } = useCategory();

  const renderCategory = ({ item }: { item: Category }) => (
    <View style={styles.card}>
      <View style={styles.cardIcon}>
        <Icon name="tag" size={18} color="#4a00b0" />
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        {item.description ? (
          <Text style={styles.cardDesc} numberOfLines={1}>{item.description}</Text>
        ) : null}
      </View>

      {/* Actions */}
      <View style={styles.cardActions}>
        <TouchableOpacity style={styles.actionButton} onPress={() => openModal(item)} activeOpacity={0.7}>
          <Icon name="pencil" size={16} color="#4a00b0" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => handleDeleteCategory(item)} activeOpacity={0.7}>
          <Icon name="trash" size={16} color="#f44336" />
        </TouchableOpacity>
      </View>

      {/* <View style={styles.cardBadge}>
        <Text style={styles.cardBadgeText}>{item.taskCount || 0}</Text>
        <Text style={styles.cardBadgeLabel}>tasks</Text>
      </View> */}
    </View>
  );

  return (
    <View style={styles.container}>
      <CustomHeader title="Categories" />

      {isLoading && categories.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4a00b0" />
        </View>
      ) : (
        <FlatList
          data={categories}
          keyExtractor={item => item._id || item.id || ''}
          renderItem={renderCategory}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          onRefresh={fetchCategories}
          refreshing={isLoading}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Icon name="tags" size={48} color="#d0b8ff" />
              <Text style={styles.emptyText}>No categories yet</Text>
              <Text style={styles.emptySubText}>Tap the button below to create one</Text>
            </View>
          }
        />
      )}

      <TouchableOpacity style={styles.addButton} onPress={() => openModal()} activeOpacity={0.85}>
        <Icon name="plus" size={16} color="#fff" />
        <Text style={styles.addButtonText}>Add New Category</Text>
      </TouchableOpacity>

      {/* Create/Edit Category Modal */}
      <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={closeModal}>
        <KeyboardAvoidingView
          style={styles.modalWrapper}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={closeModal}
          />
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>
              {editingCategory ? 'Edit Category' : 'New Category'}
            </Text>

            <Text style={styles.fieldLabel}>Name <Text style={styles.required}>*</Text></Text>
            <TextInput
              style={[
                styles.fieldInput,
                formik.errors.name && formik.touched.name ? styles.fieldInputError : null,
              ]}
              placeholder="e.g. Work"
              placeholderTextColor="#bbb"
              value={formik.values.name}
              onChangeText={formik.handleChange('name')}
              onBlur={formik.handleBlur('name')}
            />
            {formik.errors.name && formik.touched.name ? (
              <Text style={styles.errorText}>{formik.errors.name}</Text>
            ) : null}

            <Text style={[styles.fieldLabel, styles.fieldLabelSpaced]}>Description</Text>
            <TextInput
              style={[styles.fieldInput, styles.fieldInputMulti]}
              placeholder="What does this category cover?"
              placeholderTextColor="#bbb"
              value={formik.values.description}
              onChangeText={formik.handleChange('description')}
              onBlur={formik.handleBlur('description')}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={closeModal}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.createButton, formik.isSubmitting && styles.buttonDisabled]}
                onPress={() => formik.handleSubmit()}
                disabled={formik.isSubmitting}
              >
                <Text style={styles.createButtonText}>
                  {formik.isSubmitting ? 'Saving...' : editingCategory ? 'Save' : 'Create'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  list: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 100 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#4a00b0',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 3,
  },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#f0e8ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  cardBody: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a2e' },
  cardDesc: { fontSize: 13, color: '#888', marginTop: 3 },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
    gap: 12,
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fafafa',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
  },
  cardBadge: { alignItems: 'center', minWidth: 35 },
  cardBadgeText: { fontSize: 18, fontWeight: '700', color: '#4a00b0' },
  cardBadgeLabel: { fontSize: 11, color: '#999' },

  emptyContainer: { alignItems: 'center', paddingTop: 80 },
  emptyText: { fontSize: 18, fontWeight: '600', color: '#4a00b0', marginTop: 16 },
  emptySubText: { fontSize: 14, color: '#aaa', marginTop: 6 },

  addButton: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
    backgroundColor: '#4a00b0',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
    shadowColor: '#4a00b0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  addButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  // Modal
  modalWrapper: { flex: 1, justifyContent: 'flex-end' },
  modalOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.45)' },
  modalSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 36,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#e0e0e0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalTitle: { fontSize: 20, fontWeight: '700', color: '#1a1a2e', marginBottom: 20 },

  fieldLabel: { fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 6 },
  fieldLabelSpaced: { marginTop: 16 },
  required: { color: '#f44336' },
  fieldInput: {
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#333',
    backgroundColor: '#fafafa',
  },
  fieldInputError: { borderColor: '#f44336' },
  fieldInputMulti: { height: 90, paddingTop: 12 },
  errorText: { color: '#f44336', fontSize: 12, marginTop: 4 },

  modalActions: { flexDirection: 'row', gap: 12, marginTop: 24 },
  cancelButton: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#4a00b0',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  cancelButtonText: { color: '#4a00b0', fontSize: 15, fontWeight: '600' },
  createButton: {
    flex: 1,
    backgroundColor: '#4a00b0',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  createButtonText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  buttonDisabled: { opacity: 0.7 },
});

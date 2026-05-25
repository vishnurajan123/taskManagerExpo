import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';
import Icon from '@expo/vector-icons/FontAwesome';

interface FilterOption {
  label: string;
  value: string;
}

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  selectedStatus: string | null;
  selectedCategory: string | null;
  selectedProject: string | null;
  onApplyFilters: (filters: {
    status: string | null;
    category: string | null;
    project: string | null;
  }) => void;
  onClearFilters: () => void;
  categories?: any[];
  projects?: any[];
}

export function FilterModal({
  visible,
  onClose,
  selectedStatus,
  selectedCategory,
  selectedProject,
  onApplyFilters,
  onClearFilters,
  categories: categoriesProp,
  projects: projectsProp,
}: FilterModalProps) {
  const [expandedSection, setExpandedSection] = useState<'status' | 'category' | 'project' | null>('status');
  const [tempStatus, setTempStatus] = useState<string | null>(selectedStatus);
  const [tempCategory, setTempCategory] = useState<string | null>(selectedCategory);
  const [tempProject, setTempProject] = useState<string | null>(selectedProject);

  // Sync state when modal becomes visible
  React.useEffect(() => {
    if (visible) {
      setTempStatus(selectedStatus);
      setTempCategory(selectedCategory);
      setTempProject(selectedProject);
    }
  }, [visible, selectedStatus, selectedCategory, selectedProject]);

  const toggleSection = (section: 'status' | 'category' | 'project') => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleApply = () => {
    onApplyFilters({
      status: tempStatus,
      category: tempCategory,
      project: tempProject,
    });
    onClose();
  };

  const handleClear = () => {
    setTempStatus(null);
    setTempCategory(null);
    setTempProject(null);
    onClearFilters();
    onClose();
  };

  const statuses: FilterOption[] = [
    { label: 'Pending', value: 'pending' },
    { label: 'Completed', value: 'completed' },
    { label: 'Overdue', value: 'overdue' },
  ];

  const categories: FilterOption[] =
    categoriesProp && categoriesProp.length > 0
      ? categoriesProp.map((c: any) => ({ label: c.name, value: c._id || c.id }))
      : [
          { label: 'Work', value: 'work' },
          { label: 'Personal', value: 'personal' },
        ];

  const projects: FilterOption[] =
    projectsProp && projectsProp.length > 0
      ? projectsProp.map((p: any) => ({ label: p.name, value: p._id || p.id }))
      : [
          { label: 'Mobile App', value: 'mobile_app' },
          { label: 'Backend API', value: 'backend_api' },
        ];

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <View style={styles.sheetContainer}>
          <TouchableOpacity
            activeOpacity={1}
            style={styles.sheet}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <View style={styles.header}>
              <Text style={styles.title}>Filter Tasks</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                <Icon name="times" size={18} color="#666" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
              {/* STATUS SECTION */}
              <View style={styles.accordion}>
                <TouchableOpacity
                  style={styles.accordionHeader}
                  onPress={() => toggleSection('status')}
                  activeOpacity={0.7}
                >
                  <View style={styles.accordionHeaderLeft}>
                    <Icon name="check-square-o" size={18} color="#4a00b0" style={styles.sectionIcon} />
                    <Text style={styles.accordionTitle}>Status</Text>
                  </View>
                  <Icon
                    name={expandedSection === 'status' ? 'chevron-up' : 'chevron-down'}
                    size={14}
                    color="#666"
                  />
                </TouchableOpacity>

                {expandedSection === 'status' && (
                  <View style={styles.accordionContent}>
                    {statuses.map((item) => {
                      const isSelected = tempStatus === item.value;
                      return (
                        <TouchableOpacity
                          key={item.value}
                          style={[styles.optionRow, isSelected && styles.optionRowSelected]}
                          onPress={() => setTempStatus(isSelected ? null : item.value)}
                        >
                          <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                            {item.label}
                          </Text>
                          {isSelected && <Icon name="check" size={14} color="#4a00b0" />}
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                )}
              </View>

              {/* CATEGORY SECTION */}
              <View style={styles.accordion}>
                <TouchableOpacity
                  style={styles.accordionHeader}
                  onPress={() => toggleSection('category')}
                  activeOpacity={0.7}
                >
                  <View style={styles.accordionHeaderLeft}>
                    <Icon name="tag" size={18} color="#4a00b0" style={styles.sectionIcon} />
                    <Text style={styles.accordionTitle}>Category</Text>
                  </View>
                  <Icon
                    name={expandedSection === 'category' ? 'chevron-up' : 'chevron-down'}
                    size={14}
                    color="#666"
                  />
                </TouchableOpacity>

                {expandedSection === 'category' && (
                  <View style={styles.accordionContent}>
                    {categories.map((item) => {
                      const isSelected = tempCategory === item.value;
                      return (
                        <TouchableOpacity
                          key={item.value}
                          style={[styles.optionRow, isSelected && styles.optionRowSelected]}
                          onPress={() => setTempCategory(isSelected ? null : item.value)}
                        >
                          <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                            {item.label}
                          </Text>
                          {isSelected && <Icon name="check" size={14} color="#4a00b0" />}
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                )}
              </View>

              {/* PROJECT SECTION */}
              <View style={styles.accordion}>
                <TouchableOpacity
                  style={styles.accordionHeader}
                  onPress={() => toggleSection('project')}
                  activeOpacity={0.7}
                >
                  <View style={styles.accordionHeaderLeft}>
                    <Icon name="folder" size={18} color="#4a00b0" style={styles.sectionIcon} />
                    <Text style={styles.accordionTitle}>Project</Text>
                  </View>
                  <Icon
                    name={expandedSection === 'project' ? 'chevron-up' : 'chevron-down'}
                    size={14}
                    color="#666"
                  />
                </TouchableOpacity>

                {expandedSection === 'project' && (
                  <View style={styles.accordionContent}>
                    {projects.map((item) => {
                      const isSelected = tempProject === item.value;
                      return (
                        <TouchableOpacity
                          key={item.value}
                          style={[styles.optionRow, isSelected && styles.optionRowSelected]}
                          onPress={() => setTempProject(isSelected ? null : item.value)}
                        >
                          <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                            {item.label}
                          </Text>
                          {isSelected && <Icon name="check" size={14} color="#4a00b0" />}
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                )}
              </View>
            </ScrollView>

            {/* Actions */}
            <View style={styles.footer}>
              <TouchableOpacity style={styles.clearBtn} onPress={handleClear}>
                <Text style={styles.clearBtnText}>Clear All</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.applyBtn} onPress={handleApply}>
                <Text style={styles.applyBtnText}>Apply Filters</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    width: '100%',
    maxHeight: '80%',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  closeBtn: {
    padding: 4,
  },
  scrollArea: {
    marginBottom: 20,
    maxHeight: 380,
  },
  accordion: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    backgroundColor: '#fafafa',
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#fff',
  },
  accordionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sectionIcon: {
    width: 20,
    textAlign: 'center',
  },
  accordionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  accordionContent: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f5f5f5',
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#fcfcfc',
  },
  optionRowSelected: {
    backgroundColor: '#f6f0ff',
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  optionText: {
    fontSize: 15,
    color: '#555',
  },
  optionTextSelected: {
    color: '#4a00b0',
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingTop: 10,
  },
  clearBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#4a00b0',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  clearBtnText: {
    color: '#4a00b0',
    fontSize: 15,
    fontWeight: '600',
  },
  applyBtn: {
    flex: 1.5,
    backgroundColor: '#4a00b0',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#4a00b0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  applyBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
});

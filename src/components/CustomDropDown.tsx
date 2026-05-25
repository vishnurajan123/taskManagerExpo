import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';

interface DropDownItem {
  label: string;
  value: any;
}

interface CustomDropDownProps {
  label?: string;
  value: any;
  items: DropDownItem[];
  setValue: (value: any) => void;
  placeholder?: string;
  error?: string;
  touched?: boolean;
  zIndex?: number;
  listMode?: 'MODAL' | 'SCROLLVIEW' | 'FLATLIST';
  open?: boolean;
  setOpen?: (open: boolean) => void;
}

export const CustomDropDown: React.FC<CustomDropDownProps> = ({
  label,
  value,
  items,
  setValue,
  placeholder = 'Select an option',
  error,
  touched,
  zIndex,
  listMode = 'SCROLLVIEW',
  open,
  setOpen,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = typeof open !== 'undefined' ? open : internalOpen;
  const setIsOpen = (val: boolean | ((prevState: boolean) => boolean)) => {
    const nextVal = typeof val === 'function' ? val(isOpen) : val;
    if (typeof setOpen !== 'undefined') {
      setOpen(nextVal);
    } else {
      setInternalOpen(nextVal);
    }
  };

  return (
    <View style={[styles.container, zIndex ? { zIndex } : null]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <DropDownPicker
        open={isOpen}
        value={value}
        items={items}
        setOpen={setIsOpen}
        setValue={(val) => {
          if (typeof val === 'function') {
            setValue(val(value));
          } else {
            setValue(val);
          }
        }}
        setItems={() => {}}
        placeholder={placeholder}
        listMode={listMode}
        dropDownDirection="BOTTOM"
        style={[
          styles.dropDown,
          touched && error ? styles.dropDownError : null,
        ]}
        dropDownContainerStyle={styles.dropDownContainer}
        textStyle={styles.text}
        placeholderStyle={styles.placeholder}
        labelStyle={styles.labelText}
        listItemLabelStyle={styles.listItemLabel}
        selectedItemContainerStyle={styles.selectedItemContainer}
        selectedItemLabelStyle={styles.selectedItemLabel}
        arrowIconStyle={styles.arrowIcon as any}
        tickIconStyle={styles.tickIcon as any}
        showTickIcon={true}
        scrollViewProps={{
          nestedScrollEnabled: true,
        }}
      />
      {touched && error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#673ab7',
    marginBottom: 8,
    fontWeight: '600',
  },
  dropDown: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    backgroundColor: '#FAFAFA',
    minHeight: 50,
    paddingHorizontal: 12,
  },
  dropDownError: {
    borderColor: '#D32F2F',
  },
  dropDownContainer: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    backgroundColor: '#FAFAFA',
    shadowColor: '#4a00b0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  text: {
    fontSize: 16,
    color: '#333',
  },
  placeholder: {
    color: '#A0A0A0',
  },
  labelText: {
    color: '#333',
  },
  listItemLabel: {
    color: '#333',
  },
  selectedItemContainer: {
    backgroundColor: '#f0e8ff',
  },
  selectedItemLabel: {
    color: '#4a00b0',
    fontWeight: '600',
  },
  arrowIcon: {
    tintColor: '#666',
  },
  tickIcon: {
    tintColor: '#4a00b0',
  },
  errorText: {
    color: '#D32F2F',
    fontSize: 12,
    marginTop: 4,
  },
});

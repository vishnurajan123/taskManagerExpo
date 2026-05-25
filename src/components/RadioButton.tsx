import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface RadioButtonProps {
  options: { label: string; value: string }[];
  selectedValue: string;
  onValueChange: (value: string) => void;
  label?: string;
}

export function RadioButton({ options, selectedValue, onValueChange, label }: RadioButtonProps) {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.groupLabel}>{label}</Text>}
      <View style={styles.optionsContainer}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={styles.optionBtn}
            onPress={() => onValueChange(option.value)}
          >
            <View style={styles.outerCircle}>
              {selectedValue === option.value && <View style={styles.innerCircle} />}
            </View>
            <Text style={styles.optionLabel}>{option.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  groupLabel: {
    fontSize: 14,
    color: '#673ab7',
    marginBottom: 8,
    fontWeight: '600',
  },
  optionsContainer: {
    flexDirection: 'row',
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  outerCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#4a00b0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  innerCircle: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#4a00b0',
  },
  optionLabel: {
    fontSize: 16,
    color: '#333',
  },
});

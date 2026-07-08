import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { COLORS } from '../theme.js';

export function FieldLabel({ children }) {
  return <Text style={styles.label}>{children}</Text>;
}

export function TextField({ label, value, onChangeText, placeholder, keyboardType, multiline }) {
  return (
    <View style={styles.field}>
      <FieldLabel>{label}</FieldLabel>
      <TextInput
        style={[styles.input, multiline && styles.textarea]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textMuted}
        keyboardType={keyboardType}
        multiline={multiline}
      />
    </View>
  );
}

export function SelectField({ label, value, onValueChange, options, placeholder }) {
  return (
    <View style={styles.field}>
      <FieldLabel>{label}</FieldLabel>
      <View style={styles.pickerWrap}>
        <Picker selectedValue={value} onValueChange={onValueChange}>
          {placeholder ? <Picker.Item label={placeholder} value="" /> : null}
          {options.map(o => <Picker.Item key={o.value} label={o.label} value={o.value} />)}
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '700', marginBottom: 6, color: COLORS.text },
  input: {
    borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 8, paddingHorizontal: 13, paddingVertical: 12,
    fontSize: 15, backgroundColor: '#fff', color: COLORS.text
  },
  textarea: { minHeight: 80, textAlignVertical: 'top' },
  pickerWrap: { borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 8, backgroundColor: '#fff', overflow: 'hidden' }
});

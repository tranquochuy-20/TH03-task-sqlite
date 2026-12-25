
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function TaskRow({ tasks, onToggle, onEdit, onDelete }) {
  
  if (!tasks) {
    return null;
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onToggle} style={styles.checkboxButton}>
        <Text style={styles.checkbox}>
          {tasks.completed ? '☑' : '☐'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onEdit} style={styles.info}>
        <Text style={[
          styles.title,
          tasks.completed && styles.completed
        ]}>
          {tasks.title}
        </Text>

        <Text style={styles.description}>
          {tasks.description || 'Không có mô tả'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onEdit}>
        <Text style={styles.edit}>Sửa</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onDelete}>
        <Text style={styles.delete}>Xóa</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginVertical: 5,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
  },
  checkboxButton: {
    padding: 8,
  },
  checkbox: {
    fontSize: 24,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  description: {
    color: '#666',
    marginTop: 4,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  edit: {
    color: 'blue',
    marginHorizontal: 8,
  },
  delete: {
    color: 'red',
    marginHorizontal: 8,
  },
});

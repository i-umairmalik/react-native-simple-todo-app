import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Todo } from '../types';
import TodoEdit from './TodoEdit';

interface TodoItem {
  todo: Todo;
  onDeleteTodo: () => void;
  onToggle: () => void;
  onEdit: (newText: string) => void;
}

const TodoItem: React.FC<TodoItem> = ({
  todo,
  onDeleteTodo,
  onToggle,
  onEdit,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  console.log('isEditing', isEditing);

  const handleEditSave = (newText: string) => {
    onEdit(newText);
    setIsEditing(false);
  };

  const handleEditCancel = () => {
    console.log('Cancel Click');
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <TodoEdit
        todo={todo}
        onSave={handleEditSave}
        onCancel={handleEditCancel}
      />
    );
  }
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.todoText} onPress={onToggle}>
        <Text style={[styles.text, todo?.completed && styles.completedText]}>
          {todo.text}
        </Text>
      </TouchableOpacity>
      <View style={styles.btnContainer}>
        {!todo?.completed && (
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => setIsEditing(true)}
          >
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.deleteButton} onPress={onDeleteTodo}>
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#cccccc',
  },
  todoText: {
    flex: 1,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#888888',
  },
  btnContainer: {
    flexDirection: 'row',
  },
  editButton: {
    backgroundColor: '#007aff',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    marginRight: 5,
  },
  editText: {
    color: '#ffffff',
    fontSize: 15,
  },
  deleteButton: {
    backgroundColor: '#ff3b30',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  deleteText: {
    color: '#ffffff',
    fontSize: 15,
  },
});

export default TodoItem;

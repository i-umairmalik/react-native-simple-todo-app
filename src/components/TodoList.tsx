import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Todo } from '../types';
import TodoItem from './TodoItem';
interface TodoList {
  todoList: Todo[];
  onDeleteTodo: (id: string) => void;
  onToggle: (id: string) => void;
  editTodo: (id: string, newText: string) => void;
}
const TodoList: React.FC<TodoList> = ({ todoList, onDeleteTodo, onToggle, editTodo }) => {
  return (
    <ScrollView style={styles.container}>
      {todoList.map(todos => (
        <TodoItem
          todo={todos}
          key={todos.id}
          onDeleteTodo={() => onDeleteTodo(todos?.id)}
          onToggle={() => onToggle(todos?.id)}
          onEdit={(newText) => editTodo(todos?.id, newText)}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default TodoList;

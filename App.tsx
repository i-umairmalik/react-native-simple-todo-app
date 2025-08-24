import React, { useState } from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import TodoApp from './src/components/TodoInput';
import TodoList from './src/components/TodoList';
import { Todo } from './src/types';
const App = () => {
  const [todoList, setTodoList] = useState<Todo[]>([]);
  const addTodo = (text: string) => {
    setTodoList([
      ...todoList,
      {
        id: Date.now().toString(),
        text,
        completed: false,
      },
    ]);
  };

  const deleteTodo = (id: string) => {
    setTodoList(todoList.filter(todo => todo.id !== id));
  };

  const onToggle = (id: string) => {
    setTodoList(
      todoList.map(item =>
        item.id === id
          ? {
              ...item,
              completed: !item.completed,
            }
          : item,
      ),
    );
  };

  const editTodo = (id: String, newText: string) => {
    console.log("id", id);
    console.log("newText", newText);
    setTodoList(todoList.map(item => item.id === id ? 
      {
        ...item,
        text: newText,
      }: item

    ))
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar
          animated={true}
          backgroundColor="#61dafb"
          barStyle={'dark-content'}
          hidden={false}
        />
        <Text style={styles.textStyle}>Todo App</Text>
        <TodoApp onAddTodo={addTodo} />
        <TodoList
          todoList={todoList}
          onDeleteTodo={deleteTodo}
          onToggle={onToggle}
          editTodo={editTodo}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ECF0F1',
    padding: 20,
  },
  buttonsContainer: {
    padding: 10,
  },
  textStyle: {
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: 'bold',
  },
});

export default App;

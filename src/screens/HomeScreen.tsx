import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
} from 'react-native';

import AddTodo from '../components/AddTodo';
import TodoItem from '../components/TodoItem';
import {Todo} from '../types/todo';

const HomeScreen = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = (title: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      title,
      completed: false,
    };

    setTodos(prevTodos => [newTodo, ...prevTodos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id
          ? {...todo, completed: !todo.completed}
          : todo,
      ),
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(prevTodos =>
      prevTodos.filter(todo => todo.id !== id),
    );
  };

  const renderItem = ({item}: {item: Todo}) => {
    return (
      <TodoItem
        item={item}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    );
  };

   return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>ToDo App</Text>

      <AddTodo onAddTodo={addTodo} />

      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No Todos Added</Text>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#999',
  },
});

export default HomeScreen;
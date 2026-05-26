import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
} from 'react-native';

import AddTodo from '../components/AddToDo';
import TodoItem from '../components/TodoItem';
import {Todo} from '../types/ToDo';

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

  // optimized render item
//   const renderItem = useCallback(
//   ({item}: {item: Todo}) => {
//     return (
//       <TodoItem
//         item={item}
//         onToggle={toggleTodo}
//         onDelete={deleteTodo}
//       />
//     );
//   },
//   [toggleTodo, deleteTodo],
// );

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
    marginHorizontal: 16,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#999',
  },
});

export default HomeScreen;

// Scroll View
// How it works
// All components render immediately
// Good for small static content
// Simple to use
// Problem with ScrollView

// If your app has:

// 1000 todos
// 5000 chat messages
// huge API data

// then ALL items render together.

// That means:

// high memory usage
// laggy scrolling
// performance issues
// When to use ScrollView

// ✅ Small forms
// ✅ Settings screen
// ✅ Profile screen
// ✅ Static content


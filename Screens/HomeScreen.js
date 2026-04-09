// screens/HomeScreen.js - Main screen where todos are displayed and managed
// This is the heart of the todo app
import { useEffect, useState } from "react";
import {
    Alert,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import TodoInput from "../components/TodoInputs";
import TodoItem from "../components/TodoItems";
import TodoStats from "../components/TodoStats";
import { loadTodos, saveTodos } from "../utils/Storage";
// HomeScreen component - receives navigation prop for screen switching
export default function HomeScreen({ navigation }) {
  // useState hooks - manage changing data in the component
  // todos: array of todo objects, each with id, text, completed status
  const [todos, setTodos] = useState([]);
  // isLoading: true while we are loading saved data from storage
  const [isLoading, setIsLoading] = useState(true);
  // useEffect runs when the component first loads
  // This loads previously saved todos from phone storage
  useEffect(() => {
    loadSavedTodos();
  }, []); // Empty array [] means this runs only once when screen opens
  // Function to load todos from phone's local storage
  const loadSavedTodos = async () => {
    try {
      const savedTodos = await loadTodos(); // Call storage function
      if (savedTodos && savedTodos.length > 0) {
        setTodos(savedTodos); // Load saved todos if they exist
      }
    } catch (error) {
      console.error("Failed to load todos:", error);
    } finally {
      setIsLoading(false); // Stop showing loading indicator
    }
  };

  // Function to save todos to phone storage whenever todos change
  const saveTodosToStorage = async (newTodos) => {
    try {
      await saveTodos(newTodos);
    } catch (error) {
      console.error("Failed to save todos:", error);
    }
  };
  // Function to add a new todo
  const addTodo = (text) => {
    // Trim removes extra spaces - don't add empty todos
    if (text.trim().length === 0) {
      Alert.alert("Error", "Please enter a todo item");
      return;
    }

    // Create new todo object with unique ID using timestamp
    const newTodo = {
      id: Date.now(), // Current time in milliseconds - guarantees uniqueness
      text: text.trim(),
      completed: false,
      createdAt: new Date().toLocaleString(), // Human-readable date
    };
    // Add new todo to existing todos array
    const updatedTodos = [newTodo, ...todos];
    setTodos(updatedTodos);
    saveTodosToStorage(updatedTodos);
  };

  // Function to toggle todo completion status (check/uncheck)
  const toggleTodo = (id) => {
    // Map creates a new array where we update the matching todo
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo,
    );
    setTodos(updatedTodos);
    saveTodosToStorage(updatedTodos);
  };

  // Function to delete a single todo
  const deleteTodo = (id) => {
    // Filter removes the todo with matching id
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
    saveTodosToStorage(updatedTodos);
  };

  // Function to delete all completed todos at once
  const deleteCompletedTodos = () => {
    // Count how many completed todos exist
    const completedCount = todos.filter((todo) => todo.completed).length;
    if (completedCount === 0) {
      Alert.alert("Info", "No completed todos to delete");
      return;
    }

    // Ask for confirmation before deleting
    Alert.alert(
      "Delete Completed",
      `Delete ${completedCount} completed todo(s)?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          onPress: () => {
            // Keep only todos that are NOT completed
            const updatedTodos = todos.filter((todo) => !todo.completed);
            setTodos(updatedTodos);
            saveTodosToStorage(updatedTodos);
          },
          style: "destructive",
        },
      ],
    );
  };

  // Function to navigate to About screen
  const goToAbout = () => {
    navigation.navigate("About");
  };

  // Show loading message while data is being fetched
  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <Text>Loading your todos...</Text>
      </View>
    );
  }

  // Main render - what appears on screen
  return (
    // KeyboardAvoidingView pushes content up when keyboard appears
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* TodoStats shows total, completed, and pending counts */}
      <TodoStats todos={todos} />

      {/* TodoInput is the text input and add button */}
      <TodoInput onAddTodo={addTodo} />

      {/* FlatList efficiently renders the list of todos */}
      <FlatList
        data={todos} // Array of data to display
        keyExtractor={(item) => item.id.toString()} // Unique key for each item
        renderItem={({ item }) => (
          // TodoItem component for each individual todo
          <TodoItem todo={item} onToggle={toggleTodo} onDelete={deleteTodo} />
        )}
        ListEmptyComponent={
          // Shown when there are no todos
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No todos yet!</Text>
            <Text style={styles.emptySubText}>Add your first todo above</Text>
          </View>
        }
      />

      {/* Delete completed button - only shows if there are completed todos */}
      {todos.some((todo) => todo.completed) && (
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={deleteCompletedTodos}
        >
          <Text style={styles.deleteButtonText}>Delete Completed</Text>
        </TouchableOpacity>
      )}

      {/* About button - navigates to About screen */}
      <TouchableOpacity style={styles.aboutButton} onPress={goToAbout}>
        <Text style={styles.aboutButtonText}>About this App</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

// Styles - define how everything looks
const styles = StyleSheet.create({
  container: {
    flex: 1, // Take up all available space
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 18,
    color: "#999",
  },
  emptySubText: {
    fontSize: 14,
    color: "#bbb",
    marginTop: 8,
  },
  deleteButton: {
    backgroundColor: "#ff4444",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 10,
  },
  deleteButtonText: {
    color: "white",
    fontWeight: "bold",
  },
  aboutButton: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  aboutButtonText: {
    color: "white",
  },
});

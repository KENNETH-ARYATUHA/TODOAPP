// utils/storage.js - Handles saving and loading todos to phone storage
// Uses AsyncStorage to persist data even after app is closed
import AsyncStorage from "@react-native-async-storage/async-storage";
// Key used to identify our data in storage
const STORAGE_KEY = "@todo_app_todos";
// Function to save todos to phone storage
// Parameter: todos - array of todo objects to save
export const saveTodos = async (todos) => {
  try {
    // Convert the JavaScript array to a JSON string for storage
    const jsonValue = JSON.stringify(todos);
    // Save the string to AsyncStorage with our key
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (error) {
    // Log error if saving fails
    console.error("Error saving todos:", error);
    throw error;
  }
};

// Function to load todos from phone storage
// Returns: array of todo objects, or empty array if none exist
export const loadTodos = async () => {
  try {
    // Get the saved data using our key
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    // If data exists, convert JSON string back to array
    // If no data exists, return empty array
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    // Log error if loading fails
    console.error("Error loading todos:", error);
    return [];
  }
};

// Function to clear all todos (optional - useful for testing)
export const clearTodos = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error clearing todos:", error);
    throw error;
  }
};

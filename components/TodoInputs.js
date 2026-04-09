// components/TodoInput.js - Text input and add button for new todos
// Allows user to type and submit new todo items
import { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function TodoInput({ onAddTodo }) {
  // State to store what the user is typing
  const [text, setText] = useState("");
  // Handle the add button press
  const handleAdd = () => {
    onAddTodo(text); // Pass text to parent component
    setText(""); // Clear the input field after adding
  };

  return (
    <View style={styles.container}>
      {/* TextInput - where user types the todo */}
      <TextInput
        style={styles.input}
        placeholder="Enter a new todo..."
        value={text}
        onChangeText={setText} // Update state as user types
        returnKeyType="done" // Change keyboard return key to "Done"
        onSubmitEditing={handleAdd} // Add todo when Done key pressed
      />

      {/* Add button - only shows when there is text to add */}
      {text.length > 0 && (
        <TouchableOpacity style={styles.button} onPress={handleAdd}>
          <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginBottom: 20,
    alignItems: "center",
  },
  input: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  button: {
    backgroundColor: "#4CAF50",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginLeft: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});

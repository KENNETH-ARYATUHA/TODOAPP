// components/TodoItem.js - Represents a single todo item in the list
// Shows todo text, checkbox to mark complete, and delete button
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";

// TodoItem component receives todo data and callback functions as props
export default function TodoItem({ todo, onToggle, onDelete }) {
  // Determine text style based on completion status
  // Completed todos get strikethrough and gray color
  const textStyle = todo.completed ? styles.completedText : styles.todoText;

  return (
    <View style={styles.container}>
      {/* TouchableOpacity makes the checkbox area tappable */}
      <TouchableOpacity
        style={styles.checkbox}
        onPress={() => onToggle(todo.id)} // Call onToggle with todo ID
      >
        {/* Show check icon if completed, empty circle if not */}
        <Icon
          name={todo.completed ? "check-circle" : "radio-button-unchecked"}
          size={24}
          color={todo.completed ? "#4CAF50" : "#999"}
        />
      </TouchableOpacity>
      {/* Todo text - press to toggle completion as well */}
      <TouchableOpacity
        style={styles.textContainer}
        onPress={() => onToggle(todo.id)}
      >
        <Text style={textStyle}>{todo.text}</Text>
        {/* Show creation date in small gray text */}
        <Text style={styles.dateText}>{todo.createdAt}</Text>
      </TouchableOpacity>

      {/* Delete button - red trash can icon */}
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(todo.id)}
      >
        <Icon name="delete" size={24} color="#ff4444" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row", // Arrange items horizontally
    alignItems: "center", // Center vertically
    backgroundColor: "white",
    padding: 15,
    marginVertical: 5,
    borderRadius: 10,
    elevation: 2, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  checkbox: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1, // Take up remaining space
  },
  todoText: {
    fontSize: 16,
    color: "#333",
  },
  completedText: {
    fontSize: 16,
    color: "#999",
    textDecorationLine: "line-through", // Strikethrough for completed todos
  },
  dateText: {
    fontSize: 10,
    color: "#bbb",
    marginTop: 2,
  },
  deleteButton: {
    padding: 5,
  },
});

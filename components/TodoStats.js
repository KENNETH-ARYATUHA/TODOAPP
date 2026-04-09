// components/TodoStats.js - Shows statistics about todos
// Displays total count, completed count, and pending count

import { StyleSheet, Text, View } from "react-native";

export default function TodoStats({ todos }) {
  // Calculate statistics from the todos array
  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo) => todo.completed).length;
  const pendingTodos = totalTodos - completedTodos;

  return (
    <View style={styles.container}>
      {/* Total todos card */}
      <View style={styles.statCard}>
        <Text style={styles.statNumber}>{totalTodos}</Text>
        <Text style={styles.statLabel}>Total</Text>
      </View>

      {/* Completed todos card */}
      <View style={[styles.statCard, styles.completedCard]}>
        <Text style={styles.statNumber}>{completedTodos}</Text>
        <Text style={styles.statLabel}>Completed</Text>
      </View>

      {/* Pending todos card */}
      <View style={[styles.statCard, styles.pendingCard]}>
        <Text style={styles.statNumber}>{pendingTodos}</Text>
        <Text style={styles.statLabel}>Pending</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 4,
    elevation: 2,
  },
  completedCard: {
    backgroundColor: "#e8f5e9", // Light green background
  },
  pendingCard: {
    backgroundColor: "#fff3e0", // Light orange background
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
});

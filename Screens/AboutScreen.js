// Simple screen showing app details
import { ScrollView, StyleSheet, Text, View } from "react-native";
export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📱 My Todo App</Text>
      <Text style={styles.version}>Version 1.0.0</Text>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Features</Text>
        <Text style={styles.bullet}>✓ Add new todos</Text>
        <Text style={styles.bullet}>✓ Mark todos as complete/incomplete</Text>
        <Text style={styles.bullet}>✓ Delete individual todos</Text>
        <Text style={styles.bullet}>✓ Delete all completed todos at once</Text>
        <Text style={styles.bullet}>✓ Data persists after closing app</Text>
        <Text style={styles.bullet}>
          ✓ View statistics (total, completed, pending)
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Technologies Used</Text>
        <Text style={styles.bullet}>• React Native</Text>
        <Text style={styles.bullet}>• Expo</Text>
        <Text style={styles.bullet}>• React Navigation</Text>
        <Text style={styles.bullet}>• AsyncStorage for data persistence</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Developer Notes</Text>
        <Text style={styles.text}>
          This app was built as a learning project to demonstrate React Native
          concepts including hooks (useState, useEffect), navigation, local
          storage, and component composition.
        </Text>
      </View>

      <Text style={styles.footer}>© 2024 My Todo App</Text>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#4CAF50",
    marginBottom: 5,
  },
  version: {
    fontSize: 14,
    textAlign: "center",
    color: "#666",
    marginBottom: 20,
  },
  section: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 2, // Shadow on Android
    shadowColor: "#000", // Shadow on iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  bullet: {
    fontSize: 14,
    color: "#555",
    marginBottom: 5,
    marginLeft: 10,
  },
  text: {
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
  },
  footer: {
    textAlign: "center",
    color: "#999",
    marginTop: 20,
    marginBottom: 30,
  },
});

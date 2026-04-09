import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AboutScreen from "./Screens/AboutScreen";
import HomeScreen from "./Screens/HomeScreen";
// Create a stack navigator - this allows us to move between screens
const Stack = createNativeStackNavigator();
// Main App component - this is what runs when the app starts
export default function App() {
  return (
    // NavigationContainer must wrap all navigation components
    // It manages the navigation state and links screens together
    <NavigationContainer>
      {/* Stack.Navigator defines how screens transition (slide, fade, etc.) */}
      <Stack.Navigator initialRouteName="Home">
        {/* Each Stack.Screen represents a page in the app */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "My Todo App" }} // Title shown in header bar
        />
        <Stack.Screen
          name="About"
          component={AboutScreen}
          options={{ title: "About This App" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

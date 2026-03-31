import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import AboutScreen from "../screens/AboutScreen";
import DetailsScreen from "../screens/DetailsScreen";

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator screenOptions={{}}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ 
            // 
            headerShown:false
         }}
      />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        initialParams={{ id: 42 }} // to take default values // Home Work tha
      />
    </Stack.Navigator>
  );
}

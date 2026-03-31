import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./screen/HomeScreen";

const stack= createNativeStackNavigator();

const AppNavigator= ()=>{
    return (
        <Stack.Navigator>
            <StackActions.Screen name="Home" componet={HomeScreen
        </Stack.Navigator>
    )
}

export default AppNavigator; 
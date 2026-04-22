

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import AddTaskScreen from './src/screens/AddTaskScreen';
import TaskDetailScreen from './src/screens/TaskDatailScreen';
import { RootStackParamList } from './src/types';

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Tarefas" component={HomeScreen} />
        <Stack.Screen name="Adicionar" component={AddTaskScreen} />
        <Stack.Screen name="Detalhes" component={TaskDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
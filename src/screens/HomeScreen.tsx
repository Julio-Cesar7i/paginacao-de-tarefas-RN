
import React, { useState } from 'react';
import { View, Button, FlatList } from 'react-native';
import TaskItem from '../components/TaskItem';
import { StackNavigationProp } from '@react-navigation/stack';
import { Task, RootStackParamList } from '../types';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Tarefas'>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [tasks, setTasks] = useState<Task[]>([
    // Tarefa de exemplo (opcional)
  ]);

  return (
    <View style={{ flex: 1 }}>
      <Button title="Adicionar tarefa" onPress={() => navigation.navigate('Adicionar', { setTasks, tasks })} />
      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={() => {
              setTasks(tasks => tasks.map(t => t.id === item.id ? { ...t, completed: !t.completed } : t));
            }}
            onDelete={() => {
              setTasks(tasks => tasks.filter(t => t.id !== item.id));
            }}
            onPress={() => navigation.navigate('Detalhes', { task: item })}
          />
        )}
      />
    </View>
  );
};

export default HomeScreen;
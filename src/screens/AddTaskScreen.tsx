

import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Task, RootStackParamList } from '../types';

type AddTaskScreenProps = StackScreenProps<RootStackParamList, 'Adicionar'>;

const AddTaskScreen: React.FC<AddTaskScreenProps> = ({ navigation, route }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const { setTasks, tasks } = route.params;

  function handleAdd() {
    const newTask = {
      id: String(Date.now()),
      title,
      description,
      completed: false
    };
    setTasks([...tasks, newTask]); // Adiciona nova tarefa
    navigation.goBack();
  }

  return (
    <View>
      <TextInput placeholder="Título" value={title} onChangeText={setTitle} />
      <TextInput placeholder="Descrição" value={description} onChangeText={setDescription} />
      <Button title="Salvar" onPress={handleAdd} />
    </View>
  );
};

export default AddTaskScreen;


import React from 'react';
import { View, Text, Button, TouchableOpacity, StyleSheet } from 'react-native';
import { Task } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
  onPress: () => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.item}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, task.completed && styles.completed]}>
          {task.title}
        </Text>
        <Text>{task.description}</Text>
      </View>
      <Button title={task.completed ? "Desfazer" : "Concluir"} onPress={onToggle} />
      <Button title="Remover" onPress={onDelete} color='red' />
    </TouchableOpacity>
  );
};

export default TaskItem;

const styles = StyleSheet.create({
  item: { flexDirection: 'row', alignItems: 'center', padding: 10 },
  title: { fontWeight: 'bold', fontSize: 16 },
  completed: { textDecorationLine: 'line-through', color: 'gray' }
});
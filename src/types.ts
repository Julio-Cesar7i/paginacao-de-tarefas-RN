// Shared types for navigation and tasks
export type Task = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
};

export type RootStackParamList = {
  Tarefas: undefined;
  Adicionar: {
    setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
    tasks: Task[];
  };
  Detalhes: {
    task: Task;
  };
};

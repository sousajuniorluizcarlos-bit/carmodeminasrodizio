
import React from 'react';
import { Task, User } from '../types';
import TaskItem from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  selectedDate: Date;
  currentUser: User;
  users: User[];
  onEdit: (task: Task) => void;
  onDelete: (taskId: number) => void;
  onEditReminder: (task: Task) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, selectedDate, currentUser, users, onEdit, onDelete, onEditReminder }) => {

  return (
    <div className="space-y-4">
      {tasks.length > 0 ? (
        tasks.map(task => (
          <TaskItem 
            key={task.id} 
            task={task} 
            currentUser={currentUser}
            onEdit={onEdit}
            onDelete={onDelete}
            onEditReminder={onEditReminder}
            users={users}
          />
        ))
      ) : (
        <div className="text-center text-gray-500 pt-8">
          <p>Nenhuma tarefa para este dia.</p>
        </div>
      )}
    </div>
  );
};

export default TaskList;

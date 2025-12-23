
import React from 'react';
import { Task, User, UserRole } from '../types';
import Icon from './Icon';

interface TaskItemProps {
  task: Task;
  currentUser: User;
  users: User[];
  onEdit: (task: Task) => void;
  onDelete: (taskId: number) => void;
  onEditReminder: (task: Task) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, currentUser, users, onEdit, onDelete, onEditReminder }) => {
  const assignedUser = users.find(u => u.id === task.userId);
  const isAdmin = currentUser.role === UserRole.Admin;
  const isCurrentUserTask = currentUser.id === task.userId;

  const cardClasses = `
    bg-white p-4 rounded-lg shadow-md border border-gray-200 relative
    ${isCurrentUserTask ? 'border-l-4 border-green-500' : ''}
  `;

  return (
    <div className={cardClasses}>
       <div className="absolute top-2 right-2 flex space-x-1">
          {isAdmin ? (
            <>
              <button onClick={() => onEdit(task)} className="p-1 text-gray-500 hover:text-blue-600" title="Editar Tarefa">
                 <Icon name="edit" className="w-5 h-5" />
              </button>
              <button onClick={() => onDelete(task.id)} className="p-1 text-red-500 hover:text-red-700" title="Excluir Tarefa">
                 <Icon name="delete" className="w-5 h-5" />
              </button>
            </>
          ) : isCurrentUserTask ? (
             <button onClick={() => onEditReminder(task)} className="p-1 text-gray-500 hover:text-yellow-600" title="Editar Lembrete">
                 <Icon name="bell" className="w-5 h-5" />
              </button>
          ) : null}
        </div>
      <div className="flex flex-col space-y-3">
        {assignedUser && (
          <div className="flex items-center">
            <img src={assignedUser.avatarUrl} alt={assignedUser.username} className="w-8 h-8 rounded-full mr-3" />
            <span className="font-semibold text-gray-800">{assignedUser.username}</span>
          </div>
        )}
        <div className="flex items-center text-gray-700">
          <Icon name="music" className="w-5 h-5 mr-3 text-gray-500" />
          <span>{task.name}</span>
        </div>
        <div className="flex items-center text-gray-700">
          <Icon name="time" className="w-5 h-5 mr-3 text-gray-500" />
          <span>{task.time}</span>
          {task.reminder && (
            <div className="ml-2 text-yellow-600" title={`Lembrete às ${task.reminder}`}>
                <Icon name="bell" className="w-4 h-4" />
            </div>
          )}
        </div>
        <div className="flex items-center">
          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded-full">
            {task.category}
          </span>
        </div>
        {task.observations && (
            <p className="text-sm text-gray-600 pt-2 border-t mt-2">{task.observations}</p>
        )}
      </div>
    </div>
  );
};

export default TaskItem;

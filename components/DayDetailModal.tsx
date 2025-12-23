
import React from 'react';
import { Task, User } from '../types';
import TaskList from './TaskList';

interface DayDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  tasks: Task[];
  selectedDate: Date;
  currentUser: User;
  users: User[];
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: number) => void;
  onEditReminder: (task: Task) => void;
}

const DayDetailModal: React.FC<DayDetailModalProps> = ({ 
    isOpen, onClose, tasks, selectedDate, currentUser, users, onEditTask, onDeleteTask, onEditReminder
}) => {
  if (!isOpen) return null;

  const formattedDate = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(selectedDate);
  const capitalizedDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

  return (
    <>
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
      ></div>
      <div 
        className={`fixed bottom-0 left-0 right-0 z-50 bg-gray-50 rounded-t-2xl shadow-2xl p-4 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-y-0' : 'translate-y-full'}`}
        style={{ maxHeight: '60vh' }}
      >
        <div className="flex justify-between items-center mb-4 pb-2 border-b">
          <h2 className="text-lg font-bold text-gray-800">{capitalizedDate}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-2xl font-bold">&times;</button>
        </div>
        <div className="overflow-y-auto h-full pb-16">
            <TaskList
                tasks={tasks}
                selectedDate={selectedDate}
                currentUser={currentUser}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
                onEditReminder={onEditReminder}
                users={users}
            />
        </div>
      </div>
    </>
  );
};

export default DayDetailModal;

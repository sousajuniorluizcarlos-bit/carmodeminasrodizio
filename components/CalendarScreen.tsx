
import React from 'react';
import { User, Task } from '../types';
import Header from './Header';
import Calendar from './Calendar';

interface CalendarScreenProps {
  currentUser: User;
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  onDateSelect: (date: Date) => void;
  tasks: Task[];
  users: User[];
  onLogout: () => void;
  onOpenNewTaskModal: () => void;
  onOpenUserModal: () => void;
}

const CalendarScreen: React.FC<CalendarScreenProps> = ({
  currentUser,
  selectedDate,
  setSelectedDate,
  onDateSelect,
  tasks,
  users,
  onLogout,
  onOpenNewTaskModal,
  onOpenUserModal,
}) => {
  return (
    <div className="flex flex-col h-full bg-gray-50">
      <Header 
        currentDate={selectedDate}
        setCurrentDate={setSelectedDate}
        onLogout={onLogout}
        onOpenUserModal={onOpenUserModal}
        currentUser={currentUser}
      />
      <div className="p-2 flex-1 flex flex-col">
        <Calendar 
          currentDate={selectedDate}
          selectedDate={selectedDate}
          onDateSelect={onDateSelect}
          tasks={tasks}
          users={users}
        />
      </div>
       {currentUser.role === 'Admin' && (
        <div className="p-4 bg-white border-t border-gray-200">
          <button
            onClick={onOpenNewTaskModal}
            className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Adicionar Tarefa
          </button>
        </div>
      )}
    </div>
  );
};

export default CalendarScreen;


import React from 'react';
import { User, UserRole } from '../types';
import Icon from './Icon';

interface HeaderProps {
  currentDate: Date;
  setCurrentDate: (date: Date) => void;
  onLogout: () => void;
  onOpenUserModal: () => void;
  currentUser: User;
}

const Header: React.FC<HeaderProps> = ({ currentDate, setCurrentDate, onLogout, onOpenUserModal, currentUser }) => {
  const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

  const changeMonth = (offset: number) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + offset);
    setCurrentDate(newDate);
  };

  return (
    <header className="p-4 bg-white shadow-sm">
      <div className="flex items-center justify-between">
        <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-gray-100">
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        </button>
        <h1 className="text-lg font-bold text-gray-800">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h1>
        <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-gray-100">
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        </button>
      </div>
      <div className="absolute top-4 right-4 flex items-center space-x-2">
         {currentUser.role === UserRole.Admin && (
          <button onClick={onOpenUserModal} title="Gerenciar Usuários" className="p-2 rounded-full hover:bg-gray-100 text-gray-600">
            <Icon name="user" className="w-5 h-5" />
          </button>
         )}
        <button onClick={onLogout} title="Sair" className="p-2 rounded-full hover:bg-gray-100 text-gray-600">
          <Icon name="logout" className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

export default Header;

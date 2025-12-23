
import React from 'react';
import { Task, User } from '../types';

interface CalendarProps {
  currentDate: Date;
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  tasks: Task[];
  users: User[];
}

const Calendar: React.FC<CalendarProps> = ({ 
    currentDate, selectedDate, onDateSelect, tasks, users
}) => {
  const weekdays = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const renderDays = () => {
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`}></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isSelected = selectedDate.toDateString() === date.toDateString();
      const isToday = new Date().toDateString() === date.toDateString();

      const tasksForDay = tasks.filter(task => {
        const taskDate = new Date(task.date + 'T00:00:00');
        return taskDate.getFullYear() === year && taskDate.getMonth() === month && taskDate.getDate() === day;
      });

      const displayItems = tasksForDay.map(task => {
        if (task.name === 'Ensaio') {
          const calendarMonth = currentDate.getMonth() + 1; // getMonth() is 0-indexed
          return calendarMonth % 2 !== 0 ? ['ensaio', 'Central'] : ['ensaio', 'santo antonio'];
        }
        const user = users.find(u => u.id === task.userId);
        return user ? user.username : null;
      });
      
      const uniqueDisplayItems = [...new Set(displayItems.filter(Boolean).map(i => JSON.stringify(i)))].map(s => JSON.parse(s as string));

      const dayCellClasses = `
        p-1 flex flex-col items-center justify-start cursor-pointer h-16
        ${isSelected ? 'bg-blue-100 rounded-lg' : ''}
        ${!isSelected ? 'hover:bg-gray-100 rounded-lg' : ''}
      `;
      
      const dayNumberClasses = `
        text-xs font-semibold
        ${isToday ? 'bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center' : 'text-gray-700'}
      `;

      days.push(
        <div key={day} className={dayCellClasses} onClick={() => onDateSelect(date)}>
          <span className={dayNumberClasses}>{day}</span>
          <div className="mt-1 text-center overflow-hidden">
            {uniqueDisplayItems.map((item: string | string[], index: number) => {
              if (Array.isArray(item)) {
                return (
                  <div key={item.join('-') + index} className="text-xs text-gray-600 leading-tight">
                    <div>{item[0]}</div>
                    <div>{item[1]}</div>
                  </div>
                );
              }
              return <div key={(item as string) + index} className="text-xs text-gray-600 truncate">{item}</div>
            })}
          </div>
        </div>
      );
    }
    return days;
  };

  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-7 text-center text-xs text-gray-500 font-medium mb-1">
        {weekdays.map(day => <div key={day}>{day}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {renderDays()}
      </div>
    </div>
  );
};

export default Calendar;

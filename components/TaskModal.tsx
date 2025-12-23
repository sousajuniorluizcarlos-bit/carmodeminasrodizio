
import React, { useState, useEffect, useMemo } from 'react';
import { Task, User, UserRole } from '../types';
import { CONGREGATION_OPTIONS, HOLIDAYS_2026_MON_FRI } from '../constants';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Omit<Task, 'id'>) => void;
  task: Task | null;
  users: User[];
  selectedDate: Date;
}

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, onSave, task, users, selectedDate }) => {
  const [name, setName] = useState('');
  const [userId, setUserId] = useState<number>(0);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [congregation, setCongregation] = useState('');
  const [observations, setObservations] = useState('');
  const [enableReminder, setEnableReminder] = useState(false);
  const [reminderTime, setReminderTime] = useState('09:00');

  const assignableUsers = useMemo(() =>
    users
      .filter(u => u.role === UserRole.User)
      .sort((a, b) => a.username.localeCompare(b.username)),
    [users]
  );

  const filteredTaskNames = useMemo(() => {
    const dayOfWeek = selectedDate.getDay(); // 0 = Sunday, 6 = Saturday
    let taskNames: string[] = [];

    switch (dayOfWeek) {
        case 0: // Sunday
            taskNames = ['Culto Oficial', 'Reunião de Jovens e Menores', 'Culto Para Jovens'];
            break;
        case 4: // Thursday
            taskNames = ['Reunião de Evangelização'];
            break;
        case 5: // Friday
            taskNames = ['Culto Oficial', 'Ensaio'];
            break;
        case 1: // Mon
        case 2: // Tue
        case 3: // Wed
        case 6: // Sat
            taskNames = ['Culto Oficial'];
            break;
        default:
            taskNames = [];
    }
    
    // Check for "Culto Extra" condition
    const yyyy = selectedDate.getFullYear();
    const mm = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const dd = String(selectedDate.getDate()).padStart(2, '0');
    const formattedDate = `${yyyy}-${mm}-${dd}`;

    if (HOLIDAYS_2026_MON_FRI.includes(formattedDate)) {
        taskNames.push('Culto Extra');
    }

    return taskNames;

  }, [selectedDate]);

  const filteredUsers = useMemo(() => {
    switch (name) {
      case 'Ensaio':
        return [];
      case 'Culto Extra':
      case 'Culto Oficial':
        return assignableUsers.filter(u => !['Vitória', 'Lubia'].includes(u.username));
      case 'Reunião de Jovens e Menores':
        if (congregation === 'Santo Antonio') {
          return assignableUsers.filter(u => ['Vitória', 'Lubia'].includes(u.username));
        }
        return assignableUsers;
      case 'Culto Para Jovens':
        return assignableUsers.filter(u => ['Evellyn', 'Vitória', 'Lubia'].includes(u.username));
      default:
        return assignableUsers;
    }
  }, [name, assignableUsers, congregation]);

  const filteredCongregations = useMemo(() => {
    if (name === 'Ensaio') {
        return ['Central', 'Santo Antonio'];
    }
    if (name === 'Culto Extra') {
        return ['Central'];
    }

    const dayOfWeek = selectedDate.getDay(); // 0 for Sunday, 1 for Monday, etc.

    switch (dayOfWeek) {
      case 0: // Sunday
        if (name === 'Reunião de Jovens e Menores') {
          return ['Central', 'Santo Antonio'];
        }
        if (name === 'Culto Oficial' || name === 'Culto Para Jovens') {
          return ['Central'];
        }
        return CONGREGATION_OPTIONS; 
      
      case 2: // Tuesday
        return ['Santo Antonio'];

      case 3: // Wednesday
        return ['Central'];

      case 4: // Thursday
        return ['Nha Chica'];

      case 6: // Saturday
        return ['Santo Antonio'];

      default: // Mon, Fri
        return CONGREGATION_OPTIONS;
    }
  }, [name, selectedDate]);


  const filteredTimes = useMemo(() => {
    if (name === 'Culto Extra') {
        return ['19:30'];
    }

    const dayOfWeek = selectedDate.getDay();
    if (dayOfWeek === 0) { // Sunday
      switch (name) {
        case 'Reunião de Jovens e Menores':
          return ['10:00'];
        case 'Culto Para Jovens':
        case 'Culto Oficial':
          return ['18:30'];
        default:
          return []; // Should be empty if no task name is selected yet
      }
    }
    // Monday to Saturday (includes Friday for Ensaio)
    return ['19:30'];
  }, [name, selectedDate]);


  useEffect(() => {
    if (isOpen) {
        const yyyy = selectedDate.getFullYear();
        const mm = String(selectedDate.getMonth() + 1).padStart(2, '0');
        const dd = String(selectedDate.getDate()).padStart(2, '0');
        const formattedDate = `${yyyy}-${mm}-${dd}`;
        
        if (task) {
          setName(task.name);
          setUserId(task.userId);
          setDate(task.date);
          setTime(task.time);
          const existingCongregation = CONGREGATION_OPTIONS.find(opt => task.category.includes(opt));
          setCongregation(existingCongregation || '');
          setObservations(task.observations || '');
          setEnableReminder(!!task.reminder);
          setReminderTime(task.reminder || '09:00');
        } else {
          // For new tasks, set minimal state. The reactive effects below will handle the cascading logic.
          setDate(formattedDate);
          setName(filteredTaskNames[0] || ''); 
          setUserId(0); 
          setTime(''); // Will be set by effect
          setCongregation(''); // Will be set by effect
          setObservations('');
          setEnableReminder(false);
          setReminderTime('09:00');
        }
    }
  }, [task, selectedDate, isOpen]);

  // Reactive effects to ensure consistency
  useEffect(() => {
    if (isOpen) {
        if (!filteredTaskNames.includes(name)) {
            setName(filteredTaskNames[0] || '');
        }
    }
  }, [filteredTaskNames, isOpen, name]);
  
  useEffect(() => {
    if (isOpen) {
        if (!filteredTimes.includes(time)) {
            setTime(filteredTimes[0] || '');
        }
    }
  }, [filteredTimes, isOpen, time]);

  useEffect(() => {
    if (isOpen) {
      const isSelectedUserValid = filteredUsers.some(u => u.id === userId);
      if (!isSelectedUserValid && filteredUsers.length > 0) {
        setUserId(filteredUsers[0].id);
      } else if (filteredUsers.length === 0) {
        setUserId(0);
      }
    }
  }, [filteredUsers, isOpen, userId]);
  
  useEffect(() => {
    if (isOpen) {
        if (!filteredCongregations.includes(congregation)) {
            setCongregation(filteredCongregations[0] || '');
        }
    }
  }, [filteredCongregations, isOpen, congregation]);


  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || (name !== 'Ensaio' && !userId) || !date || !time || !congregation) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }
    onSave({ 
        name, 
        userId: Number(userId), 
        date, 
        time, 
        category: `Comum - ${congregation}`, 
        observations,
        reminder: enableReminder ? reminderTime : undefined 
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md m-4 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">{task ? 'Editar Tarefa' : 'Nova Tarefa'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Data</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"/>
          </div>
           <div>
            <label className="block text-sm font-medium text-gray-700">Nome da Tarefa</label>
            <select value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
              {filteredTaskNames.length > 0 ? (
                filteredTaskNames.map(option => <option key={option} value={option}>{option}</option>)
              ) : (
                <option>Nenhuma tarefa disponível</option>
              )}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Comum Congregação</label>
            <select value={congregation} onChange={e => setCongregation(e.target.value)} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" disabled={filteredCongregations.length === 0}>
                {filteredCongregations.length > 0 ? (
                    filteredCongregations.map(option => <option key={option} value={option}>{option}</option>)
                ) : (
                    <option>Nenhuma congregação disponível</option>
                )}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Usuário Responsável</label>
            <select value={userId} onChange={e => setUserId(Number(e.target.value))} required={name !== 'Ensaio'} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" disabled={filteredUsers.length === 0}>
              {filteredUsers.length > 0 ? (
                filteredUsers.map(u => <option key={u.id} value={u.id}>{u.username}</option>)
              ) : (
                <option>Nenhum usuário disponível</option>
              )}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Horário</label>
             <select value={time} onChange={e => setTime(e.target.value)} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" disabled={filteredTimes.length === 0}>
                {filteredTimes.length > 0 ? (
                    filteredTimes.map(t => <option key={t} value={t}>{t}</option>)
                ) : (
                    <option>Nenhum horário disponível</option>
                )}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Observações (Opcional)</label>
            <textarea value={observations} onChange={e => setObservations(e.target.value)} rows={3} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
          </div>
           <div className="border-t pt-4">
                <div className="flex items-center">
                    <input id="enableReminder" type="checkbox" checked={enableReminder} onChange={e => setEnableReminder(e.target.checked)} className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                    <label htmlFor="enableReminder" className="ml-2 block text-sm font-medium text-gray-700">Ativar lembrete?</label>
                </div>
                {enableReminder && (
                    <div className="mt-2">
                        <label className="block text-sm font-medium text-gray-700">Horário do lembrete</label>
                        <input type="time" value={reminderTime} onChange={e => setReminderTime(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                    </div>
                )}
           </div>
          <div className="flex justify-end space-x-2 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Salvar</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;

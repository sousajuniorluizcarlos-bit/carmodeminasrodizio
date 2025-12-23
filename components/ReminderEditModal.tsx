
import React, { useState, useEffect } from 'react';
import { Task } from '../types';

interface ReminderEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (reminderTime: string | undefined) => void;
  task: Task | null;
}

const ReminderEditModal: React.FC<ReminderEditModalProps> = ({ isOpen, onClose, onSave, task }) => {
  const [enabled, setEnabled] = useState(false);
  const [time, setTime] = useState('09:00');

  useEffect(() => {
    if (task) {
      setEnabled(!!task.reminder);
      setTime(task.reminder || '09:00');
    }
  }, [task]);

  if (!isOpen || !task) return null;

  const handleSave = () => {
    onSave(enabled ? time : undefined);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-sm m-4">
        <h2 className="text-xl font-bold mb-2">Editar Lembrete</h2>
        <div className="mb-4 p-3 bg-gray-100 rounded-md">
            <p className="font-semibold">{task.name}</p>
            <p className="text-sm text-gray-600">às {task.time}</p>
        </div>
        
        <div className="space-y-4">
            <div className="flex items-center">
                <input 
                    id="enableReminder" 
                    type="checkbox" 
                    checked={enabled} 
                    onChange={e => setEnabled(e.target.checked)} 
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" 
                />
                <label htmlFor="enableReminder" className="ml-2 block text-sm font-medium text-gray-700">
                    Ativar lembrete
                </label>
            </div>
            
            {enabled && (
                <div>
                    <label className="block text-sm font-medium text-gray-700">Horário do lembrete</label>
                    <input 
                        type="time" 
                        value={time} 
                        onChange={e => setTime(e.target.value)} 
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" 
                    />
                </div>
            )}
        </div>

        <div className="flex justify-end space-x-2 pt-6 mt-4 border-t">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">
                Cancelar
            </button>
            <button type="button" onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Salvar
            </button>
        </div>
      </div>
    </div>
  );
};

export default ReminderEditModal;

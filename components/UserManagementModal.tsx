
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import Icon from './Icon';

interface UserManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  users: User[];
  onSave: (user: Omit<User, 'id' | 'avatarUrl'> & { avatarUrl?: string }, id?: number) => void;
  onDelete: (userId: number) => void;
}

const UserManagementModal: React.FC<UserManagementModalProps> = ({ isOpen, onClose, users, onSave, onDelete }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.User);
  const [avatarUrl, setAvatarUrl] = useState('');
  
  if (!isOpen) return null;

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
        alert("Nome de usuário e senha são obrigatórios.");
        return;
    }
    const newUser = {
        username,
        password,
        role,
        avatarUrl
    };
    onSave(newUser);
    setUsername('');
    setPassword('');
    setRole(UserRole.User);
    setAvatarUrl('');
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md m-4 max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Gerenciar Usuários</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-2xl font-bold">&times;</button>
        </div>
        
        <div className="overflow-y-auto mb-4 flex-1">
          <ul className="space-y-2">
            {users.map(user => (
              <li key={user.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-md">
                <div className="flex items-center">
                    <img src={user.avatarUrl} alt={user.username} className="w-8 h-8 rounded-full mr-3" />
                    <div>
                        <p className="font-semibold">{user.username}</p>
                        <p className="text-xs text-gray-500">{user.role}</p>
                    </div>
                </div>
                <button onClick={() => onDelete(user.id)} className="text-red-500 hover:text-red-700 p-1">
                    <Icon name="delete" className="w-5 h-5"/>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t pt-4">
          <h3 className="text-lg font-semibold mb-2">Adicionar Novo Usuário</h3>
          <form onSubmit={handleAddUser} className="space-y-3">
             <input type="text" placeholder="Nome de usuário" value={username} onChange={e => setUsername(e.target.value)} required className="w-full border border-gray-300 rounded-md p-2"/>
             <input type="password" placeholder="Senha" value={password} onChange={e => setPassword(e.target.value)} required className="w-full border border-gray-300 rounded-md p-2"/>
             <input type="text" placeholder="URL da Foto de Perfil (Opcional)" value={avatarUrl} onChange={e => setAvatarUrl(e.target.value)} className="w-full border border-gray-300 rounded-md p-2"/>
             <select value={role} onChange={e => setRole(e.target.value as UserRole)} className="w-full border border-gray-300 rounded-md p-2">
                <option value={UserRole.User}>Usuário</option>
                <option value={UserRole.Admin}>Administrador</option>
             </select>
             <button type="submit" className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Adicionar Usuário</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserManagementModal;

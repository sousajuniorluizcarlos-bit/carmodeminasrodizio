
import React, { useState, useMemo, useEffect } from 'react';
import { User, Task, UserRole } from './types';
import { MOCK_USERS, MOCK_TASKS } from './constants';
import LoginScreen from './components/LoginScreen';
import CalendarScreen from './components/CalendarScreen';
import TaskModal from './components/TaskModal';
import UserManagementModal from './components/UserManagementModal';
import DayDetailModal from './components/DayDetailModal';
import ReminderEditModal from './components/ReminderEditModal';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const [isTaskModalOpen, setTaskModalOpen] = useState(false);
  const [isUserModalOpen, setUserModalOpen] = useState(false);
  const [isDayDetailOpen, setDayDetailOpen] = useState(false);
  const [isReminderModalOpen, setReminderModalOpen] = useState(false);

  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [taskForReminderEdit, setTaskForReminderEdit] = useState<Task | null>(null);
  
  const [sentNotifications, setSentNotifications] = useState(new Set<number>());

  const isAdmin = currentUser?.role === UserRole.Admin;

  useEffect(() => {
    if (currentUser && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, [currentUser]);

  useEffect(() => {
    const checkReminders = () => {
      if (!currentUser) return;
      
      const now = new Date();
      const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const currentTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      tasks.forEach(task => {
        if (
          task.reminder &&
          task.date === todayStr &&
          task.reminder === currentTimeStr &&
          !sentNotifications.has(task.id)
        ) {
          new Notification('Lembrete de Tarefa', {
            body: `${task.name} às ${task.time}`,
          });
          setSentNotifications(prev => new Set(prev).add(task.id));
        }
      });
    };

    const intervalId = setInterval(checkReminders, 60000); // Check every minute

    return () => clearInterval(intervalId);
  }, [tasks, currentUser, sentNotifications]);


  const handleLogin = (username: string, pass: string) => {
    const user = users.find(u => u.username === username && u.password === pass);
    if (user) {
      setCurrentUser(user);
    } else {
      alert('Credenciais inválidas!');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setDayDetailOpen(true);
  };

  const openNewTaskModal = () => {
    setTaskToEdit(null);
    setTaskModalOpen(true);
  };

  const openEditTaskModal = (task: Task) => {
    setTaskToEdit(task);
    setDayDetailOpen(false); // Close day detail to open edit modal
    setTaskModalOpen(true);
  };

  const openReminderEditModal = (task: Task) => {
    setTaskForReminderEdit(task);
    setDayDetailOpen(false); // Close day detail for better UX
    setReminderModalOpen(true);
  };

  const handleSaveTask = (task: Omit<Task, 'id'>) => {
    if (taskToEdit) {
      setTasks(tasks.map(t => t.id === taskToEdit.id ? { ...t, ...task } : t));
    } else {
      const newTask = { ...task, id: Date.now() };
      setTasks([...tasks, newTask]);
    }
    setTaskModalOpen(false);
    setTaskToEdit(null);
  };

  const handleSaveReminder = (reminderTime: string | undefined) => {
    if (!taskForReminderEdit) return;
    setTasks(tasks.map(t => t.id === taskForReminderEdit.id ? { ...t, reminder: reminderTime } : t));
    setReminderModalOpen(false);
    setTaskForReminderEdit(null);
  };

  const handleDeleteTask = (taskId: number) => {
    if (window.confirm('Tem certeza que deseja excluir esta tarefa?')) {
      setTasks(tasks.filter(t => t.id !== taskId));
      setDayDetailOpen(false); // Close modal on delete
    }
  };
  
  const handleSaveUser = (user: Omit<User, 'id' | 'avatarUrl'> & { avatarUrl?: string }, id?: number) => {
     const newUserPayload = {
      ...user,
      avatarUrl: user.avatarUrl || `https://picsum.photos/seed/${Date.now()}/200/200`
    };
    if (id) {
       setUsers(users.map(u => u.id === id ? { ...u, ...newUserPayload } : u));
    } else {
      const newUser: User = { ...newUserPayload, id: Date.now() };
      setUsers([...users, newUser]);
    }
  };

  const handleDeleteUser = (userId: number) => {
     if (userId === currentUser?.id) {
      alert("Você não pode excluir seu próprio usuário.");
      return;
    }
    if (window.confirm('Tem certeza que deseja excluir este usuário?')) {
      setUsers(users.filter(u => u.id !== userId));
      setTasks(tasks.filter(t => t.userId !== userId));
    }
  };

  const tasksForSelectedDate = useMemo(() => {
    return tasks
      .filter(task => {
        const taskDate = new Date(task.date + 'T00:00:00');
        return taskDate.getFullYear() === selectedDate.getFullYear() &&
               taskDate.getMonth() === selectedDate.getMonth() &&
               taskDate.getDate() === selectedDate.getDate();
      })
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [tasks, selectedDate]);

  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-200">
      <div className="w-full max-w-sm h-[800px] max-h-[90vh] bg-white shadow-2xl rounded-3xl overflow-hidden flex flex-col">
        <CalendarScreen
          currentUser={currentUser}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          onDateSelect={handleDateSelect}
          tasks={tasks}
          users={users}
          onLogout={handleLogout}
          onOpenNewTaskModal={openNewTaskModal}
          onOpenUserModal={() => setUserModalOpen(true)}
        />
        <DayDetailModal
            isOpen={isDayDetailOpen}
            onClose={() => setDayDetailOpen(false)}
            tasks={tasksForSelectedDate}
            selectedDate={selectedDate}
            currentUser={currentUser}
            onEditTask={openEditTaskModal}
            onDeleteTask={handleDeleteTask}
            onEditReminder={openReminderEditModal}
            users={users}
        />
        {isReminderModalOpen && (
          <ReminderEditModal
            isOpen={isReminderModalOpen}
            onClose={() => setReminderModalOpen(false)}
            onSave={handleSaveReminder}
            task={taskForReminderEdit}
          />
        )}
        {isAdmin && isTaskModalOpen && (
          <TaskModal
            isOpen={isTaskModalOpen}
            onClose={() => setTaskModalOpen(false)}
            onSave={handleSaveTask}
            task={taskToEdit}
            users={users}
            selectedDate={selectedDate}
          />
        )}
        {isAdmin && isUserModalOpen && (
          <UserManagementModal
            isOpen={isUserModalOpen}
            onClose={() => setUserModalOpen(false)}
            users={users}
            onSave={handleSaveUser}
            onDelete={handleDeleteUser}
          />
        )}
      </div>
    </div>
  );
}


export enum UserRole {
  Admin = 'Admin',
  User = 'User',
}

export interface User {
  id: number;
  username: string;
  password?: string; // Should not be passed to client in real app
  role: UserRole;
  avatarUrl: string;
}

export interface Task {
  id: number;
  date: string; // YYYY-MM-DD
  userId: number;
  name: string;
  time: string; // HH:MM
  category: string;
  observations?: string;
  reminder?: string; // HH:MM
}

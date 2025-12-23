
import { User, Task, UserRole } from './types';

export const MOCK_USERS: User[] = [
  { id: 1, username: 'admin', password: 'admin', role: UserRole.Admin, avatarUrl: 'https://picsum.photos/id/1005/200/200' },
  { id: 2, username: 'Aline', password: '123', role: UserRole.User, avatarUrl: 'https://picsum.photos/id/2/200/200' },
  { id: 3, username: 'Clea', password: '123', role: UserRole.User, avatarUrl: 'https://picsum.photos/id/3/200/200' },
  { id: 4, username: 'Evellyn', password: '123', role: UserRole.User, avatarUrl: 'https://picsum.photos/id/4/200/200' },
  { id: 5, username: 'Lubia', password: '123', role: UserRole.User, avatarUrl: 'https://picsum.photos/id/5/200/200' },
  { id: 6, username: 'Marcely', password: '123', role: UserRole.User, avatarUrl: 'https://picsum.photos/id/1011/200/200' },
  { id: 7, username: 'Renata', password: '123', role: UserRole.User, avatarUrl: 'https://picsum.photos/id/7/200/200' },
  { id: 8, username: 'Roberta', password: '123', role: UserRole.User, avatarUrl: 'https://picsum.photos/id/8/200/200' },
  { id: 9, username: 'Rute', password: '123', role: UserRole.User, avatarUrl: 'https://picsum.photos/id/9/200/200' },
  { id: 10, username: 'Samantha', password: '123', role: UserRole.User, avatarUrl: 'https://picsum.photos/id/10/200/200' },
  { id: 11, username: 'Vitória', password: '123', role: UserRole.User, avatarUrl: 'https://picsum.photos/id/11/200/200' },
];

export const TASK_NAME_OPTIONS = [
  'Culto Oficial',
  'Reunião de Jovens e Menores',
  'Culto Para Jovens',
  'Reunião de Evangelização',
  'Ensaio',
  'Culto Extra',
];

export const CONGREGATION_OPTIONS = [
  'Central',
  'Santo Antonio',
  'Nha Chica',
];

// Feriados nacionais de 2026 que caem em uma segunda-feira ou sexta-feira
export const HOLIDAYS_2026_MON_FRI = [
  '2026-02-16', // Carnaval (Segunda-feira)
  '2026-04-03', // Paixão de Cristo (Sexta-feira)
  '2026-05-01', // Dia do Trabalho (Sexta-feira)
  '2026-09-07', // Independência do Brasil (Segunda-feira)
  '2026-10-12', // Nossa Sra. Aparecida (Segunda-feira)
  '2026-11-02', // Finados (Segunda-feira)
  '2026-12-25', // Natal (Sexta-feira)
];

const today = new Date();
const currentYear = today.getFullYear();
const currentMonth = today.getMonth() + 1; // getMonth is 0-indexed

const pad = (num: number) => num.toString().padStart(2, '0');

export const MOCK_TASKS: Task[] = [
  {
    id: 1,
    date: `${currentYear}-${pad(currentMonth)}-05`,
    userId: 7, // Renata
    name: 'Reunião de Planejamento',
    time: '10:00',
    category: 'Trabalho - PROJETO X',
    observations: 'Discutir os próximos passos do projeto.',
  },
  {
    id: 2,
    date: `${currentYear}-${pad(currentMonth)}-12`,
    userId: 9, // Rute
    name: 'Culto Oficial',
    time: '19:30',
    category: 'Comum - Central',
  },
  {
    id: 3,
    date: `${currentYear}-${pad(currentMonth)}-12`,
    userId: 4, // Evellyn
    name: 'Ensaio da Orquestra',
    time: '16:00',
    category: 'Música - REGIONAL',
    observations: 'Levar partituras novas.',
  },
  {
    id: 4,
    date: `${currentYear}-${pad(currentMonth)}-23`,
    userId: 6, // Marcely
    name: 'Culto Oficial',
    time: '19:30',
    category: 'Comum - Santo Antonio',
    reminder: '18:30',
  },
  {
    id: 5,
    date: `${currentYear}-${pad(currentMonth)}-28`,
    userId: 4, // Evellyn
    name: 'Apresentação de Fim de Ano',
    time: '20:00',
    category: 'Especial - TEATRO MUNICIPAL',
  },
];

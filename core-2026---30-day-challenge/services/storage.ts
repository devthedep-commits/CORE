
import { User, SkillType } from '../types';

const STORAGE_KEY = 'core_2026_users';

export const storage = {
  getUsers: (): User[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveUser: (user: User) => {
    const users = storage.getUsers();
    const index = users.findIndex(u => u.username === user.username);
    if (index > -1) {
      users[index] = user;
    } else {
      users.push(user);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  },

  findUser: (username: string): User | undefined => {
    return storage.getUsers().find(u => u.username === username);
  },

  login: (username: string): User => {
    const existing = storage.findUser(username);
    if (existing) return existing;

    const newUser: User = {
      username,
      selectedSkill: null,
      completedDays: [],
      startDate: new Date().toISOString()
    };
    storage.saveUser(newUser);
    return newUser;
  }
};

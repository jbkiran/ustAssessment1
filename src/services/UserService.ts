import type { User } from "../models/User";

export type UserRegisterDTO = Omit<User, "id">;
export type SafeUser = Readonly<User>;

export function createUserService() {
  let users: User[] = [];

  function registerUser(user: User): void {
    users.push(user);
  }

  function getUser(id: number): User | undefined {
    return users.find(u => u.id === id);
  }

  function listUsers(): SafeUser[] {
    return [...users];
  }

  function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
  }

  return { registerUser, getUser, listUsers, getProperty };
}

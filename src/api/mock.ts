import { users } from "./users"
import type { User } from "../types/user"

// Переключи в true, чтобы проверить обработку ошибки
const SIMULATE_ERROR = false

export function fetchUsers(): Promise<User[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (SIMULATE_ERROR) {
        reject(new Error("Failed to load users"))
      } else {
        resolve([...users])
      }
    }, 750)
  })
}

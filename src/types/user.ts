export type UserRole = "admin" | "manager" | "viewer"

export type UserStatus = "active" | "inactive"

export interface User {
  id: number
  name: string
  email: string
  role: UserRole
  status: UserStatus
}

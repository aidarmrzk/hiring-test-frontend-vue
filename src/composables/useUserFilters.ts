import { computed, ref, type Ref } from "vue"
import type { User, UserRole, UserStatus } from "../types/user"

export interface UserFiltersState {
  searchQuery: Ref<string>
  selectedRole: Ref<UserRole | "all">
  selectedStatus: Ref<UserStatus | "all">
  filteredUsers: Ref<User[]>
}

export function useUserFilters(users: Ref<User[]>): UserFiltersState {
  const searchQuery = ref<string>("")
  const selectedRole = ref<UserRole | "all">("all")
  const selectedStatus = ref<UserStatus | "all">("all")

  const filteredUsers = computed<User[]>(() => {
    const query = searchQuery.value.trim().toLowerCase()

    return users.value.filter((user) => {
      const matchesSearch =
        query.length === 0 ||
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)

      const matchesRole =
        selectedRole.value === "all" || user.role === selectedRole.value

      const matchesStatus =
        selectedStatus.value === "all" || user.status === selectedStatus.value

      return matchesSearch && matchesRole && matchesStatus
    })
  })

  return {
    searchQuery,
    selectedRole,
    selectedStatus,
    filteredUsers,
  }
}

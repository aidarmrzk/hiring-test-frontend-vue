<script setup lang="ts">
import { onMounted, ref } from "vue"
import type { User } from "../types/user"
import { fetchUsers } from "../api/mock"
import { useUserFilters } from "../composables/useUserFilters"
import EmptyState from "./EmptyState.vue"
import ErrorState from "./ErrorState.vue"
import LoadingState from "./LoadingState.vue"
import UserFilter from "./UserFilter.vue"
import UserItem from "./UserItem.vue"

const users = ref<User[]>([])
const isLoading = ref<boolean>(false)
const errorMessage = ref<string | null>(null)

const { searchQuery, selectedRole, selectedStatus, filteredUsers } =
  useUserFilters(users)

const loadUsers = async (): Promise<void> => {
  isLoading.value = true
  errorMessage.value = null

  try {
    users.value = await fetchUsers()
  } catch (error: unknown) {
    if (error instanceof Error) {
      errorMessage.value = error.message
    } else {
      errorMessage.value = "Failed to load users"
    }
  } finally {
    isLoading.value = false
  }
}

onMounted(loadUsers)
</script>

<template>
  <div class="app">
    <h1>Users</h1>
    <UserFilter
      :query="searchQuery"
      :selected-role="selectedRole"
      :selected-status="selectedStatus"
      @update:query="searchQuery = $event"
      @update:selected-role="selectedRole = $event"
      @update:selected-status="selectedStatus = $event"
    />

    <LoadingState v-if="isLoading" />

    <ErrorState
      v-else-if="errorMessage"
      :message="errorMessage"
      @retry="loadUsers"
    />

    <EmptyState v-else-if="filteredUsers.length === 0" />

    <div v-else class="users-list">
      <UserItem v-for="user in filteredUsers" :key="user.id" :user="user" />
    </div>
  </div>
</template>

<style scoped>
.app {
  padding: 20px;
  max-width: 900px;
  margin: 0 auto;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

h1 {
  color: #333;
  margin-bottom: 20px;
}

.users-list {
  display: grid;
  gap: 12px;
}
</style>

<script setup lang="ts">
import type { UserRole, UserStatus } from "../types/user"
import FilterSelect from "./FilterSelect.vue"

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: "admin", label: "admin" },
  { value: "manager", label: "manager" },
  { value: "viewer", label: "viewer" },
]

const STATUS_OPTIONS: { value: UserStatus; label: string }[] = [
  { value: "active", label: "active" },
  { value: "inactive", label: "inactive" },
]

interface Props {
  query: string
  selectedRole: UserRole | "all"
  selectedStatus: UserStatus | "all"
}

interface Emits {
  (e: "update:query", value: string): void
  (e: "update:selectedRole", value: UserRole | "all"): void
  (e: "update:selectedStatus", value: UserStatus | "all"): void
}

defineProps<Props>()

const emit = defineEmits<Emits>()

const onQueryInput = (event: Event): void => {
  const target = event.target as HTMLInputElement
  emit("update:query", target.value)
}
</script>

<template>
  <section class="filters" aria-label="User filters">
    <label class="field">
      <span>Search</span>
      <input
        :value="query"
        type="text"
        placeholder="Search by name or email"
        @input="onQueryInput"
      />
    </label>

    <FilterSelect
      label="Role"
      :model-value="selectedRole"
      :options="ROLE_OPTIONS"
      all-label="All roles"
      @update:model-value="
        emit('update:selectedRole', $event as UserRole | 'all')
      "
    />

    <FilterSelect
      label="Status"
      :model-value="selectedStatus"
      :options="STATUS_OPTIONS"
      all-label="All statuses"
      @update:model-value="
        emit('update:selectedStatus', $event as UserStatus | 'all')
      "
    />
  </section>
</template>

<style scoped>
.filters {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
  margin-bottom: 18px;
}

.field {
  display: grid;
  gap: 6px;
}

.field span {
  font-size: 13px;
  font-weight: 600;
  color: #37474f;
}

.field input,
.field input {
  width: 100%;
  border: 1px solid #cfd8dc;
  border-radius: 6px;
  padding: 8px 10px;
  background: #fff;
  color: #263238;
}

.field input:focus,
.field input:focus {
  outline: 2px solid #90caf9;
  outline-offset: 1px;
}
</style>

<script setup lang="ts">
interface SelectOption {
  value: string
  label: string
}

interface Props {
  label: string
  modelValue: string
  options: SelectOption[]
  allLabel: string
}

interface Emits {
  (e: "update:modelValue", value: string): void
}

defineProps<Props>()

const emit = defineEmits<Emits>()

const onChange = (event: Event): void => {
  const target = event.target as HTMLSelectElement
  emit("update:modelValue", target.value)
}
</script>

<template>
  <label class="field">
    <span>{{ label }}</span>
    <select :value="modelValue" @change="onChange">
      <option value="all">{{ allLabel }}</option>
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
  </label>
</template>

<style scoped>
.field {
  display: grid;
  gap: 6px;
}

.field span {
  font-size: 13px;
  font-weight: 600;
  color: #37474f;
}

.field select {
  width: 100%;
  border: 1px solid #cfd8dc;
  border-radius: 6px;
  padding: 8px 10px;
  background: #fff;
  color: #263238;
  text-transform: capitalize;
}

.field select:focus {
  outline: 2px solid #90caf9;
  outline-offset: 1px;
}
</style>

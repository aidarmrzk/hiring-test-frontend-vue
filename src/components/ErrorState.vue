<script setup lang="ts">
interface Props {
  message: string
}

interface Emits {
  (e: "retry"): void
}

defineProps<Props>()

const emit = defineEmits<Emits>()
</script>

<template>
  <div class="error" role="alert">
    <p>{{ message }}</p>
    <button type="button" class="retry-button" @click="emit('retry')">
      Retry
    </button>
  </div>
</template>

<style scoped>
.error {
  padding: 16px;
  border: 1px solid #ffcdd2;
  border-radius: 8px;
  background: #ffebee;
  color: #b71c1c;
}

.error p {
  margin: 0 0 12px;
}

.retry-button {
  border: none;
  border-radius: 6px;
  background: #c62828;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  padding: 8px 12px;
  cursor: pointer;
}

.retry-button:hover {
  background: #b71c1c;
}
</style>

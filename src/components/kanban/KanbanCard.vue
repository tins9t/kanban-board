<template>
  <div class="kanban-card">
    <div class="card-header">
      <span class="card-title">{{ title }}</span>
      <div class="card-actions">
        <button class="icon-btn" @click="$emit('edit')">
          <FontAwesomeIcon :icon="Icons.Pen" />
        </button>
        <button class="icon-btn" @click="$emit('delete')">
          <FontAwesomeIcon :icon="Icons.Trash" />
        </button>
      </div>
    </div>
    <p class="card-description">{{ description }}</p>
  </div>
</template>

<script setup lang="ts">
import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import {Icons} from "@/components/icons/icons";

defineProps<{
  title: string
  description: string
  id: number
}>()

defineEmits(['edit', 'delete'])
</script>

<style>
.kanban-card {
  background-color: var(--color-light-yellow);
  border: 1px solid var(--color-black);
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
  box-shadow: 0 2px 4px var(--color-shadow);
  cursor: grab;
}

.card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  font-weight: bold;
  margin-bottom: 8px;
}

.card-title {
  font-size: 1em;
  word-break: break-word;
}

.card-actions {
  display: flex;
  gap: 8px;
}

.icon-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--color-black);
  padding: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: background 0.2s;
}

.icon-btn:hover {
  background-color: var(--color-shadow);
}

.card-description {
  font-size: 0.9em;
  color: var(--color-black);
  white-space: pre-wrap;
  word-break: break-word;
}
</style>

<template>
  <v-card color="card" class="kanban-card" elevation="4">
    <v-card-title class="kanban-header">
      <div class="card-title-text">{{ title }}</div>
      <div class="card-actions">
        <v-btn
            variant="text"
            density="comfortable"
            size="small"
            icon
            @click="$emit('edit')"
        >
          <font-awesome-icon :icon="Icons.Pen" />
        </v-btn>
        <v-btn
            variant="text"
            density="comfortable"
            size="small"
            icon
            @click="$emit('delete')"
        >
          <font-awesome-icon :icon="Icons.Trash" />
        </v-btn>
      </div>
    </v-card-title>

    <v-card-text>
      {{ description }}
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { Icons } from '@/components/icons/icons'

defineProps<{ title: string; description: string; id: number }>()
defineEmits(['edit', 'delete'])
</script>

<style scoped>
.kanban-card {
  border-radius: 10px;
  margin-bottom: 16px;
  cursor: grab;
  padding: 4px 0;
}

.kanban-card:hover {
  transform: translateY(-3px);
}

.kanban-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  font-weight: bold;
  font-size: 1.05em;
  padding: 14px 18px;
}

.card-title-text {
  min-width: 0;
  white-space: normal;
}

.card-actions {
  display: flex;
  gap: 2px;
}
</style>

<template>
  <v-sheet class="kanban-column" elevation="2" rounded="sm">
    <v-card-title :class="['kanban-column-title', colorClass]">
      {{ title }}
    </v-card-title>

    <v-card-text class="kanban-column-body">
      <slot></slot>
    </v-card-text>
  </v-sheet>
</template>

<script setup lang="ts">
import { defineProps, computed } from 'vue'

const props = defineProps<{
  title: string
  color?: string
}>()

const colorClass = computed(() => {
  return props.color ? `bg-${props.color}` : 'bg-grey-lighten-3'
})
</script>

<style scoped>
.kanban-column {
  width: 300px;
  display: flex;
  flex-direction: column;
  margin-right: 16px;
  border-radius: 8px;
}

.kanban-column-title {
  font-weight: bold;
  font-size: 1.1em;
  padding: 12px;
}

.kanban-column-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
}
</style>
